import assert from 'node:assert/strict';
import { webcrypto } from 'node:crypto';
import worker, { ReputationQuota } from '../deployment/virustotal/worker.mjs';

if (!globalThis.crypto) globalThis.crypto = webcrypto;

const saved = new Map();
let alarmAt = null;
let writes = Promise.resolve();
const storage = {
  async get(key) { return saved.get(key); },
  async put(key, value) { saved.set(key, value); },
  async getAlarm() { return alarmAt; },
  async setAlarm(time) { alarmAt = time; },
  async list({ prefix }) { return new Map([...saved].filter(([key]) => key.startsWith(prefix))); },
  async delete(keys) { keys.forEach((key) => saved.delete(key)); },
  transaction(callback) {
    const operation = writes.then(() => callback(storage));
    writes = operation.catch(() => {});
    return operation;
  }
};

const env = { SITE_ORIGIN: 'https://project.example', VIRUSTOTAL_API_KEY: 'test-secret' };
const quota = new ReputationQuota({ storage }, env);
env.REPUTATION_QUOTA = {
  idFromName(name) { assert.equal(name, 'shared'); return name; },
  get() { return { fetch: (url, options) => quota.fetch(new Request(url, options)) }; }
};
const lookup = (body, origin = env.SITE_ORIGIN) => worker.fetch(new Request('https://worker.example/lookup', {
  method: 'POST',
  headers: { Origin: origin, 'Content-Type': 'application/json' },
  body: JSON.stringify(body)
}), env);
const consent = (address) => ({ address, consent: true });
const outbound = [];
const originalFetch = globalThis.fetch;
const originalClock = Date.now;
let now = Date.parse('2026-12-06T16:00:00Z');

