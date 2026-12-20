(function () {
  'use strict';

  const bank = window.TOD_DATA;
  const difficulty = window.TOD_LEVEL;
  const screens = {
    home: document.querySelector('#home-screen'),
    profile: document.querySelector('#profile-screen'),
    onboarding: document.querySelector('#onboarding-screen'),
    recommendations: document.querySelector('#recommendations-screen'),
    practice: document.querySelector('#practice-screen'),
    message: document.querySelector('#message-screen'),
    chat: document.querySelector('#chat-screen'),
    review: document.querySelector('#review-screen'),
    reports: document.querySelector('#reports-screen'),
    listen: document.querySelector('#listen-screen'),
    photos: document.querySelector('#photo-screen'),
    media: document.querySelector('#media-screen'),
    path: document.querySelector('#path-screen'),
    lessons: document.querySelector('#lessons-screen'),
    decision: document.querySelector('#decision-screen'),
    gameguide: document.querySelector('#gameguide-screen'),
    videos: document.querySelector('#videos-screen'),
    assessment: document.querySelector('#assessment-screen'),
    game: document.querySelector('#game-screen'),
    result: document.querySelector('#result-screen')
  };
  const screenHeadings = { profile: '#profile-title', home: '#home-title', onboarding: '#onboarding-question', recommendations: '#recommendation-title', practice: '#practice-title', message: '#message-title', chat: '#chat-title', review: '#review-screen-title', reports: '#reports-title', listen: '#listen-title', photos: '#photo-title', media: '#media-title', path: '#path-title', lessons: '#lessons-title', decision: '#decision-title', gameguide: '#gameguide-title', videos: '#videos-title', assessment: '#assessment-title', game: '#question-title', result: '#result-title' };
  const siteShell = document.querySelector('#site-shell');
  const skipLink = document.querySelector('#skip-link');
  const practiceViews = new Map(Array.from(document.querySelectorAll('[data-practice-view]'), (view) => [view.id, view]));
  const practiceLinks = document.querySelectorAll('[data-practice-link]');
  const tacticCards = new Map(Array.from(document.querySelectorAll('.tactic-card'), (card) => [card.id, card]));
  const labels = { sms: 'SMS konuşması', email: 'E-posta', social: 'Sosyal medya mesajı', call: 'Telefon görüşmesi' };
  const questionsPerRound = 5;
  const state = { category: null, mode: 'normal', index: 0, correct: 0, answered: false, missed: [], questions: [], picks: [], finished: false };
  const reviewKey = 'tod-review-v1';
  const allQuestions = Object.values(bank).flatMap((category) => category.questions);
  const questionsById = new Map(allQuestions.map((question) => [question.id, question]));
  let reviewSchedule = {};
  try {
    const saved = JSON.parse(localStorage.getItem(reviewKey) || '{}');
    if (saved && typeof saved === 'object' && !Array.isArray(saved)) {
      for (const [id, item] of Object.entries(saved)) {
        if (questionsById.has(id) && Number.isSafeInteger(item?.due) && item.due >= 0 && Number.isInteger(item?.stage) && item.stage >= 0 && item.stage <= 3) reviewSchedule[id] = item;
      }
    }
  } catch (_) { /* The review tour also works without local storage. */ }
  const reviewIntervals = [1, 3, 7];
  function dueQuestions(now = Date.now()) {
    return Object.entries(reviewSchedule).filter(([, item]) => item.due <= now)
      .sort((a, b) => a[1].due - b[1].due).map(([id]) => questionsById.get(id)).filter(Boolean);
  }
  function updateReviewSummary() {
    const count = dueQuestions().length;
    const label = count ? `${count} konu tekrar için hazır.` : 'Şu anda tekrar bekleyen konu yok. Oyun oynadıkça yanlış yanıtlanan konular burada görünür.';
    document.querySelector('#review-due-count').textContent = label;
    document.querySelector('#review-start').disabled = !count;
  }
  function scheduleReview(question, correct) {
    const current = reviewSchedule[question.id];
    if (!correct) reviewSchedule[question.id] = { due: Date.now(), stage: 0 };
    else if (state.mode === 'review' && current) {
      if (current.stage >= reviewIntervals.length) delete reviewSchedule[question.id];
      else reviewSchedule[question.id] = { due: Date.now() + reviewIntervals[current.stage] * 86400000, stage: current.stage + 1 };
    }
    try { localStorage.setItem(reviewKey, JSON.stringify(reviewSchedule)); } catch (_) {}
    updateReviewSummary();
  }
  window.TOD_REVIEW = { dueQuestions, getSchedule: () => ({ ...reviewSchedule }) };

  // Local preferences contain only display settings and category scores.
  const storageKey = 'tod-progress-v1';
  let progress = {};
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey) || '{}');
    if (saved && typeof saved === 'object' && !Array.isArray(saved)) progress = saved;
  } catch (_) { /* The game also works when browser storage is unavailable. */ }

  function updateProgress() {
    if (window.TOD_DEVICE) {
      const drafts = window.TOD_DEVICE.drafts();
      for (const resume of document.querySelectorAll('[data-round-resume]')) {
        const category = resume.dataset.roundResume;
        const startButton = resume.previousElementSibling;
        const draft = drafts[category];
        resume.hidden = !draft;
        if (!startButton.dataset.original) startButton.dataset.original = startButton.textContent;
        if (draft) {
          resume.textContent = 'Kaldığım yerden devam et · ' + draft.picks.length + ' / 5 yanıt';
          resume.setAttribute('aria-label',bank[category].title+' · '+resume.textContent);
        }
        startButton.textContent = draft ? 'Yeni tur başlat' : startButton.dataset.original;
        startButton.setAttribute('aria-label',startButton.textContent+' · '+bank[category].title);
      }
    }
    document.querySelectorAll('[data-progress]').forEach((node) => {
      const score = progress[node.dataset.progress];
      node.textContent = Number.isInteger(score) && score >= 0 && score <= 100
        ? `✓ Tüm seviyelerde en iyi puan: ${score} / 100`
        : `5 soruluk tur · ${[1,3].includes(difficulty?.get()) ? 6 : bank[node.dataset.progress].questions.length} farklı örnek`;
    });
  }
  if (difficulty) document.addEventListener('tod:level',updateProgress);
  const textToggle = document.querySelector('#text-size');
  function setLargeText(enabled) {
    document.documentElement.classList.toggle('large-text', enabled);
    textToggle.setAttribute('aria-pressed', String(enabled));
    textToggle.setAttribute('aria-label', enabled ? 'Normal metne dön' : 'Büyük metni aç');
  }
  try { setLargeText(localStorage.getItem('tod-large-text') === 'true'); } catch (_) {}
  textToggle.addEventListener('click', () => {
    const enabled = textToggle.getAttribute('aria-pressed') !== 'true';
    setLargeText(enabled);
    try { localStorage.setItem('tod-large-text', String(enabled)); } catch (_) {}
  });
  const clearStatus = document.querySelector('#clear-local-status');
  const clearNoticeKey = 'tod-cleared-notice';
  try {
    if (sessionStorage.getItem(clearNoticeKey)) {
      clearStatus.textContent = 'Bu tarayıcıdaki site kayıtları silindi.';
      sessionStorage.removeItem(clearNoticeKey);
    }
  } catch (_) { /* A status message from the previous page load is optional. */ }

  document.querySelector('#clear-local-data').addEventListener('click', () => {
    if (!window.confirm('Cihaz profiliniz, etkinlik geçmişiniz, oyun puanları, yarım turlar, ders ilerlemesi, oturum kodu, tekrar planı, tercihler ve bu cihazdaki toplu test sonuçları silinecek. Devam etmek istiyor musunuz?')) return;
    try {
      window.TOD_EXAM?.clear();
      window.TOD_DEVICE?.wipe();
      for (const key of [storageKey, reviewKey, 'tod-difficulty-v1', 'tod-large-text', 'tod-learning-path-v1', 'tod-content-preferences-v1', 'tod-assessment-aggregate-v1', 'tod-training-rounds-v1', 'tod-fieldwork-code-v1', 'tod-fieldwork-code-v1-test', 'tod-fieldwork-code-v1-pilot', 'tod-fieldwork-code-v43', 'tod-fieldwork-code-v43-pilot', 'tod-fieldwork-code-v43-test']) {
        localStorage.removeItem(key);
        if (key.startsWith('tod-fieldwork-code-')) sessionStorage.removeItem(key + '-position');
      }
      sessionStorage.removeItem('tod-lesson-session-v47');
      sessionStorage.removeItem('tod-path-view');
      sessionStorage.removeItem('tod-content-session-v1');
      sessionStorage.removeItem('tod-guest-notice');
      sessionStorage.setItem(clearNoticeKey, '1');
    } catch (_) {
      clearStatus.textContent = 'Tarayıcıya erişilemedi. Bu sitenin kayıtlarını tarayıcı ayarlarından silebilirsiniz.';
      return;
    }
    window.history.replaceState(null, '', '#yerel-kayitlar');
    window.location.reload();
  });
  updateProgress();
  updateReviewSummary();

  function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  }

  function showScreen(name, focusTarget = document.querySelector(screenHeadings[name]), scrollToTop = true) {
    Object.entries(screens).forEach(([key, node]) => { node.hidden = key !== name; });
    const playing = name === 'game' || name === 'result';
    siteShell.hidden = playing;
    document.body.classList.toggle('playing', playing);
    if (!playing) document.body.classList.remove('senior-mode');
    skipLink.setAttribute('href', {
      profile: '#profile-screen', onboarding: '#onboarding-screen', recommendations: '#recommendations-screen', practice: '#practice-screen', message: '#message-screen', chat: '#chat-screen', review: '#review-screen', reports: '#reports-screen', listen: '#listen-screen', photos: '#photo-screen', media: '#media-screen', path: '#path-screen', lessons: '#lessons-screen', decision: '#decision-screen', gameguide: '#gameguide-screen', videos: '#videos-screen', assessment: '#assessment-screen',
      game: '#question-title', result: '#result-title'
    }[name] || '#main');
    if (scrollToTop) window.scrollTo(0, 0);
    focusTarget.focus({ preventScroll: true });
  }

  function syncLocation() {
    const id = window.location.hash.slice(1);
    const isVideoLink = id.startsWith('video-');
    if ('scrollRestoration' in window.history) window.history.scrollRestoration = isVideoLink ? 'manual' : 'auto';
    if (window.TOD_ONBOARDING && ['baslangic', 'oneriler'].includes(id)) {
      const screen = id === 'baslangic' ? 'onboarding' : 'recommendations';
      if (screen === 'onboarding') window.TOD_ONBOARDING.begin();
      else window.TOD_ONBOARDING.renderRecommendations();
      showScreen(screen);
      return;
    }
    if (id === 'profilim' && window.TOD_PROFILE) {
      window.TOD_PROFILE.open();
      showScreen('profile');
      return;
    }
    if (id.startsWith('ders-')) {
      const target = window.TOD_LESSON_NAV?.open(id);
      showScreen('lessons', target || undefined);
      return;
    }
    if (isVideoLink) {
      // kanal.js resolves both saved video links and the live channel selection.
      showScreen('videos');
      return;
    }
    const moduleRoutes = { 'mesaj-incele': 'message', 'rehber-asistani': 'chat', 'tekrar-turu': 'review', 'saha-raporu': 'reports', 'ses-atolyesi': 'listen', 'hangisi-yapay-zeka': 'photos', 'medya-laboratuvari': 'media', 'ogrenme-yolu': 'path', 'kisa-dersler': 'lessons', 'karar-simulatoru': 'decision', 'dijital-oyun-secimi': 'gameguide', 'egitim-videolari': 'videos', olcme: 'assessment' };
    if (moduleRoutes[id]) {
      if (id === 'kisa-dersler') window.TOD_LESSON_NAV?.catalog();
      showScreen(moduleRoutes[id]);
      return;
    }
    const tactic = tacticCards.get(id);
    const view = practiceViews.get(tactic ? 'taktik-rehberi' : id);
    if (view) {
      practiceViews.forEach((panel) => { panel.hidden = panel !== view; });
      practiceLinks.forEach((link) => {
        if (link.getAttribute('href') === '#' + view.id) link.setAttribute('aria-current', 'page');
        else link.removeAttribute('aria-current');
      });
      if (tactic) tactic.open = true;
      const target = tactic?.querySelector('summary') ?? document.getElementById(view.getAttribute('aria-labelledby'));
      showScreen('practice', target);
      if (tactic) tactic.scrollIntoView({ block: 'start' });
      return;
    }

    const anchors = new Map([['kategoriler', 'category-title'], ['pratik', 'practice-home-title'], ['nasil-calisir', 'how-title'], ['ozellikler', 'features-title'], ['inceleme-araclari', 'tools-title'], ['yerel-kayitlar', 'home-privacy-title'], ['main', 'main']]);
    const target = document.getElementById(anchors.get(id));
    if (window.TOD_DEVICE) updateProgress();
    showScreen('home', target ?? undefined);
    if (target) target.scrollIntoView({ block: 'start' });
  }

  function renderFrame(question) {
    const frame = document.querySelector('#scenario-frame');
    frame.className = `scenario-frame ${question.kind}`;
    frame.replaceChildren();

    const top = el('div', 'frame-top');
    top.append(el('span', 'frame-kind', labels[question.kind]));
    const decoration = el('span', 'frame-decoration', question.kind === 'call' ? '● ● ●' : '•••');
    decoration.setAttribute('aria-hidden', 'true');
    top.append(decoration);
    frame.append(top);

    if (question.kind === 'email') {
      const head = el('div', 'email-head');
      const from = el('p', '', `Kimden: ${question.from}`);
      const subject = el('p', '', `Konu: ${question.subject}`);
      head.append(from, subject);
      frame.append(head);
      frame.append(el('p', 'frame-message email-message', question.message));
    } else if (question.kind === 'call') {
      const caller = el('div', 'caller');
      const icon = el('span', 'caller-icon', '☎');
      icon.setAttribute('aria-hidden', 'true');
      caller.append(icon);
      caller.append(el('strong', '', question.from));
      caller.append(el('span', 'caller-caption', 'Görüşme metni'));
      frame.append(caller);
      frame.append(el('p', 'frame-message call-message', `“${question.message}”`));
    } else {
      const sender = el('div', 'sender');
      const icon = el('span', 'sender-icon', question.kind === 'sms' ? 'M' : 'S');
      icon.setAttribute('aria-hidden', 'true');
      sender.append(icon);
      sender.append(el('strong', '', question.from));
      frame.append(sender);
      frame.append(el('p', 'frame-message bubble', question.message));
    }
  }

  function score() {
    return Math.round(state.correct * 100 / state.questions.length);
  }

  function shuffle(questions) {
    const result = questions.slice();
    for (let i = result.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      [result[i], result[j]] = [result[j], result[i]];
    }
    return result;
  }

  const previous = {};
  const lessonFor = { mesaj: 'oltalama', adres: 'baglanti-qr', hesap: 'hesap-koruma', para: 'iban-kiralama', medya: 'yapay-ses', kurtarma: 'kanit-saklama' };
  function selectRound(category) {
    const pool = bank[category].questions;
    const recent = previous[category] || [];
    if (state.level === 1 || state.level === 3) {
      // Six distinct skills at each level. Rotate the omitted question on a replay.
      const round = shuffle(pool.filter(q => q.level === state.level))
        .sort((a,b) => Number(recent.includes(a.id)) - Number(recent.includes(b.id)))
        .slice(0, questionsPerRound);
      previous[category] = round.map(q => q.id);
      return shuffle(round);
    }
    const picked = [];
    // Match five distinct skills to a progressive 2 + 2 + 1 round.
    function fill(levels) {
      if (!levels.length) return true;
      const options = shuffle(pool.filter(q => q.level === levels[0] && !picked.some(p => p.skill === q.skill)));
      for (const q of options.filter(q => !recent.includes(q.id))) {
        picked.push(q);
        if (fill(levels.slice(1))) return true;
        picked.pop();
      }
      return false;
    }
    if (!fill([1, 1, 2, 2, 3])) {
      recent.length = 0;
      if (!fill([1, 1, 2, 2, 3])) return shuffle(pool).slice(0, questionsPerRound);
    }
    previous[category] = picked.map(q => q.id);
    return picked;
  }

  function renderQuestion() {
    const questions = state.questions;
    const question = questions[state.index];
    state.answered = false;
    document.querySelector('#game-category').textContent = state.mode === 'review' ? 'Kısa tekrar' : bank[state.category].title + ' · ' + ['','Temel','Orta','İleri'][question.level];
    document.querySelector('#progress-text').textContent = `Soru ${state.index + 1} / ${questions.length}`;
    document.querySelector('#live-score').textContent = String(score());
    document.querySelector('#progress-fill').style.width = `${((state.index + 1) / questions.length) * 100}%`;
    document.querySelector('.progress-track').setAttribute('aria-valuenow', String(state.index + 1));
    document.querySelector('.progress-track').setAttribute('aria-valuemax', String(questions.length));
    document.querySelector('#question-title').textContent = question.topic;
    renderFrame(question);

    const help = document.querySelector('#round-hint');
    help.replaceChildren();
    difficulty?.hint(help,question.clues[0],state.level);
    const choiceList = document.querySelector('#choices');
    choiceList.replaceChildren();
    const layout = state.layouts[state.index] ||= shuffle(question.choiceIds);
    layout.forEach((id) => {
      const choice = question.choices[question.choiceIds.indexOf(id)];
      const button = el('button', 'choice-button', choice);
      button.type = 'button';
      button.dataset.answerId = id;
      button.addEventListener('click', () => answer(id));
      choiceList.append(button);
    });
    document.querySelector('#feedback').hidden = true;
  }

  function answer(id, restoring = false) {
    if (state.answered) return;
    const question = state.questions[state.index];
    const choiceIndex = question.choiceIds.indexOf(id);
    if (choiceIndex < 0) return;
    state.answered = true;
    document.querySelector('#round-hint').replaceChildren();
    const isCorrect = choiceIndex === question.correct;
    if (isCorrect) state.correct += 1;
    else state.missed.push({ lesson: question.lesson || lessonFor[question.skill], topic: question.topic, review: question.review });
    if (!restoring) {
      scheduleReview(state.originals?.[state.index] || question, isCorrect);
      if (state.mode === 'normal') {
        state.picks.push(id);
        saveRound();
      }
    }
    document.querySelector('#live-score').textContent = String(score());

    document.querySelectorAll('.choice-button').forEach((button) => {
      const index = question.choiceIds.indexOf(button.dataset.answerId);
      button.disabled = true;
      if (index === question.correct) {
        button.classList.add('is-correct');
        button.append(el('span', 'choice-label', index === choiceIndex ? '✓ Doğru seçim' : '✓ Doğru seçenek'));
      } else if (index === choiceIndex) {
        button.classList.add('is-incorrect');
        button.append(el('span', 'choice-label', '✕ Seçimin'));
      }
    });

    const feedback = document.querySelector('#feedback');
    feedback.className = `feedback ${isCorrect ? 'success' : 'retry'}`;
    document.querySelector('#feedback-icon').textContent = isCorrect ? '✓' : '✕';
    document.querySelector('#feedback-title').textContent = isCorrect ? 'Doğru cevap' : 'Yanlış cevap; birlikte bakalım';
    document.querySelector('#feedback-explanation').textContent = isCorrect ? question.explanation : question.feedback[choiceIndex] + ' ' + question.explanation;
    const clues = document.querySelector('#clue-list');
    clues.replaceChildren(...question.clues.map((clue) => el('li', '', clue)));
    document.querySelector('#tip-text').textContent = question.tip;
    document.querySelector('#next-button').textContent = state.index === state.questions.length - 1 ? 'Sonucu Gör' : 'Sonraki Soru';
    feedback.hidden = false;
    feedback.focus();
  }

  function showResults() {
    if (state.finished) return;
    state.finished = true;
    const skills = {};
    if (state.mode === 'normal') state.questions.forEach((q,i)=>{
      const tally = skills[q.skill] ||= [0,0];
      if(q.choiceIds[q.correct] === state.picks[i]) tally[0]++;
      tally[1]++;
    });
    window.TOD_DEVICE?.record(state.mode === 'review' ? 'review' : 'round', state.category || 'review', state.level, state.correct, state.questions.length, skills);
    if (state.mode === 'normal') window.TOD_DEVICE?.saveRound(state.category, null);
    if (state.mode !== 'review') {
      const previous = progress[state.category];
      progress[state.category] = Math.max(Number.isInteger(previous) && previous >= 0 && previous <= 100 ? previous : 0, score());
      try { localStorage.setItem(storageKey, JSON.stringify(progress)); } catch (_) {}
      updateProgress();
    }
    document.querySelector('#result-category').textContent = state.mode === 'review' ? 'Kısa tekrar turu' : `${bank[state.category].title} kategorisi`;
    document.querySelector('#final-score').textContent = `${score()} / 100`;
    const correctCount = `${state.correct} / ${state.questions.length} doğru cevap`;
    document.querySelector('#correct-count').textContent = correctCount;
    document.querySelector('#round-summary-score').textContent = `${correctCount} · Bu turdaki puanınız ${score()} / 100`;
    const review = document.querySelector('#review-content');
    review.replaceChildren();
    if (state.missed.length === 0) {
      review.append(el('p', '', 'Bu turdaki tüm senaryolarda güvenli adımı seçtiniz. Diğer kategorilerdeki örnekleri de deneyebilirsiniz.'));
    } else {
      review.append(el('p', '', 'Bu konulardaki güvenli adımları yeniden gözden geçirin.'));
      const list = el('ul', 'review-list');
      state.missed.forEach((item) => {
        const row = el('li', '');
        row.append(el('strong', '', item.topic));
        row.append(el('span', '', item.review));
        const link = el('a', '', 'İlgili derste deneyin →');
        link.href = '#ders-' + item.lesson;
        row.append(link);
        list.append(row);
      });
      review.append(list);
    }
    document.querySelector('#replay-button').hidden = state.mode === 'review' && dueQuestions().length === 0;
    document.querySelector('#return-button').textContent = state.mode === 'review' ? 'Tekrar bölümüne dön' : 'Kategori Seçimine Dön';
    difficulty?.rate(document.querySelector('#round-rating'),state.category || 'review',state.level,'tur');
    showScreen('result');
  }

  function saveRound() {
    window.TOD_DEVICE?.saveRound(state.category, {
      level: state.level, ids: state.questions.map(q => q.id), picks: [...state.picks],
      layout: state.layouts[state.index], next: !state.answered
    });
  }
  function start(category, draft = null) {
    if (!bank || !bank[category] || bank[category].questions.length === 0) return;
    state.mode = 'normal';
    state.finished = false;
    state.picks = draft ? [...draft.picks] : [];
    state.category = category;
    window.TOD_ACTIVITY?.start('round',category);
    state.originals = null; state.layouts = [];
    state.level = draft?.level || difficulty?.get() || 2;
    state.questions = draft ? draft.ids.map(id => questionsById.get(id)) : selectRound(category);
    state.index = 0;
    state.correct = 0;
    state.answered = false;
    state.missed = [];
    document.body.classList.toggle('senior-mode', category === 'seniors');
    document.querySelector('#leave-game').textContent = 'Kategori Seçimine Dön';
    // A resumed answer renders its feedback without rescheduling the review.
    const feedbackOpen = draft && state.picks.length && (!draft.next || state.picks.length === state.questions.length);
    const prior = state.picks.length - (feedbackOpen ? 1 : 0);
    for (let i=0; i<prior; i++) {
      const q=state.questions[i];
      if (q.choiceIds[q.correct]===state.picks[i]) state.correct++;
      else state.missed.push({lesson:q.lesson || lessonFor[q.skill],topic:q.topic,review:q.review});
    }
    state.index=prior;
    const choices = state.questions[prior].choiceIds;
    if (Array.isArray(draft?.layout) && draft.layout.length === choices.length &&
        choices.every(id => draft.layout.includes(id))) state.layouts[prior]=draft.layout;
    renderQuestion();
    if(feedbackOpen) answer(state.picks[prior],true);
    saveRound();
    showScreen('game');
  }

  window.TOD_RESUME_ROUND = category => {
    const draft = window.TOD_DEVICE?.drafts()[category];
    if (draft) start(category,draft);
    else window.location.hash='kategoriler';
  };

  function startReview() {
    state.finished = false;
    const due = dueQuestions().slice(0, questionsPerRound);
    if (!due.length) { document.querySelector('#review-status').textContent = 'Şu anda tekrar için hazır soru yok.'; return; }
    state.level = difficulty?.get() || 2;
    state.mode = 'review'; state.category = null; state.originals = due; state.layouts = [];
    const used = new Set(due.map(q => q.id));
    state.questions = due.map(original => {
      const group = Object.values(bank).find(g => g.questions.includes(original));
      const matches = group.questions.filter(q => q.skill === original.skill && !used.has(q.id));
      const replacement = state.level === 2 ? shuffle(matches)[0] || original
        : matches.find(q => q.level === state.level) || original;
      used.add(replacement.id);
      return replacement;
    });
    state.index = 0; state.correct = 0; state.answered = false; state.missed = [];
    document.body.classList.add('senior-mode');
    document.querySelector('#leave-game').textContent = 'Tekrar bölümüne dön';
    renderQuestion(); showScreen('game');
  }

  function returnHome() {
    const destination = state.mode === 'review' ? 'tekrar-turu' : 'kategoriler';
    state.category = null;
    state.answered = false;
    if (window.location.hash === `#${destination}`) syncLocation();
    else window.location.hash = destination;
  }

  document.querySelectorAll('[data-category]').forEach((button) => {
    button.addEventListener('click', () => {
      const category = button.dataset.category;
      if (window.TOD_DEVICE?.drafts()[category]?.picks.length &&
          !window.confirm('Yeni tur başlatırsanız bu gruptaki yarım turunuz silinecek. Devam etmek istiyor musunuz?')) return;
      start(category);
    });
  });
  if (window.TOD_DEVICE) document.querySelectorAll('[data-round-resume]').forEach(button=>{
    button.addEventListener('click',()=>window.TOD_RESUME_ROUND(button.dataset.roundResume));
  });
  document.querySelector('#next-button').addEventListener('click', () => {
    if (!state.answered) return;
    if (state.index === state.questions.length - 1) return showResults();
    state.index += 1;
    renderQuestion();
    if (state.mode === 'normal') saveRound();
    showScreen('game');
  });
  document.querySelector('#leave-game').addEventListener('click', returnHome);
  document.querySelector('#return-button').addEventListener('click', returnHome);
  document.querySelector('#replay-button').addEventListener('click', () => state.mode === 'review' ? startReview() : start(state.category));
  document.querySelector('#review-start').addEventListener('click', startReview);
  skipLink.addEventListener('click', (event) => {
    event.preventDefault();
    document.querySelector(skipLink.getAttribute('href')).focus();
  });
  document.querySelector('#view-profile')?.addEventListener('click', () => {
    if (window.location.hash === '#profilim') syncLocation();
    else window.location.hash = 'profilim';
  });
  window.addEventListener('hashchange', syncLocation);
  if (window.location.hash || window.TOD_ONBOARDING) syncLocation();
})();
