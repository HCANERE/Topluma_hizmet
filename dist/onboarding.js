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
  const hints = {
    age: 'Yaş aralığı, size yakın örnekleri önermemize yardımcı olur.',
    uses: 'Birden fazla seçenek işaretleyebilirsiniz.',
    topic: 'İlk olarak hangi konuyu ele alacağınızı seçin.',
    format: 'İlk öneriniz, seçtiğiniz öğrenme biçimine göre sıralanır.'
  };
  const optionIcons = {
    messages: '✉', social: '#', games: '🎮', shopping: '🛒', banking: '🏦', work: '💻',
    suspicious: '⚠', account: '🔒', payment: '💳', family: '🏠', synthetic: '🎙', general: '?',
    lesson: '▤', video: '▶', practice: '✓'
  };
  let preferences = normalize();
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
      input.checked = question.multi ? preferences.uses.includes(value) : preferences[question.key] === value;
      const wrapper = create('label', '', 'onboarding-choice');
      wrapper.append(input);
      if (optionIcons[value]) {
        const icon = create('span', optionIcons[value], 'onboarding-icon');
        icon.setAttribute('aria-hidden', 'true');
        wrapper.append(icon);
      }
      wrapper.append(create('span', label, 'onboarding-choice-label'));
      return wrapper;
    }));
    back.hidden = step === 0;
    next.textContent = step === questions.length - 1 ? 'Önerilerimi göster' : 'Devam et';
    const updateNext = () => { next.disabled = !choices.querySelector(':checked'); };
    choices.onchange = () => { captureSelection(true); updateNext(); };
    updateNext();
    if (moveFocus) questionHeading.focus();
  }

  function renderRecommendations() {
    const { path, selected, format } = recommend(preferences);
    const lesson = window.TOD_LESSONS.find((item) => item.id === path.lesson);
    const video = document.getElementById(`video-${path.video}`);
    const items = {
      lesson: ['Kısa ders', lesson.title, '#ders-' + lesson.id, lesson.takeaway],
      video: ['Video', video?.querySelector('h2')?.textContent || 'Eğitim videosu', video ? '#video-' + path.video : '#egitim-videolari', video?.querySelector('.video-copy p')?.textContent],
      practice: ['Uygulama', path.practice, path.route, 'Kurgusal bir örnek üzerinde güvenli adımı deneyin.']
    };
    if (path.id === 'basics' && !selected.length) {
      items.practice = ['Uygulama', 'Bağlantı ve QR aracını dene', '#baglanti-incele', 'Bir örnek adresi açmadan inceleyin.'];
    }
    reason.textContent = selected.length ? `Seçimleriniz doğrultusunda önerildi: ${selected.join(' · ')}.`
      : 'Dijital güvenliğin temel adımlarıyla başlayın.';
    const order = [format, ...Object.keys(items).filter((item) => item !== format)];
    cards.replaceChildren(...order.map((item) => {
      const [type, title, href, detail] = items[item];
      const link = create('a', '', 'recommended-card');
      link.href = href;
      link.append(create('span', type), create('h2', title), create('p', detail));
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
    preferences[question.key] = question.multi ? values : values[0] || '';
  }

  function advance(useSelection) {
    captureSelection(useSelection);
    if (step < questions.length - 1) {
      step += 1;
      displayQuestion(true);
      return;
    }
    complete = true;
    try { sessionStorage.setItem(sessionKey, JSON.stringify({ version: 1, preferences })); } catch (_) {}
    renderRecommendations();
    if (remember.checked) saveRemembered();
    location.hash = '#oneriler';
  }

  form.addEventListener('submit', (event) => { event.preventDefault(); if (!next.disabled) advance(true); });
  skip.addEventListener('click', () => advance(false));
  back.addEventListener('click', () => { step -= 1; displayQuestion(true); });
  remember.addEventListener('change', saveRemembered);
  document.getElementById('edit-preferences').addEventListener('click', () => { step = 0; displayQuestion(); });
  document.getElementById('delete-preferences').addEventListener('click', () => {
    preferences = normalize();
    try { sessionStorage.removeItem(sessionKey); } catch (_) {}
    remember.checked = false;
    saveRemembered();
    step = 0;
    displayQuestion();
    renderRecommendations();
  });
  displayQuestion();
  window.TOD_ONBOARDING = {
    landing: () => complete ? 'recommendations' : 'onboarding',
    renderRecommendations
  };
})();
