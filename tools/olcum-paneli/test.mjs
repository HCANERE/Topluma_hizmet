import vm from 'node:vm';
import assert from 'node:assert/strict';
import { logic, safe, html } from './kaynak.mjs';

// Deliberately use the public sample banks only. No private workbook is required.
const ctx = vm.createContext({});
const { forms, make, old, review, consent, scale } = vm.runInContext(
  logic(true) +
    '\n({forms:ROLES43,make:bank43,old:sahaSorular,review:FEEDBACK,consent:AGREEMENT,scale:sahaGeriBildirim})',
  ctx,
);
const prefix = ['Zaman damgası', 'Oturum kodu', 'Gönüllü katılım', 'Ölçüm sürümü'];
const keys = {};
const sheets = {};
for (const [i, role] of forms.entries()) {
  const q =
    role === 'feedback' ? review.map(([title, choices]) => ({ title, choices })) : make(role.at(-1));
  const title = 'Form Yanıtları ' + (i + 1);
  const pre = role.startsWith('pre');
  sheets[title] = [
    [
      ...prefix,
      ...q.map((v, j) => (role === 'feedback' ? v.title : j + 1 + ' / 10 · ' + v.title)),
      ...(pre ? ['Yaş grubu', 'Cihaz türü'] : []),
    ],
  ];
  keys[role] = (code, t, options = {}) =>
    sheets[title].push([
      '2026-12-17T12:00:' + String(t).padStart(2, '0'),
      code,
      options.consent ?? consent,
      options.version || 'v43',
      ...q.map((v) =>
        v.answerId ? v.choices[options.unsure ? 3 : 'abc'.indexOf(v.answerId)] : v.choices[0],
      ),
      ...(pre ? ['15–25', 'Test dışı'] : []),
    ]);
}
const sample = 'ABCDEFGHIJKL',
  pilot = 'PILOT-BBBBBBBBBBBB',
  trial = 'TEST-ABCDEFGHIJKL';
keys.postB(sample, 0);
keys.preA(sample, 1, { unsure: true });
keys.preA(sample, 2);
keys.postA(sample, 3);
keys.postB(sample, 4);
keys.feedback(sample, 5);
keys.preB(pilot, 6);
keys.feedback(pilot, 7);
keys.preA(trial, 8);
keys.preA('GEÇERSİZ', 9);
keys.preA('CCCCCCCCCCCC', 10, { consent: '' });
keys.preA(sample, 11, { version: 'v42' });
const out = ctx.panelModel_(sheets, '');
assert.equal(out.invalid, 1);
assert.equal(out.data.SAHA.sessions.length, 1);
const row = out.data.SAHA.sessions[0];
assert.equal(row.pre.score, 0);
assert.equal(row.post.score, 100);
assert.equal(row.device, 'Belirtilmedi');
assert.equal(row.feedback.answers.length, review.length);
assert.deepEqual(
  { ...out.data.SAHA.issues },
  { version: 1, early: 1, duplicate: 1, incomplete: 1, route: 1 },
);
assert.equal(out.data.PILOT.sessions[0].order, 'BA');
assert.equal(out.data.PILOT.sessions[0].post, null);
assert.equal(out.data.PILOT.unpaired.count, 1);
assert.equal(out.data.TEST.sessions.length, 1);
assert.ok(!safe(out).includes(sample) && !safe(out).includes(pilot));
assert.ok(!safe({ x: '<script>' }).includes('<'));
assert.throws(() => ctx.panelModel_({}, ''));
const legacy = {};
for (const [i, k] of ['on-test', 'son-test', 'geri-bildirim'].entries()) {
  const qs = i === 2 ? scale : old;
  const head = [...prefix, ...qs.map((q) => q[0])];
  const values = qs.map(([, choices, right]) => choices[right ?? 0]);
  legacy[k] = [
    head,
    [
      '2026-12-17T12:0' + i + ':00',
      sample,
      'Açıklamayı okudum ve gönüllü olarak katılmayı kabul ediyorum.',
      'v42',
      ...values,
    ],
  ];
}
const prior = ctx.panelModel_(legacy, '');
assert.equal(prior.data.SAHA.sessions[0].post.score, 100);
assert.equal(prior.data.SAHA.sessions[0].feedback.answers.length, scale.length);
const offline = html('offline', { at: new Date().toISOString(), books: [out, prior] });
assert(!offline.includes(sample));
assert(!offline.includes('/* LOGIC */'));
new vm.Script(offline.split('<script>')[1].split('</script>')[0]);
console.log('Panel · iki sürüm, onay, sıra, eşleşme, kapsam, dışlama, güvenli HTML ve maskeleme geçti.');

