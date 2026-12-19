import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';

// Exercise real event handlers without requiring a browser or dependencies.
class Node {
  constructor(tag = 'div') {
    this.isConnected = true; this.tagName = tag; this.children = []; this.dataset = {}; this.attrs = {};
    this.handlers = {}; this.style = {}; this.hidden = false; this.disabled = false;
    this.className = ''; this.textContent = '';
    this.classList = {
      add: (value) => { this.className += ` ${value}`; },
      remove: (value) => { this.className = this.className.split(' ').filter((item) => item !== value).join(' '); },
      toggle: (value, enabled) => {
        const classes = new Set(this.className.split(' ').filter(Boolean));
        if (enabled) classes.add(value); else classes.delete(value);
        this.className = [...classes].join(' ');
      }
    };
  }
  append(...children) { this.children.push(...children); }
  prepend(...children) { this.children.unshift(...children); }
  replaceChildren(...children) { this.children = children; }
  setAttribute(key, value) { this.attrs[key] = value; }
  getAttribute(key) { return this.attrs[key]; }
  removeAttribute(key) { delete this.attrs[key]; }
  addEventListener(event, handler) { this.handlers[event] = handler; }
  querySelector(tag) { return this.children.find((node) => node.tagName === tag); }
  focus() { this.focused = true; }
  scrollIntoView() { this.scrolled = true; }
  click() { this.handlers.click?.(); }
  getContext() { return { drawImage() {}, getImageData() { return { data: new Uint8ClampedArray(16) }; } }; }
}
const html = fs.readFileSync(new URL('../dist/index.html', import.meta.url), 'utf8');
const scriptFiles = Array.from(html.matchAll(/<script src="([\w-]+\.js)(?:\?[^"]+)?" defer><\/script>/g), ([, file]) => file)
  .filter((file) => ['data.js', 'extra-scenarios.js', 'app.js', 'lab-scenarios.js', 'practice.js', 'url-inspector.js'].includes(file));
