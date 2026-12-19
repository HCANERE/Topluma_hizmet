import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import { createServer } from 'node:http';
import { createReputationHandler, parseSafeBrowsingProtobuf, prepareAddress } from '../scripts/reputation-service.mjs';

const root = new URL('../dist/', import.meta.url);
const context = { window: {}, document: { getElementById: () => null } };
vm.createContext(context);
vm.runInContext(fs.readFileSync(new URL('message-analyzer.js', root), 'utf8'), context);
const analyze = context.window.TOD_MESSAGE_ANALYZER.analyzeMessage;
assert.ok(analyze('Paketiniz bugün bekliyor. 14 TL ücret ödeyin: kargo.example.com').findings.some((item) => item.id === 'payment'));
assert.ok(analyze('Giriş kodunu hemen bana yaz, kimseye söyleme.').findings.some((item) => item.id === 'secret'));
assert.equal(analyze('Yarın saat 14.00 için konuştuğumuz toplantı geçerli.').findings.length, 0);
assert.ok(analyze('Yarın saat 14.00 için konuştuğumuz toplantı geçerli.').summary.includes('güvenli olduğunu kanıtlamaz'));
assert.ok(analyze('').error);

assert.equal(prepareAddress('https://example.com/path?token=private#frag'), 'https://example.com/path');
assert.throws(() => prepareAddress('https://name:secret@example.com/'));
assert.throws(() => prepareAddress('file:///tmp/test'));
assert.throws(() => prepareAddress('http://127.0.0.1/test'));

const inspectorNodes = new Map();
const element = () => ({
  value: '', textContent: '', hidden: false, disabled: false, checked: false,
  events: new Map(),
  addEventListener(type, callback) { this.events.set(type, callback); },
  run(type) { return this.events.get(type)({ preventDefault() {} }); },
  replaceChildren() {}, append() {}, prepend() {}, focus() {}
});
const getInspectorNode = (id) => {
  if (!inspectorNodes.has(id)) inspectorNodes.set(id, element());
  return inspectorNodes.get(id);
};
const outgoingChecks = [];
const outgoingVirusTotal = [];
let returnCheck;
let returnVirusTotal;
const inspectorContext = vm.createContext({
  URL,
  window: {},
  document: { getElementById: getInspectorNode, querySelector: element, createElement: element },
  fetch: async (url, options) => {
    if (url.endsWith('action=status')) return { ok: true, json: async () => ({ available: true }) };
    if (url.endsWith('action=check')) {
      outgoingChecks.push(JSON.parse(options.body));
      return new Promise((resolve) => { returnCheck = resolve; });
    }
    if (url === 'https://worker.example/lookup') {
      assert.equal(options.credentials, 'omit');
      outgoingVirusTotal.push(JSON.parse(options.body));
      return new Promise((resolve) => { returnVirusTotal = resolve; });
    }
    if (url.endsWith('.dat')) return { ok: true, text: async () => 'com\norg\n' };
    return { ok: true, json: async () => ({ virusTotal: 'https://worker.example/lookup' }) };
  }
});
vm.runInContext(fs.readFileSync(new URL('url-inspector.js', root), 'utf8'), inspectorContext);
await new Promise((resolve) => setImmediate(resolve));
const inspected = getInspectorNode('inspector-input');
const preview = getInspectorNode('live-address');
const consent = getInspectorNode('live-consent');
const check = getInspectorNode('live-check');
const status = getInspectorNode('live-status');
const vtConsent = getInspectorNode('vt-consent');
const vtCheck = getInspectorNode('vt-check');
const vtStatus = getInspectorNode('vt-status');
const vtPreview = getInspectorNode('vt-address');
const analyzeInput = async (value) => {
  inspected.value = value;
  inspected.run('input');
  await getInspectorNode('inspector-form').run('submit');
};
await analyzeInput('https://example.org/teslimat?code=practice-only#private-section');
assert.equal(preview.textContent, 'https://example.org/teslimat');
assert.equal(vtPreview.textContent, preview.textContent);
assert.equal(outgoingChecks.length, 0);
await check.run('click');
assert.equal(outgoingChecks.length, 0, 'Clicking without consent sends no request');
consent.checked = true;
consent.run('change');
const pending = check.run('click');
assert.deepEqual(outgoingChecks, [{ address: 'https://example.org/teslimat' }]);
assert.equal(outgoingVirusTotal.length, 0, 'Google consent does not apply to VirusTotal');
assert.equal(consent.checked, false);
await analyzeInput('https://example.org/yeniden');
returnCheck({ ok: true, json: async () => ({ status: 'flagged' }) });
await pending;
assert.equal(preview.textContent, 'https://example.org/yeniden');
assert.equal(status.textContent.includes('eşleşmesi bulundu'), false, 'A previous result cannot override a new analysis');
await analyzeInput('http://192.0.2.1/');
assert.equal(consent.disabled, true);
await analyzeInput('https://name:secret@example.org/');
assert.equal(consent.disabled, true);
assert.equal(preview.textContent, '');

