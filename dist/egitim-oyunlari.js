(function () {
  'use strict';
  const key = 'tod-training-rounds-v1';
  const audiences = { youth: 'Gençler', parents: 'Ebeveynler', seniors: '60 yaş ve üzeri' };
  const modes = {
    inbox: { title: 'Gelen Kutusu Simülatörü', limit: 8, basic: 4, intro: 'Sekiz kurgusal mesajı değerlendirin.' },
    link: { title: 'Bağlantı Dedektifi', limit: 6, basic: 3, intro: 'Örnek adresleri açmadan inceleyin.' },
    audio: { title: 'Ses mi, Sahte mi?', limit: 3, basic: 1, intro: 'Üç kurgusal arama dökümüne nasıl yanıt vereceğinizi seçin.' },
    news: { title: 'Haber Dedektifi', limit: 4, basic: 2, intro: 'İddiayı tarih, bağlam ve eldeki kaynaklarla karşılaştırın.' },
    profile: { title: 'Profil Analisti', limit: 3, basic: 1, intro: 'Anlamlı işaretleri seçin ve nedenini öğrenin.' },
    order: { title: 'Doğru Adımı Sırala', limit: 3, basic: 1, intro: 'Güvenli adımları sıraya koyun.' },
    fast: { title: 'Hızlı Karar Koridoru', limit: 10, basic: 5, intro: 'On kısa durumda karar verin. Sayaç isteğe bağlıdır.' }
  };
  const decisions = {
    general: { ordinary: 'Olağan bildirim', suspicious: 'Şüpheli, işlemi durdururum', verify: 'Doğrulamam gerekiyor' },
    audio: { end: 'Aramayı kapatıp bağımsız bir kanaldan doğrularım', stay: 'Aramada kalıp istenen bilgiyi veririm', ask: 'Arayanın yönlendirdiği numarayı kullanırım' },
    news: { supported: 'Eldeki kaynak destekliyor', contradicted: 'Eldeki kaynakla çelişiyor', unknown: 'Henüz doğrulanmadı' }
  };
  function shuffle(values, random = Math.random) {
    const items = [...values];
    for (let i = items.length - 1; i > 0; i--) {
      const swap = Math.floor(random() * (i + 1));
      [items[swap], items[i]] = [items[i], items[swap]];
    }
    return items;
  }
  // Prioritize unseen cases. Keep a balanced complement available for the next round.
  function selectRound(mode, cases, audience, seen = [], random = Math.random, levelChoice = 2) {
    const { limit, basic } = modes[mode];
    const pool = shuffle(cases, random).sort((a,b) =>
      Number(seen.includes(a.id)) - Number(seen.includes(b.id)) ||
      Number(Boolean(b.required)) - Number(Boolean(a.required)));
    if (mode === 'audio') {
      const groups = [audience, ...Object.keys(audiences).filter(key => key !== audience)];
      const round = groups.map(group => pool.find(item => item.audience === group));
      // Split the three live calls between rounds, including a post-call decision in each.
      if (round.every(item => item.correct === 'end') || round.every(item => item.correct !== 'end')) {
        const alt = pool.find(item => item.audience === audience && item !== round[0]);
        if (alt && !seen.includes(alt.id)) round[0] = alt;
      }
      return round;
    }
    if (levelChoice === 1 || levelChoice === 3) {
      const preferred = levelChoice === 1 ? 'basic' : 'advanced';
      const ranked = pool.filter(item => item.level === preferred)
        .concat(pool.filter(item => item.level !== preferred));
      // Some games have fewer basic cases than the round length.
      // Keep at least one new item on replay, without changing the number of questions.
      const picked = ranked.slice(0, limit);
      if (picked.every(q=>seen.includes(q.id))) {
        const fresh = ranked.find(q=>!seen.includes(q.id));
        if (fresh) picked[limit-1] = fresh;
      }
      return shuffle(picked,random);
    }
    const round = [];
    for (const [level, count] of [['basic', basic], ['advanced', limit - basic]]) {
      const available = pool.filter(item => item.level === level);
      const fresh = available.filter(item => !seen.includes(item.id));
      const subset = fresh.length >= count ? fresh : available;
      const quotas = mode === 'fast' ? { pause: level === 'basic' ? 2 : 3, proceed: level === 'basic' ? 3 : 2 }
        : mode === 'inbox' ? (level === 'basic' ? {ordinary: 1, suspicious: 2} : {verify: 2})
        : mode === 'news' ? (level === 'basic' ? {unknown: 1, [subset.find(q=>q.correct!=='unknown')?.correct]:1} : {contradicted: 1, supported: 1}) : {};
      const chosen = [];
      for (const [answer, min] of Object.entries(quotas)) {
        chosen.push(...subset.filter(item => item.correct === answer).slice(0, min));
      }
      chosen.push(...available.filter(item => !chosen.includes(item)).slice(0, count - chosen.length));
      round.push(...shuffle(chosen, random));
    }
    return round;
  }
  function options(mode, item) {
    if (item.choices) return item.choices;
    if (mode === 'fast') return item.choices || { pause: 'İşlemi durdurup kendi bulduğum kanaldan doğrularım', proceed: 'İsteği geldiği kanaldan hemen yerine getiririm' };
    return decisions[mode] || decisions.general;
  }
  function scoreAnswer(mode, item, answer) {
    if (mode === 'profile') {
      const expected = item.signals.filter((signal) => signal.risk).map((signal) => signal.id);
      return Array.isArray(answer) && answer.length === expected.length && expected.every((id) => answer.includes(id));
    }
    if (mode === 'order') return Array.isArray(answer) && answer.length === item.steps.length && [item.steps.map(step => step.id), ...(item.alsoAccept || [])].some(order => order.every((id,i) => id === answer[i]));
    return answer === item.correct;
  }
  function validSnapshot(mode, cases, entry) {
    if (!entry || (entry.level !== undefined && ![1,2,3].includes(entry.level)) || !Object.hasOwn(audiences, entry.audience) || !Array.isArray(entry.ids) ||
        entry.ids.length !== modes[mode].limit || entry.ids.length !== new Set(entry.ids).size ||
        !Array.isArray(entry.answers) || !Array.isArray(entry.layouts) || entry.layouts.length !== entry.ids.length ||
        !Number.isInteger(entry.index) || entry.index < 0 || entry.index >= entry.ids.length ||
        entry.answers.length < entry.index || entry.answers.length > entry.index + 1 ||
        ![0, 5, 10, 15].includes(entry.seconds) || (entry.seconds && mode !== 'fast')) return false;
    const lookup = new Map(cases.map((item) => [item.id, item]));
    return entry.ids.every((id, i) => {
      const item = lookup.get(id);
      if (!item) return false;
      const sequence = entry.layouts[i];
      const layoutIds = mode === 'order' ? item.steps.map((step) => step.id) : Object.keys(options(mode, item));
      if (!Array.isArray(sequence) || sequence.length !== layoutIds.length || new Set(sequence).size !== sequence.length ||
          !sequence.every((value) => layoutIds.includes(value))) return false;
      if (i >= entry.answers.length) return true;
      const answer = entry.answers[i];
      const allowed = mode === 'profile' ? item.signals.map((s) => s.id) : mode === 'order' ? item.steps.map((s) => s.id) : null;
      return allowed
        ? Array.isArray(answer) && answer.length === new Set(answer).size &&
          (mode !== 'order' || answer.length === allowed.length) && answer.every((value) => allowed.includes(value))
        : Object.hasOwn(options(mode, item), answer);
    });
  }
  window.TOD_TRAINING_GAMES = { modes, selectRound, scoreAnswer, validSnapshot, options };
  const root = document.getElementById('training-games');
  const levels = window.TOD_LEVEL;
  if (!root) return;
  const board = document.getElementById('training-board');
  const status = document.getElementById('training-status');
  const library = document.getElementById('training-library');
  const audienceInput = document.getElementById('training-audience');
  const stored = read();
  let current = null;
  let interval = null;
  let openRequest = 0;

  function read() {
    try {
      const value = JSON.parse(localStorage.getItem(key));
      if (value?.version === 1 && value.rounds && value.history) return value;
    } catch (_) { /* The game also works when storage is unavailable. */ }
    return { version: 1, rounds: {}, history: {} };
  }
  function save() {
    if (current?.entry && stored.rounds[current.mode]===current.entry) current.entry.updated=Date.now();
    try { localStorage.setItem(key, JSON.stringify(stored)); }
    catch (_) { status.textContent = 'Tarayıcı kayda izin vermiyor. Tur bu sayfa açıkken devam eder.'; }
  }
  function node(tag, text, className) {
    const item = document.createElement(tag);
    if (text) item.textContent = text;
    if (className) item.className = className;
    return item;
  }
  function button(text, action, style = 'outline-button') {
    const item = node('button', text, style);
    item.type = 'button';
    item.addEventListener('click', action);
    return item;
  }
  function heading(tag, text) {
    const item = node(tag, text);
    item.tabIndex = -1;
    return item;
  }
  function actions(...items) {
    const row = node('div', null, 'training-actions');
    row.append(...items);
    return row;
  }
  function stopTimer() {
    clearInterval(interval);
    interval = null;
  }
  function show(title, ...content) {
    stopTimer();
    const label = heading('h2', title);
    board.hidden = false;
    library.hidden = true;
    board.replaceChildren(label, ...content);
    label.focus();
  }
  function leave() {
    openRequest++;
    stopTimer();
    current = null;
    board.hidden = true;
    library.hidden = false;
    root.querySelector('.training-game-grid button')?.focus();
  }
  function start(seconds = 0) {
    const { mode, cases, audience } = current;
    window.TOD_ACTIVITY?.start('training',mode);
    const pool = stored.history[mode];
    const seen = Array.isArray(pool) ? pool : [];
    const level = levels.get();
    const items = selectRound(mode, cases, audience, seen, Math.random, level);
    const entry = {
      audience, ids: items.map((item) => item.id), layouts: items.map((item) =>
        mode === 'order' ? shuffle(item.steps.map((part) => part.id)) : shuffle(Object.keys(options(mode, item)))),
      answers: [], index: 0, seconds, level
    };
    stored.rounds[mode] = entry;
    stored.history[mode] = [...entry.ids];
    current.entry = entry;
    save();
    renderQuestion();
  }
  function setup() {
    const { mode, cases } = current;
    const def = modes[mode];
    const intro = node('p', def.intro);
    const buttons = actions();
    const saved = stored.rounds[mode];
    if (saved && !validSnapshot(mode, cases, saved)) {
      intro.textContent += ' Önceki tur bu sürümle uyumlu değil. Yeni tur başlatabilirsiniz.';
    }
    if (validSnapshot(mode, cases, saved)) {
      intro.textContent += ' Yarım kalan turunuz ' + levels.label(saved.level || 2) + ' seviyesinde devam eder.';
      buttons.append(button('Tura devam et', () => { window.TOD_ACTIVITY?.start('training',mode);current.entry = saved; current.audience = saved.audience; renderQuestion(); }, 'start-button'));
    }
    if (mode === 'fast') {
      const label = node('label', 'Soru başına süre ');
      const timer = document.createElement('select');
      [0, 5, 10, 15].forEach((value) => {
        const option = node('option', value ? value + ' saniye' : 'Süresiz');
        option.value = String(value);
        timer.append(option);
      });
      label.append(timer);
      buttons.append(button('Yeni tur başlat', () => start(Number(timer.value))));
      show(def.title, intro, levels.picker('games'), label, buttons, button('Oyunlara dön', leave));
      return;
    }
    buttons.append(button('Yeni tur başlat', () => start(), validSnapshot(mode, cases, saved) ? 'outline-button' : 'start-button'));
    show(def.title, intro, levels.picker(mode === 'audio' ? 'decision' : 'games'), buttons, button('Oyunlara dön', leave));
  }
  async function open(mode) {
    if (!Object.hasOwn(modes, mode)) return;
    const number = ++openRequest;
    status.textContent = '';
    show(modes[mode].title, node('p', 'Senaryolar yükleniyor…'));
    try {
      const response = await fetch('oyun-' + mode + '.json?v=46');
      if (!response.ok) throw new Error('Oyun verisi eksik');
      const cases = await response.json();
      if (mode === 'link') await window.TOD_URL_INSPECTOR.loadSuffixRules();
      if (number !== openRequest) return;
      current = { mode, cases, audience: audienceInput.value, entry: null };
      setup();
    } catch (_) {
      if (number === openRequest) show(modes[mode].title, node('p', 'Senaryolar yüklenemedi.'), actions(
        button('Yeniden dene', () => open(mode)), button('Oyunlara dön', leave)));
    }
  }
  function activeItem() {
    const { cases, entry } = current;
    const item = cases.find(({ id }) => id === entry.ids[entry.index]);
    return { ...item, ...item.variants?.[entry.audience] };
  }
  function answer(value) {
    const { entry } = current;
    if (entry.answers.length !== entry.index) return;
    entry.answers.push(value);
    save();
    renderQuestion();
  }
  function showTimer(parent, seconds) {
    if (!seconds) return;
    const clock = node('p', 'Kalan süre ' + seconds + ' saniye', 'training-timer');
    clock.setAttribute('aria-live', 'off');
    const message = node('p');
    message.setAttribute('role', 'status');
    parent.append(clock, message);
    let count = seconds;
    interval = setInterval(() => {
      if (document.hidden) return;
      count--;
      clock.textContent = count > 0 ? 'Kalan süre ' + count + ' saniye' : 'Süre doldu. Karar verebilirsiniz.';
      if (count <= 0) {
        message.textContent = 'Süre doldu. Hâlâ yanıt verebilirsiniz.';
        stopTimer();
      }
    }, 1000);
  }
  function renderQuestion() {
    const { mode, entry } = current;
    const item = activeItem();
    const complete = entry.answers.length > entry.index;
    const scenario = node('article', null, 'training-case');
    scenario.append(node('p', item.channel, 'training-eyebrow'), node(item.url ? 'code' : 'p', item.body, 'training-copy'));
    if (mode === 'audio' && item.media) {
      const player = node('audio');
      player.controls = true;
      player.preload = 'none';
      player.src = item.media;
      player.setAttribute('aria-label', 'Kurgusal ses kaydı');
      scenario.prepend(player);
    }
    const level = entry.level || 2;
    if (!complete) {
      let clue = item.clue;
      if (mode === 'profile') clue = 'Bağımsız doğrulama gerektiren ' + item.signals.filter(s=>s.risk).length + ' işaret arayın.';
      if (mode === 'order') clue = 'İlk adımı bulun · ' + item.steps[0].text;
      if (mode === 'link' && item.url) clue = 'Adreste asıl alan adını bulun. Soldaki tanıdık sözcükler tek başına yeterli mi?';
      levels.hint(scenario,clue,level);
    }
    const counter = node('p', levels.label(level) + ' · Örnek ' + (entry.index + 1) + ' / ' + entry.ids.length + ' · ' + audiences[entry.audience], 'training-count');
    board.dataset.audience = entry.audience;
    const decision = complete ? feedback(mode, item, entry.answers.at(-1)) : controls(mode, item, entry.layouts[entry.index]);
    const queue = [];
    if (mode === 'inbox') {
      const inbox = node('ol', null, 'training-inbox');
      inbox.setAttribute('aria-label', 'Gelen kutusundaki mesajlar');
      const lookup = new Map(current.cases.map((record) => [record.id, record]));
      for (const [i, id] of entry.ids.entries()) {
        const record = lookup.get(id);
        const line = node('li', (i + 1) + ' · ' + (record.variants?.[entry.audience]?.title || record.title));
        if (i === entry.index) line.setAttribute('aria-current', 'step');
        inbox.append(line);
      }
      queue.push(inbox);
    }
    show(item.title, counter, ...queue, scenario, decision, button('Oyunlara dön', leave));
    if (complete) decision.querySelector('h3').focus();
    else showTimer(scenario, entry.seconds);
  }
  function controls(mode, item, layout) {
    const group = node('div', null, 'training-choices');
    if (mode === 'profile') {
      const field = node('fieldset');
      field.append(node('legend', 'Hangi işaretler bağımsız doğrulama gerektiriyor?'));
      for (const signal of item.signals) {
        const check = document.createElement('input');
        check.type = 'checkbox';
        check.value = signal.id;
        const label = node('label', null, 'training-signal');
        label.append(check, document.createTextNode(signal.label));
        field.append(label);
      }
      group.append(field, button('Seçimi değerlendir', () => answer([...field.querySelectorAll(':checked')].map((el) => el.value)), 'start-button'));
    } else if (mode === 'order') {
      const parts = new Map(item.steps.map((step) => [step.id, step.text]));
      const list = node('ol', null, 'training-order');
      const sequence = [...layout];
      function draw(moveId) {
        list.replaceChildren();
        for (let index = 0; index < sequence.length; index++) {
          const id = sequence[index];
          const row = node('li');
          row.append(node('p', parts.get(id)));
          const moves = [-1, 1].map((delta) => {
            const direction = delta < 0 ? 'Yukarı taşı' : 'Aşağı taşı';
            const target = index + delta;
            const control = button(direction, () => {
              [sequence[index], sequence[target]] = [sequence[target], sequence[index]];
              current.entry.layouts[current.entry.index] = [...sequence];
              save();
              draw(id);
            });
            control.disabled = target < 0 || target >= sequence.length;
            control.setAttribute('aria-label', (index + 1) + '. adımı ' + direction.toLocaleLowerCase('tr'));
            return control;
          });
          row.append(actions(...moves));
          list.append(row);
          if (id === moveId) moves.find((control) => !control.disabled)?.focus();
        }
      }
      draw();
      group.append(list, button('Sırayı değerlendir', () => answer(sequence), 'start-button'));
    } else {
      group.append(node('h3', 'Bu durumda ne yaparsınız?'));
      const choices = options(mode, item);
      for (const id of layout) group.append(button(choices[id], () => answer(id)));
    }
    return group;
  }
  function feedback(mode, item, response) {
    const isCorrect = scoreAnswer(mode, item, response);
    const result = node('section', null, 'training-feedback');
    result.append(heading('h3', isCorrect ? '✓ Doğru karar' : '↺ Bu kararı yeniden düşünün'), node('p', item.clue),
      node('p', 'Güvenli adım · ' + item.step, 'training-step'));
    if (mode === 'profile' || mode === 'order') {
      const list = node(mode === 'order' ? 'ol' : 'ul', null, 'training-review-list');
      const notes = mode === 'order' ? (isCorrect ? response.map(id => item.steps.find(s => s.id === id).text) : item.steps.map(part => part.text)) :
        item.signals.map((signal) => (signal.risk ? 'Doğrulama gerektirir · ' : 'Tek başına kanıt sayılmaz · ') + signal.label);
      list.append(...notes.map((note) => node('li', note)));
      result.append(list);
    }
    if (mode === 'link' && item.url && window.TOD_URL_INSPECTOR) {
      const parts = window.TOD_URL_INSPECTOR.exampleParts(item.url);
      const list = node('dl', null, 'training-url-parts');
      for (const [label, value] of parts) list.append(node('dt', label), node('dd', value || '—'));
      result.append(list);
      for (const finding of window.TOD_URL_INSPECTOR.analyzeAddress(item.url).findings.slice(0, 3)) result.append(node('p', finding));
    }
    if (mode === 'audio' && item.video) {
      const link = node('a', 'İlgili eğitim videosunu aç');
      link.href = item.video;
      result.append(link);
    }
    const lesson = root.querySelector(`[data-training-lesson="${mode}"]`);
    if (lesson) {
      const link = node('a', mode === 'link' ? 'Altı adımı derste tekrar edin' : 'İlgili dersi aç');
      link.href = lesson.getAttribute('href') + (mode === 'link' ? '#alti-adim' : '');
      result.append(link);
    }
    result.append(button(current.entry.index + 1 === current.entry.ids.length ? 'Sonucu göster' : 'Sonraki örnek', () => {
      if (current.entry.index + 1 === current.entry.ids.length) finish();
      else { current.entry.index++; save(); renderQuestion(); }
    }, 'start-button'));
    return result;
  }
  function finish() {
    const { mode, entry, cases } = current;
    const cards = entry.ids.map((id) => cases.find((item) => item.id === id));
    const missed = cards.filter((item, i) => !scoreAnswer(mode, item, entry.answers[i]));
    window.TOD_DEVICE?.record('training', mode, entry.level || 2, entry.ids.length-missed.length, entry.ids.length);
    delete stored.rounds[mode];
    save();
    const total = entry.ids.length;
    const review = node('ul', null, 'training-review-list');
    review.append(...missed.map((item) => node('li', (item.variants?.[entry.audience]?.title || item.title) + ' · ' + item.step)));
    const share = node('a', 'WhatsApp’ta paylaş', 'outline-button');
    share.href = 'https://wa.me/?text=' + encodeURIComponent('Şüpheli bir mesajda ilk ne yapardınız? Tıklamadan Önce Düşün: https://sibertoplum.omeratici.com/egitim-oyunlari.html');
    share.target = '_blank';
    share.rel = 'noopener noreferrer';
    show('Tur tamamlandı', node('p', (total - missed.length) + ' / ' + total + ' doğru karar', 'training-score'),
      node('p', 'Bu puan yalnızca bu turdaki kararlarınızı gösterir.'),
      node('h3', missed.length ? 'Tekrar edebileceğiniz adımlar' : 'Tüm örnekleri doğru değerlendirdiniz'),
      review, levels.feedback('game-' + mode,entry.level || 2,'oyun'), actions(button('Tekrar oyna', setup, 'start-button'), button('Başka bir oyun veya kitle seç', leave), share));
  }
  root.querySelectorAll('[data-training-game]').forEach((control) => control.addEventListener('click', () => open(control.dataset.trainingGame)));
  const initial = location.hash.slice(1);
  if (Object.hasOwn(modes, initial)) open(initial);
})();