function launch(stored = {}, blocked = false, initialHash = '') {
  const ids = new Map();
  const views = [];
  const tactics = [];
  for (const [, tag, id, attributes] of html.matchAll(/<([\w-]+)\b[^>]*?\bid="([^"]+)"([^>]*)>/g)) {
    assert.ok(!ids.has(id), `Duplicate id: ${id}`);
    const node = new Node(tag);
    node.id = id;
    node.hidden = /\bhidden\b/.test(attributes);
    for (const [, key, value] of attributes.matchAll(/([\w-]+)="([^"]*)"/g)) node.setAttribute(key, value);
    if (/\bdata-practice-view\b/.test(attributes)) views.push(node);
    if (id.startsWith('taktik-') && tag === 'details') {
      node.append(new Node('summary'));
      tactics.push(node);
    }
    if (id === 'lab-outcome') node.append(new Node('details'));
    ids.set(id, node);
  }
  const practiceLinks = Array.from(html.matchAll(/<a href="(#[^"]+)" data-practice-link>/g), ([, href]) => {
    const node = new Node('a');
    node.setAttribute('href', href);
    assert.ok(ids.has(href.slice(1)));
    return node;
  });
  const starters = ['youth', 'parents', 'seniors'].map((category) => {
    const node = new Node('button'); node.dataset.category = category; return node;
  });
  const progress = starters.map((starter) => {
    const node = new Node('p'); node.dataset.progress = starter.dataset.category; return node;
  });
  const track = new Node();
  const inspectorHostLabel = new Node('p');
  const document = {
    body: new Node('body'), documentElement: new Node('html'),
    createElement: (tag) => new Node(tag),
    createElementNS: (_,tag) => new Node(tag),
    getElementById: (id) => ids.get(id) ?? null,
    querySelector: (selector) => {
      const node = selector === '.progress-track' ? track : selector === '.inspector-host-label' ? inspectorHostLabel : ids.get(selector.slice(1));
      assert.ok(node, `Missing DOM target: ${selector}`); return node;
    },
    querySelectorAll: (selector) => {
      if (selector === '[data-lesson-filter]') return [];
      if (selector === '[data-category]') return starters;
      if (selector === '[data-progress]') return progress;
      if (selector === '[data-practice-view]') return views;
      if (selector === '[data-practice-link]') return practiceLinks;
      if (selector === '.tactic-card') return tactics;
      if (selector === '.choice-button') return ids.get('choices').children;
      throw Error(`Unexpected selector: ${selector}`);
    }
  };
  let hash = initialHash;
  const windowEvents = {};
  const session = new Map();
  const window = {
    scrollTo() {},
    confirm: () => true,
    history: { replaceState: (_, __, value) => { hash = value; } },
    addEventListener: (event, handler) => { windowEvents[event] = handler; },
    location: {
      reload() { window.reloaded = true; },
      get hash() { return hash; },
      set hash(value) {
        hash = value && !value.startsWith('#') ? '#' + value : value;
        windowEvents.hashchange?.();
      }
    }
  };
  class TestURL extends URL {
    static createObjectURL() { return 'blob:local-qr-test'; }
    static revokeObjectURL() {}
  }
  class TestImage {
    naturalWidth = 2;
    naturalHeight = 2;
    async decode() {}
  }
  const context = {document, window, URL: TestURL, Image: TestImage, sessionStorage: {
    getItem: (key) => session.get(key) ?? null,
    setItem: (key, value) => session.set(key, value),
    removeItem: (key) => session.delete(key)
  }, localStorage: {
    getItem: (key) => { if (blocked) throw Error('Disabled'); return stored[key] ?? null; },
    setItem: (key, value) => { if (blocked) throw Error('Disabled'); stored[key] = value; },
    removeItem: (key) => { if (blocked) throw Error('Disabled'); delete stored[key]; }
  }};
  vm.createContext(context);
  for (const path of scriptFiles) vm.runInContext(fs.readFileSync(new URL(`../dist/${path}`, import.meta.url), 'utf8'), context);
  return {context, ids, starters, progress, bank: window.TOD_DATA, stored, session, document, window, views, practiceLinks};
}
function finish(game, category, correct = true) {
  game.starters.find((node) => node.dataset.category === category).click();
  const questions = game.bank[category].questions;
  const roundLength = 5;
  const seen = new Set();
  for (let index = 0; index < roundLength; index += 1) {
    const question = questions.find((item) => item.topic === game.ids.get('question-title').textContent);
    assert.ok(question);
    assert.ok(!seen.has(question.id), 'Each question appears once per round');
    seen.add(question.id);
    assert.equal(game.ids.get('progress-text').textContent, `Soru ${index + 1} / ${roundLength}`);
    const buttons = game.ids.get('choices').children;
    const selected = correct ? question.correct : (question.correct + 1) % 3;
    buttons.find(b => b.dataset.answerId === question.choiceIds[selected]).click();
    assert.ok(game.ids.get('feedback-explanation').textContent.includes(question.feedback[selected]));
    const score = game.ids.get('live-score').textContent;
    assert.equal(score, String(correct ? (index + 1) * 20 : 0));
    buttons.find(b => b.textContent === question.choices[question.correct]).click(); // Guard against duplicate answers.
    assert.equal(game.ids.get('live-score').textContent, score);
    assert.ok(buttons.every((node) => node.disabled));
    assert.equal(game.ids.get('feedback').hidden, false);
    game.ids.get('next-button').click();
  }
  assert.equal(game.ids.get('result-screen').hidden, false);
  assert.equal(game.ids.get('final-score').textContent, `${correct ? 100 : 0} / 100`);
}
const game = launch();
for (const category of ['youth', 'parents', 'seniors']) finish(game, category);
assert.ok(game.progress.every((node) => node.textContent.includes('100 / 100')));
finish(game, 'youth', false);
assert.equal(JSON.parse(game.stored['tod-progress-v1']).youth, 100);
assert.equal(game.ids.get('review-content').children[1].children.length, 5);
game.ids.get('replay-button').click();
assert.equal(game.ids.get('live-score').textContent, '0');
game.ids.get('leave-game').click();
assert.equal(game.ids.get('home-screen').hidden, false);
assert.equal(game.window.TOD_REVIEW.dueQuestions().length, 5);
game.window.location.hash = '#tekrar-turu';
assert.equal(game.ids.get('review-screen').hidden, false);
game.ids.get('review-start').click();
for (let index = 0; index < 5; index += 1) {
  const current = game.window.TOD_REVIEW.dueQuestions().find((item) => item.topic === game.ids.get('question-title').textContent) || game.bank.youth.questions.find((item) => item.topic === game.ids.get('question-title').textContent);
  assert.ok(current, 'Review question is from the existing bank');
  game.ids.get('choices').children.find(b => b.dataset.answerId === current.choiceIds[current.correct]).click();
  game.ids.get('next-button').click();
}
assert.equal(game.ids.get('result-screen').hidden, false);
assert.equal(game.ids.get('result-category').textContent, 'Kısa tekrar turu');
assert.equal(game.window.TOD_REVIEW.dueQuestions().length, 0);
assert.equal(game.ids.get('replay-button').hidden, true);
game.ids.get('text-size').click();
assert.equal(game.document.documentElement.className, 'large-text');
assert.equal(launch(game.stored).ids.get('text-size').getAttribute('aria-pressed'), 'true');
game.stored['tod-learning-path-v1'] = '["pre"]';
game.stored['tod-assessment-aggregate-v1'] = '{"count":1}';
game.stored['tod-content-preferences-v1'] = '{"version":1}';
game.stored.unrelated = 'keep';
game.session.set('tod-content-session-v1', '{}');
game.window.confirm = () => false;
game.ids.get('clear-local-data').click();
assert.equal(game.stored['tod-large-text'], 'true');
game.window.confirm = () => true;
game.ids.get('clear-local-data').click();
assert.deepEqual(game.stored, { unrelated: 'keep' });
assert.equal(game.session.has('tod-content-session-v1'), false);
assert.equal(game.session.get('tod-cleared-notice'), '1');
assert.equal(game.window.location.hash, '#yerel-kayitlar');
assert.equal(game.window.reloaded, true);
const restarted = launch(game.stored, false, game.window.location.hash);
assert.equal(restarted.ids.get('text-size').getAttribute('aria-pressed'), 'false');
assert.ok(restarted.progress.every((node) => node.textContent.includes('5 soruluk tur')));
finish(launch({}, true), 'seniors');
finish(launch({'tod-progress-v1': '{invalid'}), 'parents');
finish(launch({'tod-progress-v1': 'null'}), 'youth');
console.log('Game flows passed: 3 categories, scoring, duplicate answers, review, replay, local progress, text size, unavailable and invalid storage.');