try {
  Date.now = () => now;
  globalThis.fetch = async (target, options) => {
    const address = new URL(target);
    assert.equal(address.origin, 'https://www.virustotal.com');
    assert.match(address.pathname, /^\/api\/v3\/urls\/[a-zA-Z0-9_-]+$/);
    assert.equal(options.headers['x-apikey'], 'test-secret');
    assert.equal(options.redirect, 'manual');
    assert.equal(options.method, undefined, 'Use the report lookup, never the submission API');
    const normalized = Buffer.from(address.pathname.split('/').at(-1), 'base64url').toString('utf8');
    outbound.push(normalized);
    if (normalized.endsWith('/missing')) return new Response(null, { status: 404 });
    if (normalized.endsWith('/failure')) {
      throw new Error('Mock network failure');
    }
    if (normalized.endsWith('/provider-limit')) {
      return Response.json({ error: { code: 'TooManyRequestsError' } }, { status: 429, headers: { 'Retry-After': '120' } });
    }
    if (normalized.endsWith('/generic-limit')) {
      return Response.json({ error: {
        code: 'QuotaExceededError', message: 'You have exceeded one of your quotas (minute, daily or monthly).'
      } }, { status: 429 });
    }
    if (normalized.endsWith('/daily-limit')) {
      return Response.json({ error: { code: 'QuotaExceededError', message: 'Daily quota exceeded.' } }, { status: 429 });
    }
    const malicious = normalized.endsWith('/reported') ? 2 : 0;
    return Response.json({ data: { attributes: {
      last_analysis_date: (now - 3_600_000) / 1000,
      last_analysis_stats: { malicious, suspicious: 0, harmless: 6, undetected: 2 }
    } } });
  };

  assert.equal((await lookup(consent('https://example.org/reported'), 'https://other.example')).status, 403);
  assert.equal((await lookup({ address: 'https://example.org/reported' })).status, 400);
  assert.equal((await lookup(consent('https://192.0.2.1/reported'))).status, 400);
  assert.equal((await lookup(consent('https://example.org/' + 'x'.repeat(3200)))).status, 400);
  assert.equal(outbound.length, 0);

  const simultaneous = await Promise.all([
    lookup(consent('https://example.org/reported?code=demo#target')),
    lookup(consent('https://example.org./reported'))
  ]);
  for (const response of simultaneous) {
    assert.equal(response.status, 200);
    assert.equal(response.headers.get('Cache-Control'), 'no-store');
    assert.equal(response.headers.get('Access-Control-Allow-Origin'), env.SITE_ORIGIN);
    const report = await response.json();
    assert.equal(report.status, 'flagged');
    assert.equal(report.malicious, 2);
    assert.equal(report.analyzedAt, '2026-12-06T15:00:00.000Z');
  }
  assert.deepEqual(outbound, ['https://example.org/reported']);
  assert.equal((await (await lookup(consent('https://example.org/reported'))).json()).status, 'flagged');
  assert.equal((await (await lookup(consent('https://example.org/missing'))).json()).status, 'unknown');
  assert.equal((await (await lookup(consent('https://example.org/missing'))).json()).status, 'unknown');
  assert.equal((await lookup(consent('https://example.org/failure'))).status, 502);
  assert.equal((await (await lookup(consent('https://example.org/clear'))).json()).status, 'no-flags');
  assert.equal((await lookup(consent('https://example.org/new'))).status, 429);
  assert.equal(outbound.length, 4);
  assert.equal((await lookup(consent('https://example.org/clear'))).status, 200, 'A cached report is available even at the limit');
  assert.equal(saved.get('quota').count, 4);
  assert.ok([...saved.keys()].filter((key) => key !== 'quota').every((key) => /^report:[0-9a-f]{64}$/.test(key)));
  assert.doesNotMatch(JSON.stringify([...saved]), /example\.org|test-secret|code=demo/);

  now += 6 * 60_000;
  assert.equal(alarmAt, now - 60_000);
  alarmAt = null;
  await quota.alarm();
  assert.equal([...saved.keys()].filter((key) => key.startsWith('report:')).length, 2);
  assert.equal((await lookup(consent('https://example.org/failure'))).status, 502);
  assert.equal(outbound.filter((address) => address.endsWith('/failure')).length, 2, 'Network failures are not cached');
  saved.set('quota', { day: Math.floor(now / 86_400_000), count: 500, timestamps: [] });
  assert.equal((await lookup(consent('https://example.org/new'))).status, 429);
  now = Date.parse('2026-12-07T00:00:00Z');
  assert.equal((await lookup(consent('https://example.org/new'))).status, 200);
  assert.equal(saved.get('quota').count, 1);
  const limited = await lookup(consent('https://example.org/provider-limit'));
  assert.equal(limited.status, 429);
  assert.equal(limited.headers.get('Retry-After'), '120');
  assert.deepEqual(await limited.json(), { status: 'limited' });
  assert.equal(saved.get('upstream-retry-at').until, now + 120_000);
  const beforeBackoff = outbound.length;
  assert.equal((await lookup(consent('https://example.org/backoff-test'))).status, 429);
  assert.equal(outbound.length, beforeBackoff, 'Requests during provider cooldown do not reach VirusTotal');
  now += 120_000;
  assert.equal((await lookup(consent('https://example.org/backoff-test'))).status, 200);

  // A numeric UTC midnight from the older period detection must not lock the Worker out for weeks.
  saved.set('upstream-retry-at', Date.parse('2027-01-01T00:00:00Z'));
  const genericLimit = await lookup(consent('https://example.org/generic-limit'));
  assert.equal(genericLimit.headers.get('Retry-After'), '60');
  now += 60_000;
  const dailyLimit = await lookup(consent('https://example.org/daily-limit'));
  const midnight = Date.parse('2026-12-08T00:00:00Z');
  assert.equal(saved.get('upstream-retry-at').until, midnight);
  assert.equal(dailyLimit.headers.get('Retry-After'), String((midnight - now) / 1000));
  assert.equal((await lookup(consent('https://example.org/daily-blocked'))).status, 429);
  assert.ok(!outbound.some((address) => address.endsWith('/daily-blocked')));
  now = midnight;
  assert.equal((await lookup(consent('https://example.org/daily-blocked'))).status, 200);
} finally {
  globalThis.fetch = originalFetch;
  Date.now = originalClock;
}
console.log('VirusTotal report checks passed: consent, sanitized requests, deduplication, cache expiry and shared quota.');