await analyzeInput('https://example.org/kontrol?secret=example#intro');
assert.equal(vtPreview.textContent, 'https://example.org/kontrol');
await vtCheck.run('click');
assert.equal(outgoingVirusTotal.length, 0, 'VirusTotal requires its own consent');
vtConsent.checked = true;
vtConsent.run('change');
const firstVirusTotal = vtCheck.run('click');
assert.deepEqual(outgoingVirusTotal, [{ address: 'https://example.org/kontrol', consent: true }]);
assert.equal(vtConsent.checked, false);
returnVirusTotal({ ok: false, status: 429 });
await firstVirusTotal;
assert.match(vtStatus.textContent, /sorgu sınırına/);
vtConsent.checked = true;
vtConsent.run('change');
const secondVirusTotal = vtCheck.run('click');
await analyzeInput('https://example.org/diger');
returnVirusTotal({ ok: true, json: async () => ({ status: 'flagged' }) });
await secondVirusTotal;
assert.equal(vtStatus.textContent, '');
assert.equal(vtPreview.textContent, 'https://example.org/diger');

async function withServer(handler, action) {
  const server = createServer(handler);
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
  try { await action(`http://127.0.0.1:${server.address().port}`); }
  finally { await new Promise((resolve) => server.close(resolve)); }
}
assert.deepEqual(parseSafeBrowsingProtobuf(Buffer.from('120308ac02', 'hex')), { flagged: false, cacheSeconds: 300 });
assert.deepEqual(parseSafeBrowsingProtobuf(Buffer.from('0a030a0178120308ac02', 'hex')), { flagged: true, cacheSeconds: 300 });
assert.throws(() => parseSafeBrowsingProtobuf(Buffer.alloc(0)));
await withServer(createReputationHandler({ apiKey: '' }), async (base) => {
  assert.deepEqual(await (await fetch(`${base}/api/reputation/status`)).json(), { available: false });
  assert.deepEqual(await (await fetch(`${base}/api/reputation.php?action=status`)).json(), { available: false });
  assert.equal((await fetch(`${base}/api/reputation/check`, { method: 'POST', headers: { 'content-type': 'application/json' }, body: '{}' })).status, 503);
  assert.equal((await fetch(`${base}/api/reputation.php?action=check`, { method: 'POST', headers: { 'content-type': 'application/json' }, body: '{}' })).status, 503);
});
let calls = 0;
await withServer(createReputationHandler({ apiKey: 'test-key', fetchImpl: async (target, options) => {
  calls += 1;
  assert.equal(target.origin, 'https://safebrowsing.googleapis.com');
  assert.equal(target.searchParams.has('key'), false);
  assert.equal(options.headers['x-goog-api-key'], 'test-key');
  assert.equal(target.searchParams.get('urls'), 'https://example.com/bad');
  return { ok: true, json: async () => ({ threats: [{ threatTypes: ['SOCIAL_ENGINEERING'] }], cacheDuration: '60s' }) };
} }), async (base) => {
  const send = () => fetch(`${base}/api/reputation/check`, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ address: 'https://example.com/bad?token=private' }) });
  assert.deepEqual((await (await fetch(`${base}/api/reputation/status`)).json()), { available: true });
  const first = await send();
  assert.equal(first.status, 200);
  assert.equal((await first.json()).status, 'flagged');
  assert.equal((await (await send()).json()).status, 'flagged');
  assert.equal(calls, 1, 'Google result is cached for the stated duration');
  const invalid = await fetch(`${base}/api/reputation/check`, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ address: 'https://user:pass@example.com' }) });
  assert.equal(invalid.status, 400);
});

const html = fs.readFileSync(new URL('index.html', root), 'utf8');
for (const id of ['message-screen', 'path-screen', 'message-form', 'live-consent', 'live-check']) assert.ok(html.includes(`id="${id}"`), id);
const worker = fs.readFileSync(new URL('service-worker.js', root), 'utf8');
const journey = html.slice(html.indexOf('<main id="path-screen"')).split('</main>')[0];
const pathLinks = [...journey.matchAll(/<a href="([^"]+)" data-step="([^"]+)"/g)].map(([, href, step]) => [step, href]);
assert.deepEqual(pathLinks, [
  ['message', '#mesaj-incele'], ['video', '#video-kargo-mesaji'], ['decision', '#karar-simulatoru'],
  ['pre', '#olcme'], ['course', '#ders-ortak-oltalama'], ['post', '#olcme'], ['feedback', '#olcme']
]);
assert.ok(html.includes('id="video-kargo-mesaji"') && html.includes('data-message-example="kargo"'));
assert.deepEqual([...journey.matchAll(/data-path-mode="([^"]+)"/g)].map(m => m[1]), ['personal','field']);
assert.deepEqual([...journey.matchAll(/data-path-step="([^"]+)"/g)].map(m => m[1]).sort(),
  ['decision', 'feedback', 'message', 'post', 'pre', 'video'], 'Manual marks stay compatible with guest backups and exclude automatic course progress');
assert.ok(journey.includes('id="path-cancel"') && journey.includes('id="path-confirm-reset"'));
const journeyCss = html.match(/href="(learning-path\.css[^"]*)"/)[1];
assert.ok(worker.includes("'" + journeyCss + "'"));
for (const file of ['message-analyzer.js', 'learning-path.js']) {
  const src = [...html.matchAll(/<script src="([^"]+)" defer>/g)].map((match) => match[1]).find((path) => path.split('?')[0] === file);
  assert.ok(src && worker.includes(`'${src}'`), file);
}
console.log('New modules passed: local message analysis, optional reputation service, caching, privacy checks and navigation assets.');