// Every pair must compare decisions against one story, even when no checks were used.
{
  const lab = launch({}, true, '#laboratuvar');
  const get = id => lab.ids.get('lab-' + id);
  const cases = lab.window.TOD_LAB_SCENARIOS;
  assert.equal(cases.length, 6);
  const art = fs.readFileSync(new URL('../dist/media/lesson-art.svg', import.meta.url), 'utf8');
  for (const [i, scene] of cases.entries()) {
    assert.equal(scene.variants.length, 2);
    assert.equal(scene.checks.filter(c => c.verifies).length, 1);
    assert.ok(art.includes('id="' + scene.art + '"'));
    assert.equal(get('sender').textContent, scene.sender);
    const check = () => get('checks').children[scene.checks.findIndex(c => c.verifies)].click();
    const seen = new Set();
    for (let run = 0; run < 2; run++) {
      for (const verified of [true, false]) {
        for (const decision of ['accept','hold']) {
          if (!get('outcome').hidden) get('rewind').click();
          assert.equal(get('evidence').children.length, 0);
          assert.equal(get('message').textContent, scene.message);
          if (verified) check();
          get(decision).click();
          const other = decision === 'accept' ? 'hold' : 'accept';
          const key = get('finding').textContent;
          const variant = scene.variants.find(v => v.evidence === key);
          assert.ok(variant);
          seen.add(key);
          assert.equal(seen.size, run + 1);
          assert.equal(get('count').textContent, (i+1) + ' / 6');
          assert.equal(get('chosen').textContent, scene[decision + 'Label']);
          assert.equal(get('alternative').textContent, scene[other + 'Label']);
          assert.equal(get('alt-title').textContent, variant[other].title);
          for (const [id, type] of [['outcome-text',decision],['alt-text',other]]) {
            const copy = variant[type];
            assert.equal(get(id).textContent, (verified && copy.afterCheck) || copy.text);
          }
          get(other).click();
          assert.equal(get('chosen').textContent, scene[decision + 'Label']);
        }
      }
      if (!run) get('variant').click();
    }
    get('next').click();
  }
  assert.equal(get('count').textContent, '0 / 6');
  assert.equal(get('outcome').hidden, true);
  assert.equal(get('sender').textContent, cases[0].sender);
  get('scenarios').children[4].click();
  get('hold').click();
  get('next').click();
  assert.equal(get('sender').textContent, cases[5].sender);
  get('accept').click();
  get('next').click();
  assert.equal(get('sender').textContent, cases[0].sender);
  assert.equal(get('count').textContent, '2 / 6');
  console.log('6 lab scenarios passed with both stories, both actions, with and without verification, replay and restart.');
}

