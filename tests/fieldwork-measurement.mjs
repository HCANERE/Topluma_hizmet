import assert from 'node:assert/strict';
import { fieldworkSource } from '../scripts/fieldwork-source.mjs';
import vm from 'node:vm';

const script = fieldworkSource('v42');
const { readSahaResponse, calculateSahaSummary, sahaSorular, sahaGeriBildirim } = vm.runInNewContext(script +
  '\n({ readSahaResponse, calculateSahaSummary, sahaSorular, sahaGeriBildirim })');

function response(phase, code, timestamp, options = {}) {
  const questions = phase === 'feedback' ? sahaGeriBildirim : sahaSorular;
  const entries = questions.map(([title, choices, correct], index) => [title, phase === 'feedback'
    ? choices[index === 0 && options.negative ? 3 : 0]
    : choices[index < (options.score ?? 5) ? correct : (correct + 1) % choices.length]]);
  if (options.malformed) entries[0][1] = 'Geçersiz yanıt';
  const additional = options.version ? [['Ölçüm sürümü', options.version], ['Gönüllü katılım', 'Evet'], ['Yaş grubu', '60 ve üzeri']] : [];
  const fields = [...additional, ...entries.reverse(), ['Oturum kodu', code]];
  return readSahaResponse(phase, {
    getTimestamp: () => new Date(timestamp),
    getItemResponses: () => fields.map(([title, answer]) => ({
      getItem: () => ({ getTitle: () => title }), getResponse: () => answer
    }))
  });
}

const saha = 'AAAAAAAAAAAA';
const test = 'TEST-BBBBBBBBBBBB';
const pilot = 'PILOT-CCCCCCCCCCCC';
const orphan = 'TEST-DDDDDDDDDDDD';
const rows = {
  pre: [response('pre', saha, 100, { score: 3 }), response('pre', test, 100, { score: 2, version: 'v42' }),
    response('pre', test, 110, { score: 5, version: 'v42' }), response('pre', pilot, 100, { score: 1 }),
    response('pre', orphan, 100), response('pre', 'BOZUK', 100)],
  post: [response('post', test, 90, { score: 0 }), response('post', test, 150, { score: 4, version: 'v42' }),
    response('post', test, 160, { score: 0, version: 'v42' }), response('post', pilot, 150, { score: 5 }),
    response('post', orphan, 90), response('post', saha, 150, { score: 4 }), response('post', saha, 160, { malformed: true })],
  feedback: [response('feedback', test, 130, { negative: true }), response('feedback', test, 180),
    response('feedback', saha, 180, { negative: true }), response('feedback', orphan, 180)]
};

const real = calculateSahaSummary(rows, 'saha');
assert.equal(real.matched, 1);
assert.equal(real.change, 20);
assert.equal(real.positive, 0);
assert.equal(real.duplicates, 0);
assert.equal(real.versions.get('Belirtilmedi'), 1);

const rehearsal = calculateSahaSummary(rows, 'test');
assert.equal(rehearsal.pre, 2);
assert.equal(rehearsal.matched, 1);
assert.equal(rehearsal.change, 40);
assert.equal(rehearsal.median, 40);
assert.equal(rehearsal.positive, 1);
assert.equal(rehearsal.feedback, 1);
assert.equal(rehearsal.duplicates, 4);
assert.equal(rehearsal.versions.get('v42'), 1);
assert.equal(rehearsal.breakdown.get('Yaş · 60 ve üzeri').gain, 40);
assert.equal(rehearsal.breakdown.get('Cihaz · Belirtilmedi').count, 1);
assert.equal(rehearsal.accuracy[2][0], 0);
assert.equal(rehearsal.accuracy[2][1], 100);

const trial = calculateSahaSummary(rows, 'pilot');
assert.equal(trial.matched, 1);
assert.equal(trial.change, 80);
assert.equal(trial.feedback, 0);
const noPairs = calculateSahaSummary({ ...rows, post: rows.post.slice(0, 1) }, 'test');
assert.equal(noPairs.matched, 0);
assert.equal(noPairs.change, null);

console.log('Fieldwork checks passed for legacy responses, cohort isolation, duplicates and out-of-order submissions.');
