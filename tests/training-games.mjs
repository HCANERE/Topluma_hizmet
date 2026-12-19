import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import vm from 'node:vm';
import { createServer } from 'node:http';
import { serveStatic } from '../scripts/serve.mjs';
import worker, { cleanAddress } from '../deployment/virustotal/worker.mjs';
import { lessonPages } from '../content/lesson-pages.mjs';

const dist = new URL('../dist/', import.meta.url);
const context = vm.createContext({ window: {location:{search:"?olcum=v42"}}, document: { getElementById: () => null }, URL, URLSearchParams });
for (const file of ['egitim-oyunlari.js', 'url-inspector.js', 'saha-oturumu.js']) {
  vm.runInContext(await readFile(new URL(file, dist), 'utf8'), context);
}
const { modes, selectRound, scoreAnswer, validSnapshot, options } = context.window.TOD_TRAINING_GAMES;
const { analyzeAddress, exampleParts } = context.window.TOD_URL_INSPECTOR;
const { newCode, formUrl, aggregate } = context.window.TOD_FIELDWORK;

for (const [mode, settings] of Object.entries(modes)) {
  const entries = JSON.parse(await readFile(new URL(`oyun-${mode}.json`, dist), 'utf8'));
  assert.equal(entries.length, { inbox:16, link:15, audio:6, news:8, profile:6, order:6, fast:20 }[mode]);
  assert.equal(new Set(entries.map((entry) => entry.id)).size, entries.length);
  for (const audience of ['youth', 'parents', 'seniors']) {
    const first = selectRound(mode, entries, audience, [], () => .3);
    assert.equal(first.length, settings.limit);
    const ids = first.map((entry) => entry.id);
    assert.equal(new Set(ids).size, settings.limit);
    if (mode === 'audio') assert.equal(first[0].audience, audience);
    else assert.ok(first.slice(0, settings.basic).every((entry) => entry.level === 'basic'));
    {
      const following = selectRound(mode, entries, audience, ids, () => .3);
      assert.ok(following.every((entry) => !ids.includes(entry.id)));
    }
    if (mode === 'inbox') {
      const following = selectRound(mode, entries, audience, ids, () => .6);
      for (const key of ['whatsapp-kayit-kodu','whatsapp-oylama']) assert.ok([...first,...following].some(x => x.id === key));
      for (const round of [first, following]) {
        assert.equal(new Set(round.map(item => item.correct)).size,3);
        assert.ok(round.slice(settings.basic).every(({ level }) => level === 'advanced'));
      }
      const previousCases = entries.filter(({ required }) => !required);
      const previousRound = selectRound(mode, previousCases, audience, [], () => .3);
      const previousSave = { audience, ids: previousRound.map(({ id }) => id),
        answers: [previousRound[0].correct], index: 1, seconds: 0,
        layouts: previousRound.map((item) => Object.keys(options(mode, item))) };
      assert.ok(validSnapshot(mode, entries, previousSave), 'An inbox round from the previous version is still valid');
    }
    const firstAnswer = mode === 'profile' ? first[0].signals.filter((signal) => signal.risk).map((signal) => signal.id) :
      mode === 'order' ? first[0].steps.map((step) => step.id) : first[0].correct;
    assert.equal(scoreAnswer(mode, first[0], firstAnswer), true);
    assert.equal(scoreAnswer(mode, first[0], 'forged-answer'), false);
    const saved = { audience, ids, answers: [firstAnswer], index: 1, seconds: 0,
      layouts: first.map((item) => item.steps?.map((step) => step.id) || Object.keys(options(mode, item))) };
    assert.equal(validSnapshot(mode, entries, saved), true);
    assert.equal(validSnapshot(mode, entries, {...saved, level:4}), false);
    for (const level of [1,2,3]) {
      assert.equal(validSnapshot(mode, entries, {...saved, level}), true);
      const round = selectRound(mode,entries,audience,[],()=>.32,level);
      assert.equal(new Set(round.map(q=>q.id)).size,settings.limit);
      if (mode==='audio') {
        assert.equal(round[0].audience,audience);
        assert.equal(new Set(round.map(q=>q.audience)).size,3);
      } else if (level!==2) {
        const preferred = level===1 ? 'basic' : 'advanced';
        const countPreferred = list=>list.filter(q=>q.level===preferred).length;
        assert.equal(countPreferred(round),Math.min(settings.limit,countPreferred(entries)));
      }
      const seen = round.map(q=>q.id);
      const replay = selectRound(mode,entries,audience,seen,()=>.32,level);
      assert.ok(replay.some(q=>!seen.includes(q.id)));
    }
    assert.equal(validSnapshot(mode, entries, { ...saved, answers: ['wrong-id', firstAnswer], index: 0 }), false);
    assert.equal(validSnapshot(mode, entries, { ...saved, ids: [...ids.slice(1), ids[1]] }), false);
    assert.equal(validSnapshot(mode, entries, { ...saved, layouts: [null, ...saved.layouts.slice(1)] }), false);
  }
}
assert.ok(analyzeAddress('https://bit.ly/example').findings.some((text) => text.includes('kısaltıcı')));
assert.ok(analyzeAddress('https://hesap.аtlas.example.net/giris').findings.some((text) => text.includes('xn--')));
assert.ok(exampleParts('https://example.org/odeme?ref=ornek').some(([name, part]) => name === 'Parametre' && part === 'ref=ornek'));
const code = newCode((array) => array.fill(31));
assert.equal(code, '777777777777');
assert.ok(formUrl('https://docs.google.com/forms/d/e/FORM/viewform?entry.42=TODCODEPLACE', code).includes('entry.42=777777777777'));
const embeddedForm = new URL(formUrl('https://docs.google.com/forms/d/e/FORM/viewform?entry.42=TODCODEPLACE', code, true));
assert.equal(embeddedForm.searchParams.get('entry.42'), code);
assert.equal(embeddedForm.searchParams.get('embedded'), 'true');
assert.equal(formUrl('https://docs.google.com/forms/d/e/FORM/viewform?entry.42=TODCODEPLACE', `TEST-${code}`), null);
const testForm = new URL(formUrl('https://docs.google.com/forms/d/e/FORM/viewform?entry.42=TODCODEPLACE&entry.65=TODVERSIONPLACE&entry.90=ignore', `TEST-${code}`));
assert.equal(testForm.searchParams.get('entry.42'), `TEST-${code}`);
assert.equal(testForm.searchParams.get('entry.65'), 'v42');
assert.equal(testForm.searchParams.has('entry.90'), false);
assert.equal(formUrl('https://example.org/forms/d/e/FORM/viewform?entry.42=TODCODEPLACE', code), null);
assert.equal(aggregate({ matched: 2, change: 25, feedback: 1, positive: 1 }).change, 25);
assert.equal(aggregate({ matched: 2, change: 25, feedback: 3, positive: 1 }), null);
assert.equal(cleanAddress('https://example.org/info?private=yes#fragment'), 'https://example.org/info');
assert.equal(cleanAddress('http://127.0.0.1/'), null);
assert.equal(cleanAddress('https://user:pass@example.org/info'), null);
const origin = 'https://sibertoplum.omeratici.com';
const env = { SITE_ORIGIN: origin };
const denied = await worker.fetch(new Request('https://worker.example/lookup', { headers: { Origin: 'https://example.org' } }), env);
assert.equal(denied.status, 403);
const missingSecret = await worker.fetch(new Request('https://worker.example/lookup', { method: 'POST', headers: { Origin: origin } }), env);
assert.equal(missingSecret.status, 503);