// Run the compiled panel with inert DOM nodes. All values below are synthetic.
const stub = {
  addEventListener() {},
  querySelector() {
    return {};
  },
  getElementById() {
    return {};
  },
};
const panel = vm.createContext({ document: stub, window: stub, location: { hash: '#analiz' } });
vm.runInContext(offline.split('<script>')[1].split('</script>')[0], panel);
const cohort = out.data.SAHA.sessions;
const a = panel.summariseGroup([...cohort, ...out.data.PILOT.sessions]);
assert.equal(a.total, 2);
assert.equal(a.n, 1);
assert.equal(a.mean, 100);
assert.equal(a.median, 100);
const mixed = [-30, -10, 0, 40].map((d) => ({ pre: { score: 50 }, post: { score: 50 + d } }));
const m = panel.summariseGroup(mixed);
assert.equal(m.mean, 0);
assert.equal(m.median, -5);
assert.deepEqual([...m.movement], [1, 1, 2]);
assert.equal(panel.summariseGroup([]).mean, null);
assert.equal(panel.summariseGroup(out.data.PILOT.sessions).median, null);
assert.equal(panel.periodKey('2027-01-03', 'week'), '2026-12-28');
assert.equal(panel.periodKey('2027-01-04', 'week'), '2027-01-04');
assert.equal(panel.periodKey('2027-01-04', 'month'), '2027-01');
const matrix = panel.transitionMatrix(cohort, out.items, 'all');
assert.equal(matrix[2][0].n, 10);
assert.equal(panel.transitionMatrix(cohort, out.items, '0')[2][0].n, 2);
assert.equal(panel.transitionMatrix(prior.data.SAHA.sessions, prior.items, 'all').length, 2);
const skills = panel.topicScores(cohort, out.items, out.skills);
assert.ok(skills.every((x) => x.n === 2 && x.post === 2 && x.pre === 0));
const ranks = panel.rankItems(cohort, out.items, 'pre', 'unsure');
assert.equal(ranks.length, 10);
assert.ok(ranks.every((x) => x.rate === 1));
assert.ok(panel.rankItems(cohort, out.items, 'post', 'miss').every((x) => x.rate === 0));
const bins = panel.scoreBins([...cohort, ...out.data.PILOT.sessions], true);
assert.equal(bins[4].post.length, 1);
assert.equal(bins[0].pre.length, 1);
assert.equal(bins.flatMap((b) => b.pre).length, 1);
assert.equal(panel.scoreBins(out.data.PILOT.sessions, false).flatMap((b) => b.pre).length, 1);
console.log(
  'Analiz · gruplar, dönem sınırları, ortanca fark, puan aralıkları, yanıt geçişleri, konu haritası ve soru sıralaması geçti.',
);

