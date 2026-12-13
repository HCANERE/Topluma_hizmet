import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import { createServer } from 'node:http';
import { serveStatic } from '../scripts/serve.mjs';
import { navigation } from '../scripts/site-navigation.mjs';
import { lessonPages } from '../content/lesson-pages.mjs';

const root = new URL('../dist/', import.meta.url);
const html = fs.readFileSync(new URL('index.html', root), 'utf8');
const pages = ['mesaj-inceleme', 'baglanti-inceleme', 'acil-yardim', 'hakkinda', 'gizlilik'];
const context = { window: {}, document: { getElementById: () => null } };
vm.createContext(context);
for (const file of ['report-merge.js', 'media-lab.js', 'message-analyzer.js', 'fotograf-verileri.js', 'fotograf-atolyesi.js', 'ses-verileri.js', 'ses-dalgalari.js', 'ses-atolyesi.js']) vm.runInContext(fs.readFileSync(new URL(file, root), 'utf8'), context);

const { parseExport, mergeReports, createCsv } = context.window.TOD_REPORT_MERGE;
const first = { count: 2, preTotal: 3, postTotal: 8, feedbackYes: 1, feedbackCount: 2, postMisses: [0, 1, 0, 0, 1] };
const second = { count: 3, preTotal: 7, postTotal: 12, feedbackYes: 2, feedbackCount: 3, postMisses: [1, 0, 0, 1, 0] };
assert.deepEqual(JSON.parse(JSON.stringify(parseExport(createCsv(first)))), first);
const total = mergeReports([parseExport(createCsv(first)), parseExport(createCsv(second))]);
assert.deepEqual(JSON.parse(JSON.stringify(total)), { count: 5, preTotal: 10, postTotal: 20, feedbackYes: 3, feedbackCount: 5, postMisses: [1, 1, 0, 1, 1] });
assert.throws(() => parseExport('"Ölçüt";"Değer"\n"Tamamlanan oturum";"1"'), /Eski CSV/);
assert.throws(() => parseExport(createCsv({ ...first, preTotal: 11 })), /tutarsız/);
assert.throws(() => parseExport(createCsv({ ...first, feedbackYes: 3 })), /tutarsız/);

const cases = context.window.TOD_MEDIA_LAB.cases;
assert.equal(cases.length, 3);
for (const item of cases) {
  assert.equal(item.options.length, 3);
  assert.ok([0, 1, 2].includes(item.correct));
  assert.ok(item.explanation.length > 40);
}
assert.ok(context.window.TOD_MESSAGE_ANALYZER.analyzeMessage('Hemen 14 TL odeme yapin').findings.some((item) => item.id === 'payment'));

