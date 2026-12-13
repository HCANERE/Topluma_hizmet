const minute = 60_000;
const day = 86_400_000;
const reportPrefix = 'report:';
const retryKey = 'upstream-retry-at';
const maxBodyBytes = 3072;
const reportStatus = { limited: 429, unavailable: 502 };

function reply(origin, value, status, retryAt) {
  const headers = {
    'Access-Control-Allow-Origin': origin,
    'Cache-Control': 'no-store',
    'Vary': 'Origin'
  };
  if (retryAt) headers['Retry-After'] = String(Math.max(1, Math.ceil((retryAt - Date.now()) / 1000)));
  return Response.json(value, { status, headers });
}

export function cleanAddress(value) {
  if (typeof value !== 'string' || value.length > 2048 || /\s/.test(value)) return null;
  try {
    const url = new URL(value);
    const hostname = url.hostname.replace(/\.$/, '');
    if (!['http:', 'https:'].includes(url.protocol) || !hostname.includes('.') || hostname.startsWith('[') ||
        /^\d+(?:\.\d+){3}$/.test(hostname) || /\.(localhost|local|internal)$/.test(hostname) ||
        url.username || url.password) return null;
    url.hostname = hostname;
    url.search = '';
    url.hash = '';
    return url.href.length <= 2048 ? url.href : null;
  } catch (_) { return null; }
}

async function readPayload(request) {
  if (!request.body || Number(request.headers.get('Content-Length')) > maxBodyBytes) return null;
  const reader = request.body.getReader();
  const decoder = new TextDecoder();
  let size = 0;
  let text = '';
  try {
    for (;;) {
      const { done, value } = await reader.read();
      if (done) return JSON.parse(text + decoder.decode());
      size += value.byteLength;
      if (size > maxBodyBytes) {
        await reader.cancel();
        return null;
      }
      text += decoder.decode(value, { stream: true });
    }
  } catch (_) { return null; }
  finally { reader.releaseLock(); }
}

async function reportKey(address) {
  const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(address));
  return reportPrefix + Array.from(new Uint8Array(digest), (byte) => byte.toString(16).padStart(2, '0')).join('');
}

async function fetchReport(address, key) {
  if (typeof key !== 'string' || !key) return { status: 'unavailable', diagnostic: 'secret-missing-in-report-object' };
  const bytes = new TextEncoder().encode(address);
  const id = btoa(String.fromCharCode(...bytes)).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 9000);
  try {
    return await readReport(await fetch('https://www.virustotal.com/api/v3/urls/' + id, {
      headers: { 'x-apikey': key, Accept: 'application/json' },
      redirect: 'manual', signal: controller.signal
    }));
  } finally { clearTimeout(timeout); }
}

async function readReport(response) {
  if (response.status === 404) return { status: 'unknown' };
  if (response.status === 429) {
    const now = Date.now();
    const retryHeader = response.headers.get('Retry-After') || '';
    const retryAt = /^\d{1,9}$/.test(retryHeader) ? now + Number(retryHeader) * 1000 : Date.parse(retryHeader);
    const failure = await response.json().catch(() => null);
    const error = failure?.error;
    const code = ['QuotaExceededError', 'TooManyRequestsError'].includes(error?.code) ? error.code : 'unknown';
    const message = typeof error?.message === 'string' ? error.message : '';
    // The generic quota error can mention all periods. Only use a period when exactly one is named.
    const periods = new Set(message.toLowerCase().match(/\b(?:minute|daily|monthly)\b/g));
    const period = code === 'QuotaExceededError' && periods.size === 1 ? [...periods][0] : null;
    let until = now + minute;
    if (period === 'monthly') {
      const date = new Date(now);
      until = Date.UTC(date.getUTCFullYear(), date.getUTCMonth() + 1, 1);
    } else if (period === 'daily') {
      until = (Math.floor(now / day) + 1) * day;
    }
    return { status: 'limited', retryAt: Math.max(until, retryAt || 0),
      diagnostic: 'upstream-http-429-' + code + '-' + (period || 'unspecified') };
  }
  if (!response.ok) return { status: 'unavailable', diagnostic: 'upstream-http-' + response.status };

  const attributes = (await response.json())?.data?.attributes;
  const stats = attributes?.last_analysis_stats;
  if (!stats) return { status: 'unknown' };
  const { malicious, suspicious, harmless = 0, undetected = 0 } = stats;
  if (![malicious, suspicious, harmless, undetected].every((count) => Number.isSafeInteger(count) && count >= 0)) {
    return { status: 'unavailable', diagnostic: 'invalid-report-statistics' };
  }
  if (malicious + suspicious + harmless + undetected === 0) return { status: 'unknown' };
  const scanTime = attributes.last_analysis_date * 1000;
  const analyzedAt = Number.isFinite(scanTime) && scanTime > 0 && scanTime <= Date.now()
    ? new Date(scanTime).toISOString() : null;
  return { status: malicious || suspicious ? 'flagged' : 'no-flags', malicious, suspicious, analyzedAt };
}

function providerRetryAt(saved) {
  if (typeof saved !== 'number') return saved?.until || 0;
  // Older versions could incorrectly infer a daily or monthly reset and persist UTC midnight.
  // Recheck those ambiguous legacy timestamps once, then honor the new provider response.
  return saved % day === 0 ? 0 : saved;
}

