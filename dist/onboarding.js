(function () {
  'use strict';
  const { questions, normalize, recommend } = window.TOD_ONBOARDING_DATA;
  const key = 'tod-content-preferences-v1';
  const sessionKey = 'tod-content-session-v1';
  const form = document.getElementById('onboarding-form');
  const choices = document.getElementById('onboarding-choices');
  const questionHeading = document.getElementById('onboarding-question');
  const hint = document.getElementById('onboarding-hint');
  const progress = document.getElementById('onboarding-progress');
  const progressBar = document.getElementById('onboarding-bar');
  const back = document.getElementById('onboarding-back');
  const next = document.getElementById('onboarding-next');
  const skip = document.getElementById('onboarding-skip');
  const cards = document.getElementById('recommended-content');
  const reason = document.getElementById('recommendation-reason');
  const remember = document.getElementById('remember-preferences');
  const status = document.getElementById('preference-status');
  const homeLink = document.getElementById('home-personalize');
  const homeSteps = document.getElementById('home-steps');
  const hints = {
    age: 'Size yakın örnekler seçmemize yardımcı olur. Bu soruyu geçebilirsiniz.',
    uses: 'Birden fazla seçenek işaretleyebilirsiniz.',
    topic: 'Size bir ders, bir video ve bir uygulama önerelim.',
    format: 'Seçtiğiniz içerik ilk sırada yer alacak.'
  };
  const optionIcons = {
    messages: 'M3 4h18v14H8l-5 4ZM7 9h10M7 13h6',
    social: 'M9 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0Zm12-7a3 3 0 1 1-6 0 3 3 0 0 1 6 0Zm0 14a3 3 0 1 1-6 0 3 3 0 0 1 6 0ZM9 10l6-4M9 14l6 4',
    games: 'M8 6h8q4 0 5 6l1 5q0 4-4 1l-3-3H9l-3 3q-4 3-4-1l1-5q1-6 5-6ZM6 11h4m-2-2v4m7-2h.1m2-2h.1',
    shopping: 'M4 7h16l1 14H3ZM8 9V6a4 4 0 1 1 8 0v3',
    banking: 'M2 9h20L12 3ZM6 12v6m6-6v6m6-6v6M3 21h18',
    work: 'M3 7h18v13H3ZM9 7V4h6v3m-12 5q9 3 18 0m-9 1v3',
    suspicious: 'M15 5H2v14h20v-7M3 6l8 7 5-4m4-6v3m0 3h.1',
    account: 'M5 10h14v11H5ZM8 10V7a4 4 0 1 1 8 0v3m-4 4v3',
    payment: 'M2 5h20v14H2ZM2 10h20M6 15h4',
    family: 'M3 11l9-8 9 8m-16-1v11h14V10m-7 7c-7-4-2-8 0-5 2-3 7 1 0 5Z',
    synthetic: 'M2 10v4m4-9v14m4-16v18m4-14v10m4-12v14m4-9v4',
    general: 'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0Zm-6-4-3 6-5 2 3-6Z',
    lesson: 'M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14',
    video: 'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0ZM10 8l6 4-6 4Z',
    practice: 'M12 2 4 5v6q0 7 8 11 8-4 8-11V5ZM8 12l3 3 5-6'
  };
  let preferences = normalize();
  let draft;
  let complete = false;
  let step = 0;
  try {
    const session = JSON.parse(sessionStorage.getItem(sessionKey));
    if (session?.version === 1) {
      preferences = normalize(session.preferences);
      complete = true;
    }
  } catch (_) { /* Continue without a saved session. */ }
  try {
    const saved = JSON.parse(localStorage.getItem(key));
    if (saved?.version === 1) {
      if (!complete) preferences = normalize({ topic: saved.topic, format: saved.format });
      complete = true;
      remember.checked = true;
    }
  } catch (_) { /* Continue in this tab when storage is unavailable. */ }

  function create(tag, text, className) {
    const node = document.createElement(tag);
    if (text) node.textContent = text;
    if (className) node.className = className;
    return node;
  }

  function icon(name) {
    const ns = 'http://www.w3.org/2000/svg';
    const svg = document.createElementNS(ns, 'svg');
    svg.setAttribute('aria-hidden', 'true');
    svg.setAttribute('viewBox', '0 0 24 24');
    svg.setAttribute('class', 'onboarding-icon');
    const path = document.createElementNS(ns, 'path');
    path.setAttribute('d', optionIcons[name]);
    svg.append(path);
    return svg;
  }

  function updateHome() {
    homeLink.href = complete ? '#oneriler' : '#baslangic';
    homeLink.firstElementChild.textContent = complete ? 'Önerilerime dön' : 'Bana eğitim öner';
    homeSteps.textContent = complete ? 'Seçimleriniz hazır' : questions.length + ' kısa soru';
  }

  // A cancelled edit should not replace the last completed recommendation.
  function begin() {
    draft = normalize(preferences);
    step = 0;
    displayQuestion();
  }

  function displayQuestion(moveFocus = false) {
    const question = questions[step];
    progress.textContent = `Soru ${step + 1} / ${questions.length}`;
    progressBar.max = questions.length;
    progressBar.value = step + 1;
    questionHeading.textContent = question.label;
    hint.textContent = hints[question.key];
    choices.dataset.question = question.key;
    choices.replaceChildren(...Object.entries(question.options).map(([value, label]) => {
      const input = create('input');
      input.type = question.multi ? 'checkbox' : 'radio';
      input.name = question.key;
      input.value = value;
      input.checked = question.multi ? draft.uses.includes(value) : draft[question.key] === value;
      const wrapper = create('label', '', 'onboarding-choice');
      wrapper.append(input);
      if (optionIcons[value]) wrapper.append(icon(value));
      wrapper.append(create('span', label, 'onboarding-choice-label'));
      return wrapper;
    }));
    back.hidden = step === 0;
    next.textContent = step === questions.length - 1 ? 'Önerilerimi göster' : 'Devam et';
    const updateNext = () => { next.disabled = !choices.querySelector(':checked'); };
    choices.onchange = updateNext;
    updateNext();
    if (moveFocus) {
      window.scrollTo(0, 0);
      questionHeading.focus({ preventScroll: true });
    }
  }

  function renderRecommendations() {
    const { path, selected, format } = recommend(preferences);
    const lesson = window.TOD_LESSONS.find((item) => item.id === path.lesson);
    const video = document.getElementById(`video-${path.video}`);
    const tasks = {
      'mesaj-inceleme.html': 'Kurgusal bir mesaj seçin ve hangi ifadelerin uyarı verdiğine bakın.',
      'baglanti-inceleme.html': 'Adresi açmadan site adını ve diğer bölümleri inceleyin.',
      '#karar-simulatoru': 'Bir durum seçin ve üç adımda nasıl davranacağınıza karar verin.',
      '#kategoriler': 'Gençler için hazırlanan beş soruluk turu deneyin.',
      '#dijital-oyun-secimi': 'Bir oyunun yaş ve içerik işaretlerinin ne anlama geldiğine bakın.',
      '#ses-atolyesi': 'İki kaydı dinleyin. Hangisinin yapay zekâyla üretildiğini tahmin edin.',
      '#medya-laboratuvari': 'Bir iddiayı değerlendirirken kaynağı, tarihi ve kanıtları karşılaştırın.'
    };
    const items = {
      lesson: ['Kısa ders', lesson.title, '#ders-' + lesson.id, lesson.takeaway],
      video: ['Video', video?.querySelector('h2')?.textContent || 'Eğitim videosu', video ? '#video-' + path.video : '#egitim-videolari', video?.querySelector('.video-copy p')?.textContent],
      practice: ['Uygulama', path.practice, path.route, tasks[path.route]]
    };
    if (path.id === 'basics' && !selected.length) {
      items.practice = ['Uygulama', 'Bağlantı ve QR aracını dene', 'baglanti-inceleme.html', 'Bir örnek adresi açmadan inceleyin.'];
    }
    reason.textContent = selected.length ? 'Seçimlerinize göre üç öneri hazırladık. İstediğinizden başlayabilirsiniz.'
      : 'Dijital güvenliğin temel adımlarıyla başlayın. İstediğiniz içeriği seçebilirsiniz.';
    document.getElementById('recommended-topics').textContent = selected.join(' · ');
    const order = [format, ...Object.keys(items).filter((item) => item !== format)];
    cards.replaceChildren(...order.map((item, index) => {
      const [type, title, href, detail] = items[item];
      const link = create('a', '', 'recommended-card');
      link.href = href;
      link.append(icon(item), create('span', index ? type : 'İlk öneri · ' + type), create('h2', title), create('p', detail));
      return link;
    }));
  }

  function saveRemembered() {
    try {
      if (remember.checked) {
        localStorage.setItem(key, JSON.stringify({ version: 1, topic: preferences.topic, format: preferences.format }));
        status.textContent = 'Konu ve içerik biçimi tercihiniz bu cihazda hatırlanacak.';
      } else {
        localStorage.removeItem(key);
        status.textContent = 'Bu cihazdaki kayıtlı tercihler silindi.';
      }
    } catch (_) {
      remember.checked = false;
      status.textContent = 'Tarayıcı tercihleri saklayamadı. Öneriler bu ziyaret boyunca kullanılabilir.';
    }
  }

  function captureSelection(useSelection) {
    const question = questions[step];
    const values = useSelection ? [...choices.querySelectorAll(':checked')].map((input) => input.value) : [];
    draft[question.key] = question.multi ? values : values[0] || '';
  }

  function advance(useSelection) {
    captureSelection(useSelection);
    if (step < questions.length - 1) {
      step += 1;
      displayQuestion(true);
      return;
    }
    preferences = normalize(draft);
    complete = Boolean(preferences.topic || preferences.uses.length || preferences.format);
    try {
      if (complete) sessionStorage.setItem(sessionKey, JSON.stringify({ version: 1, preferences }));
      else sessionStorage.removeItem(sessionKey);
    } catch (_) {}
    updateHome();
    if (remember.checked) {
      if (!complete) remember.checked = false;
      saveRemembered();
    }
    location.hash = '#oneriler';
  }

  form.addEventListener('submit', (event) => { event.preventDefault(); if (!next.disabled) advance(true); });
  skip.addEventListener('click', () => advance(false));
  back.addEventListener('click', () => {
    if (step === 0) return;
    captureSelection(true);
    step -= 1;
    displayQuestion(true);
  });
  remember.addEventListener('change', saveRemembered);
  document.getElementById('delete-preferences').addEventListener('click', () => {
    preferences = normalize();
    try { sessionStorage.removeItem(sessionKey); } catch (_) {}
    remember.checked = false;
    saveRemembered();
    complete = false;
    updateHome();
    renderRecommendations();
  });
  updateHome();
  window.TOD_ONBOARDING = { begin, renderRecommendations };
})();