const server = createServer(serveStatic);
await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
try {
  const base = `http://127.0.0.1:${server.address().port}`;
  const lessons = lessonPages.map(({ name }) => name + '.html');
  assert.equal(lessons.length, 5);
  const home = await (await fetch(base)).text();
  const hero = home.match(/<section class="home-hero"[\s\S]*?<\/section>/)?.[0];
  assert.ok(hero?.includes('Ad, e-posta veya telefon istenmez.'));
  assert.match(hero, /href="#baslangic"><span>Bana eğitim öner/);
  assert.ok(hero.includes('href="#kategoriler"') && hero.includes('href="#inceleme-araclari"'));
  assert.ok(hero.includes('data-demo="link"') && hero.includes('data-demo="app"'));
  assert.doesNotMatch(hero, /href="[^"]*example\.com/);
  const practice = home.match(/<li class="home-stage" id="pratik">[\s\S]*?<\/ul>/)?.[0];
  assert.equal((practice?.match(/<a href=/g) || []).length, 3);
  assert.ok(practice.includes('Başlangıç turu') && practice.includes('Eğitim oyunları'));
  const homeLessons = home.match(/<!-- home-lessons:start -->[\s\S]*?<!-- home-lessons:end -->/)?.[0];
  assert.equal((homeLessons?.match(/Yaklaşık 2 dk okuma/g) || []).length, 3);
  lessonPages.filter(({ featured }) => featured).forEach(({ name }) => assert.ok(homeLessons.includes(`href="${name}.html"`)));
  const releaseTag = home.match(/<time data-release-date datetime="\d{4}-\d{2}-\d{2}">.*?<\/time>/)?.[0];
  assert.ok(releaseTag);
  for (const path of ['gizlilik.html', 'hakkinda.html']) {
    assert.ok((await (await fetch(`${base}/${path}`)).text()).includes(releaseTag));
  }
  const assessment = home.match(/<main id="assessment-screen"[\s\S]*?<\/main>/)?.[0];
  assert.ok(assessment?.includes('id="fieldwork"'), 'The forms are mounted directly inside Değerlendir');
  for (const phase of ['pre', 'post', 'feedback']) {
    assert.ok(assessment.includes('data-fieldwork-step="' + phase + '"'));
    assert.ok(assessment.includes('id="fieldwork-' + phase + '"'));
  }
  const tracker = assessment.match(/<nav id="fieldwork-progress"[\s\S]*?<\/nav>/)?.[0];
  assert.ok(tracker && assessment.indexOf(tracker) < assessment.indexOf('id="fieldwork-start"'));
  assert.deepEqual([...tracker.matchAll(/data-fieldwork-step="([^"]+)"/g)].map(m=>m[1]), ['pre','course','post','feedback']);
  assert.equal((tracker.match(/aria-current="step"/g) || []).length, 1);
  assert.ok(!assessment.includes('<iframe'), 'Forms must be loaded only on explicit navigation');
  assert.equal((assessment.match(/data-fieldwork-frame/g) || []).length, 3);
  assert.ok(!assessment.includes('id="assessment-start"'));
  assert.ok(!home.includes('<script src="assessment.js"'));
  assert.ok(home.includes('<script src="saha-oturumu.js?v=58" defer></script>'));
  assert.ok(assessment.includes('id="legacy-report-link" hidden'));
  assert.ok(assessment.includes('id="fieldwork-share" type="button" hidden'));
  assert.ok(assessment.includes('href="hakkinda.html#olcum-iletisim"'));
  assert.ok(assessment.indexOf('href="gizlilik.html#olcum"') < assessment.indexOf('id="fieldwork-begin"'));
  assert.ok(!home.includes('href="saha-oturumu.html"'));
  const legacy = await fetch(`${base}/saha-oturumu.html`);
  assert.equal(legacy.status, 200);
  const redirect = await legacy.text();
  assert.match(redirect, /http-equiv="refresh" content="0; url=index\.html#olcme"/);
  assert.ok(!redirect.includes('id="fieldwork"'));
  const sitemap = await (await fetch(`${base}/sitemap.xml`)).text();
  assert.ok(!sitemap.includes('saha-oturumu.html'));
  for (const path of lessons) assert.ok(home.includes(`href="${path}"`), path);
  const gameIndex = await (await fetch(`${base}/egitim-oyunlari.html`)).text();
  for (const { name, games } of lessonPages) {
    for (const game of games) assert.ok(gameIndex.includes(`data-training-lesson="${game}" href="${name}.html"`));
  }
  const urls = ['egitim-oyunlari.html', 'saha-formlari.json?v=1', 'saha-ozeti.json?v=1', 'itibar-sorgu.json?v=1', ...lessons, ...Object.keys(modes).map((mode) => `oyun-${mode}.json?v=46`)];
  for (const path of urls) {
    const response = await fetch(`${base}/${path}`);
    assert.equal(response.status, 200, path);
    if (path.includes('.json')) {
      assert.match(response.headers.get('content-type'), /application\/json/);
      assert.ok(await response.json());
    } else {
      const html = await response.text();
      assert.ok(html.includes('property="og:image"'), path);
      if (lessons.includes(path)) {
        assert.ok(html.includes(`rel="canonical" href="${origin}/${path}"`));
        assert.doesNotMatch(html, /\b(?:155|158)\b/);
        for (const [, href] of html.matchAll(/(?:href|src)="(\.\.\/[^"]+)"/g)) {
          const target = new URL(href, `${base}/${path}`);
          assert.equal((await fetch(target)).status, 200, `${path} → ${href}`);
        }
      }
    }
  }
} finally {
  await new Promise((resolve) => server.close(resolve));
}
console.log('Training games passed: seven game flows, case selection, resume validation, form prefill, URL privacy, and public routes.');