const practice = launch({}, false, '#laboratuvar');
const { ids, views, practiceLinks, window: practiceWindow } = practice;
assert.equal(ids.get('home-screen').hidden, true);
assert.equal(ids.get('practice-screen').hidden, false);
assert.deepEqual(views.filter((view) => !view.hidden).map((view) => view.id), ['laboratuvar']);
assert.equal(practiceLinks[0].getAttribute('aria-current'), 'page');
assert.equal(ids.get('skip-link').getAttribute('href'), '#practice-screen');

const labChecks = ids.get('lab-checks');
const evidenceText = () => ids.get('lab-evidence').children[0].children[1].textContent;
labChecks.children.at(-1).click();
const initialCall = evidenceText();
ids.get('lab-hold').click();
assert.equal(ids.get('lab-outcome').hidden, false);
practiceWindow.location.hash = '#taktik-tanidik';
assert.deepEqual(views.filter((view) => !view.hidden).map((view) => view.id), ['taktik-rehberi']);
assert.equal(ids.get('taktik-tanidik').open, true);
assert.equal(practiceLinks[0].getAttribute('aria-current'), undefined);
assert.equal(practiceLinks[1].getAttribute('aria-current'), 'page');

practiceWindow.location.hash = '#laboratuvar';
assert.equal(ids.get('lab-outcome').hidden, false, 'Return from the guide preserves the scene');
ids.get('lab-rewind').click();
labChecks.children.at(-1).click();
assert.equal(evidenceText(), initialCall);
ids.get('lab-accept').click();
ids.get('lab-variant').click();
labChecks.children.at(-1).click();
assert.notEqual(evidenceText(), initialCall);