// Use the actual native bundle and synthetic records, without loading any private data.
const native = vm.createContext({
  document: stub, window: stub, location: {hash:''}, parent: {postMessage(){}}, setInterval(){},
});
const run = source => vm.runInContext(source,native);
run(html('native').split('<script>')[1].split('</script>')[0]);
const fixture = (progress,pre,post) => ({
  ...row,progress,feedback:null,pre:{...row.pre,score:pre},
  post:post===null?null:{...row.post,score:post},
});
const examples=[
  fixture(4,10,70),fixture(4,70,90),fixture(0,60,50),fixture(0,30,60),
  fixture(1,40,70),fixture(2,30,30),fixture(3,40,20),
  fixture(0,100,null),fixture(4,0,null),fixture(null,50,60),fixture(undefined,40,50)
].map((r,i)=>({...r,id:'TEST'+i}));
const report=native.courseReport(examples);
assert.deepEqual(Array.from(report.groups,g=>g.n),[2,2,3]);
assert.equal(report.pending,2);
assert.equal(report.unknown,2);
assert.equal(report.count,7);
assert.equal(report.groups[0].pre,40);
assert.equal(report.groups[0].post,80);
assert.equal(report.groups[1].mean,10);
assert.equal(report.gap,30);
assert.equal(native.courseReport([examples[0]]).gap,null);
assert.equal(native.courseReport([]).gap,null);
assert.equal(native.courseReport([fixture(4,20,20),fixture(0,0,0)]).gap,0);
assert.equal(native.courseReport([fixture(4,20,10),fixture(0,0,20)]).gap,-30);
native.listData=examples;
native.testBook=out;
run("book=testBook; rows=listData; group='SAHA'; courseFilter='direct'");
assert.deepEqual(Array.from(native.narrowed(),r=>r.id),['TEST2','TEST3']);
assert.match(native.coursePage(),/30 puan daha yüksek/);
assert.match(native.coursePage(),/2 \/ 15 eşleşmiş oturum/);
assert.match(native.courseGoal({n:16}),/İlk hedefe ulaşıldı/);
run("group='TEST'");
assert.doesNotMatch(native.coursePage(),/İlk hedef/);
run("group='SAHA'");
assert.match(native.coursePage(),/Konu bazında/);
run('saveCSV=(fields,data)=>{globalThis.exported={fields,data}};courseExport()');
assert.equal(native.exported.data.length,3);
assert.equal(native.exported.data[0].at(-1),30);
assert(!JSON.stringify(native.exported).includes('TEST0'));
assert.equal(native.courseTotal(examples[0]),null);
Object.assign(examples[2],{courseSeconds:{oltalama:72},completedLessons:[]});
Object.assign(examples[3],{courseSeconds:{},completedLessons:[]});
Object.assign(examples[4],{courseSeconds:{oltalama:16,'baglanti-qr':24},completedLessons:['oltalama']});
assert.equal(native.courseTotal(examples[4]),40);
assert.equal(native.courseTotal({...examples[4],courseSeconds:{}}),null);
assert.equal(native.courseTimes(examples,'oltalama').avg,44);
assert.equal(native.courseTimes(examples,'oltalama').n,2);
assert.equal(native.courseReport(examples).groups[1].time.median,36);
assert.equal(native.courseReport(examples).groups[2].time.avg,40);
assert.match(native.courseTimeDetail(examples[2]),/1 dk 12 sn/);
assert.match(native.coursePage(),/44 sn/);
assert.match(native.sessionTable(examples),/40 sn/);
run('courseExport()');
assert.equal(native.exported.data[0][native.exported.fields.indexOf('Ort. toplam ders sn')],'');
assert.equal(native.exported.data[1][native.exported.fields.indexOf('Ort. toplam ders sn')],36);
assert.equal(native.exported.data[2][native.exported.fields.indexOf('Oltalama ort. sn')],16);
run("book.rooms=[]; rows=listData.map(r=>({...r,timings:{}})); page='courses'; csv()");
assert.equal(native.exported.data[0][native.exported.fields.indexOf('Toplam ders sn')],null);
assert.equal(native.exported.data[3][native.exported.fields.indexOf('Toplam ders sn')],0);
assert.equal(native.exported.data[4][native.exported.fields.indexOf('Bağlantı ve QR sn')],24);
assert.equal(native.exported.data[4].length,native.exported.fields.length);
run('rows=[]');
assert.doesNotMatch(native.coursePage(),/NaN|Infinity|undefined/);
console.log('Ders katılımı · 0, 1–3, 4 ders, eksik test, süreler, fark, liste ve iki CSV çıktısı geçti.');
