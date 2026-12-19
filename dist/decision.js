(function () {
  'use strict';
  const scenarios = window.TOD_DECISIONS;
  const levels = window.TOD_LEVEL;
  const byId = (id) => document.getElementById(id);
  const picker = byId('decision-picker');
  if (!picker || !Array.isArray(scenarios)) return;

  const state = { scenario: null, stage: 0, answered: false, choices: [], verified: false, visited: new Set() };
  const buttons = scenarios.map((scenario) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'outline-button';
    button.textContent = `${scenario.title} · ${scenario.audience}`;
    button.addEventListener('click', () => start(scenario));
    picker.append(button);
    return button;
  });

  function start(scenario) {
    state.scenario = scenario;
    state.level = levels?.get() || 2;
    state.layouts = scenario.stages.map(stage => {
      const ids = stage.options.map(option => option.id);
      for (let i = ids.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [ids[i], ids[j]] = [ids[j], ids[i]];
      }
      return ids;
    });
    state.stage = 0;
    state.answered = false;
    state.choices = [];
    state.verified = false;
    state.visited.add(scenario.id);
    byId('decision-screen').classList.toggle('decision-senior', scenario.audience === 'İleri yaş');
    buttons.forEach((button, index) => button.setAttribute('aria-pressed', String(scenarios[index] === scenario)));
    byId('decision-channel').textContent = scenario.channel;
    byId('decision-from').textContent = scenario.sender;
    byId('decision-message').textContent = scenario.message;
    byId('decision-example').textContent = scenario.example;
    byId('decision-activity').hidden = false;
    byId('decision-summary').hidden = true;
    renderStage();
    byId('decision-scene-title').focus();
  }

  function renderStage() {
    const stage = state.scenario.stages[state.stage];
    state.answered = false;
    byId('decision-step').textContent = (levels ? levels.label(state.level) + ' · ' : '') + `Adım ${state.stage + 1} / ${state.scenario.stages.length}`;
    byId('decision-scene-title').textContent = stage.prompt;
    byId('decision-context').textContent = state.stage === 2
      ? (state.verified ? stage.verifiedContext : stage.unverifiedContext)
      : stage.context;
    const help = byId('decision-hint');
    help.replaceChildren();
    levels?.hint(help,[
      'İlk tepkinizde acele etmenizi isteyen bir koşul var mı?',
      'Gönderenin sunduğu kanaldan bağımsız bir yol arayın.',
      'Hangi bilgi gerçekten doğrulandı? Kararınızı buna dayandırın.'
    ][state.stage],state.level);
    const list = byId('decision-choices');
    list.replaceChildren();
    state.layouts[state.stage].forEach(id => {
      const option = stage.options.find(o => o.id === id);
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'decision-choice';
      button.dataset.answerId = id;
      button.textContent = option.text;
      button.addEventListener('click', () => choose(id));
      list.append(button);
    });
    byId('decision-feedback').hidden = true;
    byId('decision-next').textContent = state.stage === state.scenario.stages.length - 1 ? 'Sonucu gör' : 'Sonraki adım';
  }

  function choose(id) {
    if (state.answered) return;
    const options = state.scenario.stages[state.stage].options;
    const option = options.find(o => o.id === id);
    if (!option) return;
    state.answered = true;
    byId('decision-hint').replaceChildren();
    state.choices[state.stage] = { correct: Boolean(option.correct), text: option.text };
    if (state.stage === 1) state.verified = Boolean(option.correct);
    [...byId('decision-choices').children].forEach((button, i) => {
      button.disabled = true;
      if (button.dataset.answerId === id) button.classList.add(option.correct ? 'is-correct' : 'is-incorrect');
      if (options.find(o => o.id === button.dataset.answerId).correct) button.setAttribute('data-correct', 'true');
    });
    byId('decision-feedback-title').textContent = option.correct ? '✓ Güvenli seçim' : '○ Birlikte tekrar bakalım';
    byId('decision-feedback-text').textContent = option.feedback;
    byId('decision-feedback').hidden = false;
    byId('decision-feedback').focus();
  }

  function nextRecommendation() {
    const current = state.scenario;
    const missed = state.choices.some((choice) => !choice.correct);
    return (missed && scenarios.find((item) => item.tag === current.tag && !state.visited.has(item.id)))
      || scenarios.find((item) => !state.visited.has(item.id))
      || scenarios[(scenarios.indexOf(current) + 1) % scenarios.length];
  }

  function showSummary() {
    const scenario = state.scenario;
    const correct = state.choices.filter((answer) => answer.correct).length;
    const lastSafe = state.choices.at(-1).correct;
    window.TOD_DEVICE?.record('decision', scenario.id, state.level, correct, scenario.stages.length);
    byId('decision-activity').hidden = true;
    byId('decision-summary').hidden = false;
    byId('decision-summary-title').textContent = `${scenario.title}: ${correct} / ${scenario.stages.length} güvenli adım`;
    byId('decision-summary-text').textContent = `${lastSafe ? 'Son kararın güvenliydi. ' : 'Son kararın risk taşıyabilirdi. '}${scenario.takeaway}`;
    const list = document.createElement('ol');
    state.choices.forEach((choice, index) => {
      const item = document.createElement('li');
      const right = scenario.stages[index].options.find((option) => option.correct);
      item.textContent = `${scenario.stages[index].prompt} ${choice.correct ? 'Doğru adım:' : 'Önerilen adım:'} ${right.text}`;
      list.append(item);
    });
    byId('decision-recap').replaceChildren(list);
    levels?.rate(byId('decision-rating'),'decision-'+scenario.id,state.level,'prova');
    byId('decision-next-scenario').textContent = `Sıradaki öneri: ${nextRecommendation().title}`;
    byId('decision-summary').focus();
  }

  if (levels) document.addEventListener('tod:level',()=>{
    if (state.scenario && !state.answered && state.stage === 0) {
      state.level = levels.get();
      renderStage();
    }
  });
  byId('decision-next').addEventListener('click', () => {
    if (!state.answered) return;
    if (state.stage === state.scenario.stages.length - 1) return showSummary();
    state.stage += 1;
    renderStage();
    byId('decision-scene-title').focus();
  });
  byId('decision-retry').addEventListener('click', () => start(state.scenario));
  byId('decision-next-scenario').addEventListener('click', () => start(nextRecommendation()));

  function openFromPath(id) {
    // Never discard another exercise in progress when following a study link.
    if (state.scenario && !byId('decision-activity').hidden) {
      if (state.scenario.id === id) byId('decision-scene-title').focus();
      return;
    }
    const scenario = scenarios.find(item => item.id === id);
    if (scenario) start(scenario);
  }
  window.TOD_DECISION_ENGINE = { nextRecommendation, openFromPath };
})();