const labButtons = ids.get('lab-scenarios').children;
assert.deepEqual(labButtons.map((button) => button.textContent), ['Deniz’den mesaj', 'Kargo bildirimi', 'Hesaba giriş uyarısı', 'Kampüs kaydı', 'Servis ödemesi', 'Klinikten arama']);
for (const [index, sender, check, theme] of [
  [1, 'Ada Teslimat', 'Kargo uygulamasını aç', 'baglanti'],
  [2, 'Ada Hesap', 'Uygulamada oturumları aç', 'kod']
]) {
  labButtons[index].click();
  assert.deepEqual(labButtons.map((button) => button.getAttribute('aria-pressed')), labButtons.map((_, i) => String(i === index)));
  assert.equal(ids.get('lab-sender').textContent, sender);
  assert.equal(ids.get('lab-evidence').children.length, 0);
  assert.equal(ids.get('lab-outcome').hidden, true);
  assert.equal(labChecks.children.at(-1).textContent, check);
  const opening = ids.get('lab-message').textContent;
  labChecks.children.at(-1).click();
  labChecks.children.at(-1).click();
  assert.equal(ids.get('lab-evidence').children.length, 1);
  const firstEvidence = evidenceText();
  ids.get('lab-accept').click();
  const firstOutcome = ids.get('lab-outcome-title').textContent;
  assert.equal(ids.get('lab-outcome').hidden, false);
  assert.ok(labChecks.children.every((button) => button.disabled));
  const links = ids.get('lab-tactics').children.map((item) => item.children[0].getAttribute('href'));
  assert.ok(links.includes('#taktik-' + theme));
  assert.ok(links.every((link) => ids.has(link.slice(1))));

  ids.get('lab-variant').click();
  assert.equal(ids.get('lab-message').textContent, opening);
  assert.equal(ids.get('lab-evidence').children.length, 0);
  assert.ok(labChecks.children.every((button) => !button.disabled));
  labChecks.children.at(-1).click();
  assert.notEqual(evidenceText(), firstEvidence);
  ids.get('lab-accept').click();
  assert.notEqual(ids.get('lab-outcome-title').textContent, firstOutcome);
}

practiceWindow.location.hash = '#zarar-kontrolu';
assert.deepEqual(views.filter((view) => !view.hidden).map((view) => view.id), ['zarar-kontrolu']);
for (const [incident, steps] of [['link', 3], ['code', 4]]) {
  ids.get('recovery-' + incident).click();
  const actions = ids.get('recovery-actions').children;
  assert.equal(actions.length, steps);
  actions[0].click();
  actions[0].click();
  assert.equal(ids.get('recovery-log').children.length, 1);
  actions.slice(1).forEach((action) => action.click());
  assert.equal(ids.get('recovery-complete').hidden, false);
  ids.get('recovery-reset').click();
  assert.equal(ids.get('recovery-complete').hidden, true);
}

practiceWindow.location.hash = '#kategoriler';
assert.equal(ids.get('practice-screen').hidden, true);
assert.equal(ids.get('home-screen').hidden, false);
assert.equal(ids.get('category-title').focused, true);
assert.equal(launch({}, false, '#taktik-kod').ids.get('taktik-kod').open, true);
practiceWindow.location.hash = '#baglanti-incele';
assert.deepEqual(views.filter((view) => !view.hidden).map((view) => view.id), ['baglanti-incele']);
const inspect = practiceWindow.TOD_URL_INSPECTOR.analyzeAddress;
const disguised = inspect('https://banka.example.com@ornek.example.com/hesap?token=secret');
assert.equal(disguised.host, 'ornek.example.com');
assert.ok(disguised.findings.some((item) => item.includes('@ işareti')));
assert.ok(!JSON.stringify(disguised).includes('secret'));
assert.ok(inspect('https://example.com').summary.includes('güvenli olduğunu belirlemez'));
assert.ok(inspect('http://example.com').findings.some((item) => item.includes('şifreli değil')));
assert.equal(inspect('example.com:8080/deneme').host, 'example.com:8080');
assert.ok(inspect('javascript:alert(1)').error);
assert.ok(inspect('https://xn--ornek-4ya.example.com').findings.some((item) => item.includes('xn--')));
ids.get('inspector-qr').files = [{ type: 'image/png', size: 1024 }];
practiceWindow.jsQR = () => ({ data: 'https://yerel.example.com' });
await ids.get('inspector-qr').handlers.change();
assert.equal(ids.get('inspector-host').textContent, 'yerel.example.com');
practiceWindow.BarcodeDetector = class { async detect() { return [{ rawValue: 'https://ornek.example.com' }]; } };
await ids.get('inspector-qr').handlers.change();
assert.equal(ids.get('inspector-host').textContent, 'ornek.example.com');
assert.ok(ids.get('inspector-qr-status').textContent.includes('bağlantı açılmadı'));
console.log('Practice flows passed: section links, tactic links, scenarios, recovery exercises, and explainable address inspection.');