export class ReputationQuota {
  constructor(state, env) {
    this.storage = state.storage;
    this.apiKey = env.VIRUSTOTAL_API_KEY;
    this.inFlight = new Map();
  }

  async reserve() {
    return this.storage.transaction(async (tx) => {
      const now = Date.now();
      const utcDay = Math.floor(now / day);
      const saved = await tx.get('quota');
      const timestamps = (saved?.timestamps || []).filter((time) => time > now - minute);
      const count = saved?.day === utcDay ? saved.count : 0;
      if (timestamps.length >= 4 || count >= 500) return false;
      await tx.put('quota', { day: utcDay, count: count + 1, timestamps: [...timestamps, now] });
      return true;
    });
  }

  async lookup(address, cacheKey) {
    let stage = 'cache-read';
    try {
      const cached = await this.storage.get(cacheKey);
      if (cached?.expiresAt > Date.now()) return cached.report;
      stage = 'quota';
      const waitUntil = providerRetryAt(await this.storage.get(retryKey));
      if (waitUntil > Date.now()) return { status: 'limited', retryAt: waitUntil, diagnostic: 'upstream-backoff' };
      if (!await this.reserve()) return { status: 'limited', diagnostic: 'worker-quota' };

      stage = 'report-lookup';
      const { retryAt, ...report } = await fetchReport(address, this.apiKey);
      if (retryAt) {
        await this.storage.transaction(async (tx) => {
          const previous = providerRetryAt(await tx.get(retryKey));
          if (previous < retryAt) await tx.put(retryKey, { until: retryAt });
        });
      }
      if (retryAt) return { ...report, retryAt };
      if (report.status === 'limited' || report.status === 'unavailable') return report;

      stage = 'cache-write';
      const now = Date.now();
      const expiresAt = now + (report.status === 'unknown' ? 5 : 30) * minute;
      const available = { ...report, checkedAt: new Date(now).toISOString() };
      await this.storage.transaction(async (tx) => {
        await tx.put(cacheKey, { expiresAt, report: available });
        const next = await tx.getAlarm();
        if (next === null || expiresAt < next) await tx.setAlarm(expiresAt);
      });
      return available;
    } catch (error) {
      const recognized = /\b(getAlarm|setAlarm|transaction|TimeoutError|AbortError|TypeError)\b/.exec(String(error))?.[0];
      return { status: 'unavailable', diagnostic: recognized ? stage + '-' + recognized : stage };
    }
  }

  async alarm() {
    await this.storage.transaction(async (tx) => {
      const now = Date.now();
      const reports = await tx.list({ prefix: reportPrefix });
      const expired = [];
      let next = Infinity;
      for (const [key, value] of reports) {
        if (value.expiresAt <= now) expired.push(key);
        else next = Math.min(next, value.expiresAt);
      }
      if (expired.length) await tx.delete(expired);
      if (Number.isFinite(next)) await tx.setAlarm(next);
    });
  }

  async fetch(request) {
    const { address } = await request.json();
    const key = await reportKey(address);
    if (!this.inFlight.has(key)) {
      const pending = this.lookup(address, key).finally(() => this.inFlight.delete(key));
      this.inFlight.set(key, pending);
    }
    try {
      const report = await this.inFlight.get(key);
      return Response.json(report, { status: reportStatus[report.status] ?? 200 });
    } catch (_) {
      return Response.json({ status: 'unavailable' }, { status: 502 });
    }
  }
}

export default {
  async fetch(request, env) {
    const allowedOrigin = env.SITE_ORIGIN;
    if (!allowedOrigin || request.headers.get('Origin') !== allowedOrigin) return new Response(null, { status: 403 });
    if (new URL(request.url).pathname !== '/lookup') return reply(allowedOrigin, { status: 'not-found' }, 404);
    if (request.method === 'OPTIONS') return new Response(null, { status: 204, headers: {
      'Access-Control-Allow-Origin': allowedOrigin, 'Access-Control-Allow-Methods': 'POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type', 'Vary': 'Origin'
    } });
    if (request.method !== 'POST') return reply(allowedOrigin, { status: 'method' }, 405);
    if (!env.VIRUSTOTAL_API_KEY || !env.REPUTATION_QUOTA) return reply(allowedOrigin, { status: 'unavailable' }, 503);
    if (!/^application\/json(?:\s*;|$)/i.test(request.headers.get('Content-Type') || '')) {
      return reply(allowedOrigin, { status: 'invalid' }, 415);
    }
    const body = await readPayload(request);
    const address = body?.consent === true && cleanAddress(body.address);
    if (!address) return reply(allowedOrigin, { status: 'invalid' }, 400);
    try {
      const bucket = env.REPUTATION_QUOTA.get(env.REPUTATION_QUOTA.idFromName('shared'));
      const result = await bucket.fetch('https://quota.internal/lookup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ address })
      });
      const { diagnostic, retryAt, ...report } = await result.json();
      if (diagnostic) console.warn('VirusTotal lookup failed', diagnostic);
      return reply(allowedOrigin, report, result.status, retryAt);
    } catch (_) {
      console.warn('VirusTotal report object dispatch failed');
      return reply(allowedOrigin, { status: 'unavailable' }, 502);
    }
  }
};