const pairs = context.window.TOD_PHOTO_PAIRS;
assert.ok(pairs.length >= 3);
const photoFiles = new Set();
for (const pair of pairs) {
  assert.equal(pair.options.length, 3);
  assert.equal(new Set(pair.options.map(([option]) => option)).size, 3);
  assert.ok(pair.options.every(([option, reason]) => option && reason));
  assert.ok(pair.point.length === 2 && pair.point.every(n => n > 0 && n < 100));
  for (const link of [pair.source, pair.photo, pair.guide]) assert.equal(new URL(link).protocol, 'https:');
  for (const kind of ['original','edited']) {
    const path = `media/bakis-${pair[kind]}.jpg`;
    assert.ok(!photoFiles.has(path) && pair.description[kind]);
    photoFiles.add(path);
  }
}
assert.ok(html.includes('href="#hangisi-yapay-zeka"') && html.includes('id="photo-screen"'));
const listening = context.window.TOD_LISTENING;
assert.ok(listening.length >= 4);
const clips = new Set();
for (const item of listening) {
  assert.ok(item.recording && item.sentence && item.writer && item.text && item.takeaway);
  assert.equal(new Set(item.choices.map(choice => choice[0])).size, 3);
  assert.ok(item.choices.every(([option, reason]) => option && reason));
  for (const id of [item.human, item.synthetic]) {
    const file = 'media/duy-' + id + '.mp3';
    const wave = context.window.TOD_WAVEFORMS[id];
    assert.ok(wave.seconds > 1 && wave.bars.length === 42 && new Set(wave.bars).size > 6, file);
    assert.ok(wave.bars.every(x => x > 0 && x <= 100));
    assert.ok(!clips.has(file), file);
    clips.add(file);
  }
}
assert.ok(html.includes('href="#ses-atolyesi"') && html.includes('id="listen-screen"'));
for (const path of ['egitim-oyunlari.html','ogrenme/sahte-arama.html']) {
  assert.ok(fs.readFileSync(new URL(path,root),'utf8').includes('index.html#ses-atolyesi'), path);
}
const server = createServer(serveStatic);
await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
try {
  const base = `http://127.0.0.1:${server.address().port}`;
  const distinct = new Set();
  for (const file of clips) {
    const response = await fetch(base + '/' + file);
    assert.equal(response.status, 200, file);
    assert.equal(response.headers.get('content-type'), 'audio/mpeg', file);
    const body = Buffer.from(await response.arrayBuffer());
    assert.ok(body.length > 9000 && (body.readUInt16BE(0) & 0xffe0) === 0xffe0, file);
    distinct.add(body.toString('base64'));
  }
  assert.equal(distinct.size, clips.size);
  for (const file of photoFiles) {
    const response = await fetch(`${base}/${file}`);
    assert.equal(response.status, 200, file);
    assert.equal(response.headers.get('content-type'), 'image/jpeg');
    const image = Buffer.from(await response.arrayBuffer());
    assert.equal(image.readUInt16BE(0), 0xffd8, file);
  }
  for (const asset of ['vendor/ocr/tesseract.min.js', 'vendor/ocr/worker.min.js', 'vendor/ocr/core/tesseract-core-lstm.wasm.js', 'vendor/ocr/lang/tur.traineddata.gz']) {
    assert.equal((await fetch(`${base}/${asset}`, { method: 'HEAD' })).status, 200, asset);
  }
  for (const slug of pages) {
    const response = await fetch(`${base}/${slug}.html`);
    assert.equal(response.status, 200, slug);
    const page = await response.text();
    assert.ok(page.includes(`rel="canonical" href="https://sibertoplum.omeratici.com/${slug}.html"`), slug);
    assert.equal([...page.matchAll(/<h1\b/g)].length, 1, slug);
    assert.ok(page.includes('property="og:image"'), slug);
    assert.ok(!/<main\b[^>]*\bhidden\b/.test(page), slug);
    if (slug === 'acil-yardim') {
      const choices = [...page.matchAll(/<details id="([^"]+)" name="help-choice">([\s\S]*?)<\/details>/g)];
      assert.deepEqual(choices.map(([, id]) => id), ['baglanti', 'hesap', 'para', 'uygulama']);
      assert.ok(choices.every(([, , steps]) => [...steps.matchAll(/<li>/g)].length <= 4));
    }
  }
  assert.equal((await fetch(`${base}/media/paylasim-kapagi.png`, { method: 'HEAD' })).headers.get('content-type'), 'image/png');
  for (const subset of ['latin', 'latin-ext']) {
    const font = await fetch(`${base}/fonts/plus-jakarta-sans-${subset}.woff2`);
    assert.equal(font.headers.get('content-type'), 'font/woff2');
    assert.equal(Buffer.from(await font.arrayBuffer()).subarray(0, 4).toString(), 'wOF2');
  }
  const videos = [...html.matchAll(/<source src="([^"]+)" type="video\/mp4">/g)];
  assert.equal(videos.length, [...html.matchAll(/<video\b/g)].length);
  for (const [, path] of videos) {
    const video = await fetch(`${base}/${path}`, { headers: { Range: 'bytes=0-11' } });
    assert.equal(video.status, 206, path);
    assert.equal(video.headers.get('content-type'), 'video/mp4', path);
    assert.match(video.headers.get('content-range'), /^bytes 0-11\/\d+$/, path);
    assert.equal(Buffer.from(await video.arrayBuffer()).subarray(4, 8).toString(), 'ftyp', path);
  }
  assert.equal((await fetch(`${base}/sitemap.xml`, { method: 'HEAD' })).headers.get('content-type'), 'application/xml; charset=utf-8');
  assert.equal((await fetch(`${base}/vendor/ocr/core/../secret.txt`)).status, 404);
} finally { await new Promise((resolve) => server.close(resolve)); }