// Inject state only in this VM. The production code has no answer override or debugger hook.
const permutations = [[0,1,2],[0,2,1],[1,0,2],[1,2,0],[2,0,1],[2,1,0]];
const training = launch();
const sandbox = training.context;
const { window: trainingWindow, ids: ui } = training;
const trainingSource = name => fs.readFileSync(new URL('../dist/'+name+'.js',import.meta.url),'utf8');
function instrument(name,expose) {
  vm.runInContext(trainingSource(name).replace(/\}\)\(\);\s*$/, 'window.testHooks = {'+expose+'};})();'),sandbox);
  return trainingWindow.testHooks;
}
const quiz = instrument('app','state, renderQuestion, selectRound');
let runs=0;
for(const [group, data] of Object.entries(training.bank)) {
  let recently=[];
  for (let i=0;i<30;i++) {
    const round = quiz.selectRound(group);
    assert.equal(new Set(round.map(q=>q.skill)).size,5);
    assert.equal(round.map(q=>q.level).join(''),'11223');
    assert.ok(round.every(q=>!recently.includes(q.id)));
    recently=round.map(q=>q.id);
  }
  for (const level of [1,3]) {
    quiz.state.level = level;
    let last = [];
    for(let i=0;i<10;i++) {
      const round = quiz.selectRound(group);
      assert.equal(round.length,5);
      assert.equal(new Set(round.map(q=>q.skill)).size,5);
      assert.ok(round.every(q=>q.level===level));
      assert.ok(round.some(q=>!last.includes(q.id)));
      last=round.map(q=>q.id);
    }
  }
  quiz.state.level = 2;
  assert.equal(quiz.selectRound(group).map(q=>q.level).join(''),'11223');
  for (const q of data.questions) for(const sequence of permutations) {
    const order = sequence.map(i=>q.choiceIds[i]);
    for (const i of sequence) {
      Object.assign(quiz.state,{mode:'normal',category:group,index:0,questions:[q],layouts:[order],correct:0,missed:[]});
      quiz.renderQuestion();
      const buttons=ui.get('choices').children;
      assert.equal(buttons.map(b=>b.dataset.answerId).join(),order.join());
      const chosen=buttons[sequence.indexOf(i)];
      assert.equal(chosen.textContent,q.choices[i]);
      chosen.click();
      buttons[sequence.indexOf(q.correct)].click();
      assert.equal(quiz.state.correct,Number(i===q.correct));
      assert.ok(ui.get('feedback-explanation').textContent.includes(q.feedback[i]));
      assert.ok(buttons[sequence.indexOf(q.correct)].className.includes('is-correct'));
    }
    runs++;
  }
}
vm.runInContext(trainingSource('decision-data'),sandbox);
const stories=instrument('decision','state,start,renderStage');
for (const d of trainingWindow.TOD_DECISIONS) for(const order of permutations) {
  stories.start(d);
  for(const [step,stage] of d.stages.entries()){
    stories.state.stage=step;
    const options = order.map(j=>stage.options[j]);
    stories.state.layouts[step]=options.map(o=>o.id);
    for(const [i,option] of options.entries()){
      stories.renderStage();
      const buttons=ui.get('decision-choices').children;
      assert.equal(buttons[i].textContent,option.text);
      buttons[i].click();
      buttons[(i+1)%3].click();
      assert.equal(ui.get('decision-feedback-text').textContent,option.feedback);
      assert.equal(stories.state.choices[step].correct,Boolean(option.correct));
      assert.equal(buttons.find(b=>b.attrs['data-correct']==='true').textContent,options.find(x=>x.correct).text);
      if(step===1) assert.equal(stories.state.verified,Boolean(option.correct));
    }
    runs++;
  }
}
assert.equal(runs,540);
console.log('540 choice permutations, all three answers, explanations, routes and duplicate clicks passed.');
vm.runInContext(trainingSource('lessons-data'),sandbox);
vm.runInContext(trainingSource('lessons'),sandbox);
const nav=trainingWindow.TOD_LESSON_NAV;
const totalLessons=trainingWindow.TOD_LESSONS.length;
nav.catalog();
assert.equal(ui.get('personal-count').textContent,'0 / '+totalLessons+' ders tamamlandı');
for(const [buttonId, panelId] of [['browse-labs','lesson-labs'],['browse-course','lesson-course'],['browse-lessons','personal-lessons']]){
  ui.get(buttonId).click();
  assert.equal(ui.get(buttonId).attrs['aria-pressed'],'true');
  for(const name of ['personal-lessons','lesson-labs','lesson-course']) assert.equal(ui.get(name).hidden,name!==panelId);
}
assert.equal(ui.get('course-outline').children.length,4);
ui.get('level-switch').click();
assert.equal(ui.get('level-switch').attrs['aria-expanded'], String(!ui.get('lesson-level').hidden));
ui.get('level-switch').click();
const [lessonA,lessonB]=trainingWindow.TOD_LESSONS;
for (const lesson of [lessonA,lessonB,lessonA]){
  nav.open('ders-'+lesson.id);
  nav.catalog();
  assert.equal(ui.get('lesson-resume').hidden,false);
  assert.equal(ui.get('lesson-resume').href,'#ders-'+lesson.id);
}
const findClass=(node,cls)=>node.className.split(' ').includes(cls)?node:node.children.map(child=>findClass(child,cls)).find(Boolean);
for (const l of trainingWindow.TOD_LESSONS) {
  const heading=nav.open('ders-'+l.id);
  assert.equal(heading.textContent,l.title);
  const stage=ui.get('lesson-work').children.at(-1);
  const clickChoice = id=>findClass(stage,'study-options').children.find(btn=>btn.dataset.answerId===id).click();
  const q = id=>[...Object.values(training.bank).flatMap(g=>g.questions),...trainingWindow.TOD_EXAMPLES].find(q=>q.id===id);
  const first=q(l.task.first),transfer=q(l.task.transfer),retry=q(l.task.retry);
  assert.equal(new Set([first.id,transfer.id,retry.id]).size,3);
  assert.equal(l.guide.clues.length,3);
  const message=findClass(stage,'clue-message');
  const detail=findClass(stage,'clue-explanation');
  const quotes=message.children.filter(node=>node.className==='clue-quote');
  assert.equal(quotes.length,3);
  for(const i of [1,2,0]){
    quotes[i].click();
    assert.equal(detail.children[2].textContent,l.guide.clues[i].note);
    assert.equal(quotes.filter(q=>q.attrs['aria-pressed']==='true').length,1);
    assert.equal(quotes[i].attrs['aria-pressed'],'true');
  }
  findClass(stage,'study-next').click();
  clickChoice(first.choiceIds[(first.correct+1)%3]);
  findClass(stage,'study-next').click();
  clickChoice(transfer.choiceIds[transfer.correct]);
  clickChoice('basis');
  assert.equal(stage.children[1].textContent,'Karar ve gerekçe doğru');
  stage.children.find(b=>b.textContent.startsWith('Başka bir')).click();
  clickChoice(retry.choiceIds[retry.correct]);
  assert.ok(stage.children.some(b=>b.textContent==='Açıklamadan sonraki deneme'));
  nav.catalog();
}
assert.equal(ui.get('lesson-resume').hidden,true);
assert.equal(ui.get('personal-count').textContent,totalLessons+' / '+totalLessons+' ders tamamlandı');
const sharedLessons = ['oltalama','baglanti-qr','hesap-koruma','iban-kiralama'];
assert.equal(nav.coreProgress().started, false, 'Individual lessons do not advance fieldwork');
for (const [index,id] of sharedLessons.entries()) {
  assert.deepEqual([...nav.coreProgress().remaining], sharedLessons.slice(index));
  nav.open('ders-ortak-' + id);
  const stage=ui.get('lesson-work').children.at(-1);
  assert.ok(!findClass(stage,'clue-message'),'Common lessons record a first decision before clues');
  findClass(stage,'study-options').children[0].click();
  findClass(stage,'study-next').click();
  assert.ok(findClass(stage,'clue-message'));
  findClass(stage,'study-next').click();
  findClass(stage,'study-options').children[0].click();
  assert.equal(nav.coreProgress().finished, index, 'A decision alone does not complete the lesson');
  findClass(stage,'study-options').children.find(b=>b.dataset.answerId==='other').click();
  assert.equal(nav.coreProgress().finished, index + 1);
  const lesson=trainingWindow.TOD_LESSONS.find(l=>l.id===id);
  assert.ok(findClass(stage,'answer-context').children.some(c=>c.textContent===lesson.task.corrections[0]));
  const next=sharedLessons[index+1];
  assert.equal(findClass(stage,'study-next').href,next?'#ders-ortak-'+next:'#olcme');
}
nav.catalog();
assert.equal(ui.get('lesson-course').hidden,false);
assert.equal(ui.get('course-start').href,'#olcme');
nav.resetCore();
assert.deepEqual([...nav.coreProgress().remaining], sharedLessons);
assert.equal(nav.coreProgress().started, false);
assert.equal(ui.get('course-start').href,'#ders-ortak-oltalama');
console.log('18 lessons passed, covering transfer, reasoning, assisted practice and four shared lessons.');

