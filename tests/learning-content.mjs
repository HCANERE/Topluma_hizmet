import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import { lessonPages } from '../content/lesson-pages.mjs';
import { fieldworkSource } from '../scripts/fieldwork-source.mjs';

const root = new URL('../dist/', import.meta.url);
const context = { window: {}, document: { getElementById: () => null }, URL };
vm.createContext(context);
for (const file of ['decision-data.js', 'url-inspector.js', 'lessons-data.js', 'onboarding-data.js']) {
  vm.runInContext(fs.readFileSync(new URL(file, root), 'utf8'), context);
}

const scenarios = context.window.TOD_DECISIONS;
assert.equal(scenarios.length, 12);
assert.equal(new Set(scenarios.map((item) => item.id)).size, scenarios.length);
for (const item of scenarios) {
  assert.equal(item.stages.length, 3, item.id);
  assert.ok(item.takeaway && item.message && item.sender);
  for (const stage of item.stages) {
    assert.equal(stage.options.length, 3, item.id);
    assert.equal(stage.options.filter((choice) => choice.correct).length, 1, item.id);
    assert.ok(stage.options.every((choice) => choice.text && choice.feedback), item.id);
  }
  const text = JSON.stringify(item);
  assert.ok(!/https?:\/\//.test(text), `${item.id}: no live scenario link`);
  for (const match of text.matchAll(/\b[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}\b/g)) {
    assert.ok(match[0].endsWith('.example.com') || match[0] === 'example.com', `${item.id}: fictional domains only`);
  }
}

const formScript = fieldworkSource('v42');
const forms = vm.runInContext(formScript + '\n({ tests: sahaSorular, feedback: sahaGeriBildirim })', context);
assert.equal(forms.tests.length, 5);
assert.ok(forms.tests.every(([question, options, answer]) =>
  question && options.length === 3 && Number.isInteger(answer) && answer >= 0 && answer < options.length));
assert.equal(forms.feedback.length, 3);

const lessons = context.window.TOD_LESSONS;
const artwork = fs.readFileSync(new URL('media/lesson-art.svg',root),'utf8');
const html = fs.readFileSync(new URL('index.html',root),'utf8');
const { questions, recommend } = context.window.TOD_ONBOARDING_DATA;
assert.deepEqual(Array.from(questions, question => question.key), ['topic', 'uses', 'age', 'format']);
const options = key => Object.keys(questions.find(question => question.key === key).options);
const covered = new Set();
for (const topic of ['', ...options('topic')]) {
  for (const age of ['', ...options('age')]) {
    for (const uses of [[], ...options('uses').map(use => [use]), ['social', 'games']]) {
      const { path, format, selected } = recommend({ topic, age, uses, format: 'practice' });
      if (topic && topic !== 'general') assert.equal(path.topic, topic);
      assert.equal(format, 'practice');
      assert.ok(!selected.includes(undefined));
      assert.ok(lessons.some(lesson => lesson.id === path.lesson), path.lesson);
      assert.ok(html.includes('id="video-' + path.video + '"'), path.video);
      assert.ok(html.includes('href="' + path.route + '"'), path.route);
      covered.add(path.id);
    }
  }
}
assert.equal(covered.size, 11);
assert.equal(recommend({topic:'synthetic', uses:['messages']}).path.route, '#ses-atolyesi');
assert.equal(recommend({topic:'synthetic', uses:['social']}).path.route, '#medya-laboratuvari');
assert.equal(recommend({}).format, 'lesson');
assert.equal(recommend({}).path.id, 'basics');
const worker = fs.readFileSync(new URL('service-worker.js',root),'utf8');
assert.ok(worker.includes('media/lesson-art.svg') && artwork.includes('<symbol id="library"'));
for (const { name, workshop } of lessonPages) {
  const article = fs.readFileSync(new URL(name + '.html', root), 'utf8');
  assert.ok(lessons.some(l => l.id === workshop.id));
  assert.ok(article.includes('href="../index.html#ders-' + workshop.id + '"'), name);
  assert.ok(article.includes('href="../media/lesson-art.svg#' + workshop.id + '"'), name);
}
assert.equal(lessons.length, 18);
assert.equal(new Set(lessons.map((lesson) => lesson.id)).size, 18);
for (const group of ['common', 'youth', 'parents', 'seniors']) {
  assert.equal(lessons.filter((lesson) => lesson.group === group).length, group === "common" ? 6 : 4, group);
}
for (const lesson of lessons) {
  assert.ok(lesson.title && lesson.intro && lesson.example && lesson.signals && lesson.takeaway, lesson.id);
  assert.equal(lesson.actions.length, 3, lesson.id);
  const {guide, task, id} = lesson;
  assert.ok(artwork.includes('<symbol id="' + id + '"'), id);
  assert.ok(guide.goal && guide.from && guide.context && guide.check && guide.help && guide.channel, id);
  assert.equal(guide.clues.length,3,id);
  for (const part of ['quote','heading','note']) {
    assert.ok(guide.clues.every(c => c[part].trim()),id);
    assert.equal(new Set(guide.clues.map(c => c[part])).size,3,id);
  }
  for (const c of guide.clues) {
    for (const match of c.quote.matchAll(/\b[a-z0-9.-]+\.[a-z]{2,}\b/gi)) {
      assert.ok(/(^|\.)example\.com$/.test(match[0]),id);
    }
  }
  assert.equal(task.alternatives.length,2,id);
  assert.equal(task.corrections.length,task.alternatives.length,id);
  assert.ok(task.corrections.every(c => c.trim()),id);
  if (guide.watch) assert.ok(guide.watch.startsWith('#video-') && html.includes('id="'+guide.watch.slice(1)+'"'),id);
  assert.ok(lesson.practice.startsWith('#') && lesson.sourceUrl.startsWith('https://'), lesson.id);
  assert.ok(!/https?:\/\//.test(lesson.example), `${lesson.id}: example should not be clickable`);
  for (const match of lesson.example.matchAll(/\b[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}\b/g)) {
    assert.ok(match[0].endsWith('.example.com') || match[0] === 'example.com', `${lesson.id}: fictional domains only`);
  }
}

const psl = fs.readFileSync(new URL('vendor/public_suffix_list.dat', root), 'utf8');
assert.ok(psl.includes('Mozilla Public'));
const parser = context.window.TOD_URL_INSPECTOR;
const rules = parser.parseSuffixRules(psl);
assert.equal(parser.registeredDomain('portal.example.co.uk', rules), 'example.co.uk');
assert.equal(parser.registeredDomain('ogrenci.example.com.tr', rules), 'example.com.tr');
const special = parser.parseSuffixRules('*.ck\n!www.ck\n');
assert.equal(parser.registeredDomain('a.b.ck', special), 'a.b.ck');
assert.equal(parser.registeredDomain('a.www.ck', special), 'www.ck');

assert.ok(html.includes('id="lessons-screen"') && html.includes('href="#kisa-dersler"'));
const sources = [...html.matchAll(/<source src="(media\/[^"?]+\.mp4)(?:\?[^"]*)?"/g)].map((match) => match[1]);
const captions = [...html.matchAll(/<track kind="captions" src="(media\/[^"?]+\.vtt)(?:\?[^"]*)?"/g)].map((match) => match[1]);
assert.equal(sources.length, 15);
assert.equal(captions.length, 15);
for (const file of [...sources, ...captions]) assert.ok(fs.existsSync(new URL(file, root)), file);
for (const file of captions) assert.ok(fs.readFileSync(new URL(file, root), 'utf8').startsWith('WEBVTT'), file);
const subtitleLanguages = ['en', 'zh-Hans', 'hi', 'es', 'ar'];
const cueTime = /^(\d{2}:\d{2}:\d{2}\.\d{3}) --> (\d{2}:\d{2}:\d{2}\.\d{3})/gm;
// Validate the shared catalog against the shipped captions, exercises and lesson links.
for (const file of ['data.js','extra-scenarios.js','video-data.js']) {
  vm.runInContext(fs.readFileSync(new URL(file,root),'utf8'),context);
}
const {fallback, topics, workshops} = context.window.TOD_VIDEO_DATA;
const questionIds = new Set(Object.values(context.window.TOD_DATA).flatMap(g=>g.questions.map(q=>q.id)));
const localIds = [...html.matchAll(/<article class="video-card[^"]*" id="video-([^"]+)"/g)].map(m=>m[1]);
const clipKeys = new Set(localIds);
const remoteIds = new Set();
for (const entry of fallback) {
  assert.match(entry.id,/^[\w-]{11}$/);
  assert.ok(!remoteIds.has(entry.id) && entry.title);
  remoteIds.add(entry.id);
  if (entry.local) assert.ok(localIds.includes(entry.local),entry.id);
  else clipKeys.add(entry.id);
}
for (const key of clipKeys) {
  const item = topics[key];
  assert.ok(item?.label && item.question && questionIds.has(item.caseId),key);
  assert.ok(lessons.some(l=>l.id===item.topic) || workshops[key],key);
  if (localIds.includes(key)) assert.ok(item.seconds>0,key);
}
const transcripts = [...html.matchAll(/<details class="video-transcript">([\s\S]+?)<\/details>/g)];
assert.equal(transcripts.length,localIds.length);
const videos = [...html.matchAll(/<video\b[\s\S]*?<\/video>/g)].map(([video]) => video);
assert.equal(videos.length, sources.length);
videos.forEach((video, index) => {
  const tracks = [...video.matchAll(/<track kind="subtitles" src="(media\/[^"]+)" srclang="([^"]+)"/g)];
  assert.deepEqual(tracks.map((track) => track[2]), subtitleLanguages);
  const originalTimes = [...fs.readFileSync(new URL(captions[index], root), 'utf8').matchAll(cueTime)];
  const cueStarts = [...transcripts[index][1].matchAll(/<p data-start="([\d.]+)">/g)].map(m=>Number(m[1]));
  assert.deepEqual(cueStarts,originalTimes.map(m=>m[1].split(':').reduce((t,n)=>t*60+Number(n),0)));
  assert.ok(cueStarts.length && cueStarts.at(-1)<topics[localIds[index]].seconds,localIds[index]);
  for (const [, file] of tracks) {
    const translated = fs.readFileSync(new URL(file, root), 'utf8');
    assert.ok(translated.startsWith('WEBVTT\n\n'), file);
    const translatedTimes = [...translated.matchAll(cueTime)];
    assert.ok(translatedTimes.length, file);
    assert.equal(translatedTimes[0][1], originalTimes[0][1], file);
    assert.equal(translatedTimes.at(-1)[2], originalTimes.at(-1)[2], file);
    translatedTimes.forEach(([, start, end], cue) => {
      assert.ok(start < end && (cue === 0 || translatedTimes[cue - 1][2] <= start), file);
    });
  }
});
console.log('Learning content passed: 12 branched scenarios, paired test topics, domain rules, 15 local videos, timed transcripts and matched practice questions.');