assert.ok(html.includes('<title>Tıklamadan Önce Düşün | Ücretsiz Dijital Güvenlik Eğitimi</title>'));
const sections = ['home-title', 'tools-title', 'category-title', 'features-title', 'how-title', 'home-privacy-title'];
assert.ok(sections.every((id, index) => html.indexOf(`id="${id}"`) > (index ? html.indexOf(`id="${sections[index - 1]}"`) : -1)));
assert.ok(html.includes('href="https://www.turkiye.gov.tr/siberguvenlik-internet-ihbar-basvurusu"'));
for (const id of ['review-screen', 'media-screen', 'reports-screen', 'guest-progress', 'message-image']) assert.ok(html.includes(`id="${id}"`), id);
const worker = fs.readFileSync(new URL('service-worker.js', root), 'utf8');
for (const file of photoFiles) assert.ok(worker.includes(`'${file}'`), file);
assert.ok(worker.includes('fotograf-atolyesi.css?v=49'));
for (const file of clips) assert.ok(worker.includes("'" + file + "'"), file);
assert.ok(worker.includes('ses-atolyesi.css?v=50'));
// Pages at both directory depths must keep the same disclosure controls and targets.
const navTargets = [...navigation().matchAll(/<a href="([^"]+)" data-section-link="([^"]+)"/g)];
assert.equal(new Set(navTargets.map(([, ,key])=>key)).size, navTargets.length);
for (const key of ['lessons','videos','path','games','training','photos','listen','message','inspector','assessment']) {
  assert.ok(navTargets.some(([, ,id])=>id===key),key);
}
for (const slug of ['index', ...pages, 'egitim-oyunlari', ...lessonPages.map(l=>l.name)]) {
  const pageURL = new URL(slug + '.html',root);
  const page = fs.readFileSync(pageURL,'utf8').replaceAll('\r\n','\n');
  const header = navigation(slug, slug.startsWith('ogrenme/')?'../':'');
  assert.ok(page.includes(header), 'Navigation needs rebuilding on '+slug);
  assert.deepEqual([...header.matchAll(/<summary data-site-nav="(\w+)"/g)].map(m=>m[1]),['learn','practice','analyze','measure']);
  for (const [,panel] of header.matchAll(/aria-controls="(tn-\w+)"/g)) {
    assert.equal(page.split('id="'+panel+'"').length,2,panel);
  }
  for (const [,href,key] of header.matchAll(/<a href="([^"]+)" data-section-link="([^"]+)"/g)) {
    const expected = navTargets.find(([, ,id])=>id===key)[1];
    const url = new URL(href,pageURL);
    assert.equal(url.href,new URL(expected,new URL('index.html',root)).href,slug+' '+key);
    assert.ok(fs.existsSync(url),url.href);
  }
  for(const [,file] of page.matchAll(/(?:src|href)="(?:\.\.\/)?(navigation\.(?:css|js)\?v=\d+)"/g)) {
    assert.ok(worker.includes("'"+file+"'"),file);
  }
}
const assets = [...html.matchAll(/<script src="([^"]+)" defer>/g)].map((match) => match[1]);
for (const file of ['app.js', 'portal.js', 'kanal.js', 'extra-scenarios.js', 'image-ocr.js', 'guest-progress.js', 'report-merge.js', 'media-lab.js', 'fotograf-atolyesi.js', 'fotograf-verileri.js', 'ses-verileri.js', 'ses-dalgalari.js', 'ses-atolyesi.js']) {
  const asset = assets.find((path) => path.split('?')[0] === file);
  assert.ok(asset && worker.includes(`'${asset}'`), file);
}
assert.equal([...html.matchAll(/class="video-transcript"/g)].length, [...html.matchAll(/<video\b/g)].length);
for (const slug of pages) assert.ok(worker.includes(`'${slug}.html'`), slug);
assert.ok(worker.includes("'kanal.css?v=48'"));
assert.ok(!html.includes('<iframe src="https://www.youtube'));
for (const file of ['index.html', 'hakkinda.html', 'gizlilik.html', 'ogrenme/sahte-mesaj.html']) {
  const page = fs.readFileSync(new URL(file,root),'utf8');
  assert.match(page, /href="https:\/\/www\.youtube\.com\/@guvenlidijitaltoplum"/);
  assert.match(page, /href="https:\/\/www\.instagram\.com\/sibertoplum\.1\/"/);
}
console.log('Expansion passed: adaptive review, OCR assets, report merging, media cases, image pairs, Turkish audio pairs, and guest entry points.');