for(const button of labButtons){
  button.click();
  ids.get('lab-rewind').click();
  ids.get('lab-accept').click();
  const recovery=ids.get('lab-recovery');
  assert.equal(recovery.hidden,false);
  recovery.children[1].click();
  const answer=recovery.children[3].textContent;
  assert.ok(answer.length>10);
  recovery.children[2].click();
  assert.equal(recovery.children[3].textContent,answer);
  assert.ok(trainingWindow.TOD_LESSONS.some(l=>'#ders-'+l.id===recovery.children[4].href));
  ids.get('lab-rewind').click();
  ids.get('lab-hold').click();
  assert.equal(recovery.hidden,true);
}
console.log('All six incident recovery exercises passed.');

// Rating a round must never change difficulty without an explicit second action.
function loadLevels(storage) {
  const events = new Node();
  events.createElement = tag=>new Node(tag);
  events.querySelectorAll = ()=>[];
  events.dispatchEvent = event=>events.handlers[event.type]?.(event);
  const window = {};
  vm.runInNewContext(trainingSource('zorluk'), {
    document:events, window, localStorage:storage,
    CustomEvent:class { constructor(type){this.type=type;} }
  });
  return window.TOD_LEVEL;
}
const localPrefs = new Map();
const prefs = {getItem:key=>localPrefs.get(key),setItem:(key,value)=>localPrefs.set(key,value)};
const levels = loadLevels(prefs);
assert.equal(levels.get(),2);
const survey = levels.feedback('youth',2,'tur');
const [, ,options, response] = survey.children;
options.children[2].click();
assert.equal(levels.get(),2);
assert.equal(response.children[1].hidden,false);
response.children[1].onclick();
assert.equal(loadLevels(prefs).get(),1);
assert.equal(levels.feedback('youth',2).children[2].children[2].attrs['aria-pressed'],'true');
assert.equal(levels.feedback('parents',2).children[2].children[2].attrs['aria-pressed'],'false');
options.children[1].click();
assert.equal(response.children[1].hidden,true);
const fixed = levels.feedback('pre',0,'test');
fixed.children[2].children[0].click();
assert.equal(fixed.children[3].children[1].hidden,true);
levels.resetFieldwork();
assert.equal(loadLevels(prefs).feedback('pre',0).children[2].children[0].attrs['aria-pressed'],'false');
assert.deepEqual([...localPrefs.keys()],['tod-difficulty-v1']);
const unavailable = loadLevels({getItem(){throw Error();},setItem(){throw Error();}});
const transient = unavailable.feedback('youth');
transient.children[2].children[0].click();
assert.ok(transient.children[3].children[0].textContent.includes('açıkken'));
console.log('Difficulty preferences, opt-in changes, local ratings, fieldwork reset and blocked storage passed.');
