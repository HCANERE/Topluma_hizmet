(function () {
  'use strict';
  const requested = new URLSearchParams(window.location?.search || '').get('olcum');
  const version = requested === 'v42' ? 'v42' : 'v43';
  function route(phase, code) {
    if (version !== 'v43' || phase === 'feedback') return phase;
    const ab = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ234567'.indexOf(code.slice(-12)[0]) % 2 === 0;
    return phase + ((phase === 'pre') === ab ? 'A' : 'B');
  }
  const prefixes = { test: 'TEST-', pilot: 'PILOT-', saha: '' };
  const cohort = (value) => {
    const match = typeof value === 'string' && /^(?:(TEST|PILOT)-)?[A-Z2-7]{12}$/.exec(value);
    return match ? (match[1] || 'SAHA').toLowerCase() : null;
  };
  const valid = (value) => cohort(value) !== null;
  const formLabels = { pre: 'Eğitimden önce', post: 'Eğitimden sonra', feedback: 'Geri bildirim' };
  function newCode(random = crypto.getRandomValues.bind(crypto)) {
    const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ234567';
    return Array.from(random(new Uint8Array(12)), (byte) => alphabet[byte & 31]).join('');
  }
  function formUrl(template, code, embedded = false) {
    if (!valid(code) || typeof template !== 'string') return null;
    let url;
    try { url = new URL(template); } catch (_) { return null; }
    if (url.origin !== 'https://docs.google.com' || url.username || url.password ||
        !/^\/forms\/d\/(?:e\/)?[A-Za-z0-9_-]+\/viewform$/.test(url.pathname)) return null;
    const entry = [...url.searchParams].find(([id, value]) => /^entry\.\d+$/.test(id) && value === 'TODCODEPLACE');
    if (!entry) return null;
    const versionEntry = [...url.searchParams].find(([id, value]) => id !== entry[0] && /^entry\.\d+$/.test(id) && value === 'TODVERSIONPLACE');
    if (!versionEntry && (version === 'v43' || cohort(code) !== 'saha')) return null;
    url.search = '';
    url.hash = '';
    url.searchParams.set('usp', 'pp_url');
    url.searchParams.set(entry[0], code);
    if (versionEntry) url.searchParams.set(versionEntry[0], version);
    if (embedded) url.searchParams.set('embedded', 'true');
    return url.href;
  }
  function aggregate(value) {
    if (!Number.isSafeInteger(value?.matched) || value.matched < 1 ||
        !Number.isFinite(value.change) || Math.abs(value.change) > 100 ||
        !Number.isSafeInteger(value.feedback) || value.feedback < 0 || value.feedback > value.matched ||
        !Number.isSafeInteger(value.positive) || value.positive < 0 || value.positive > value.feedback) return null;
    return { matched: value.matched, change: value.change, feedback: value.feedback, positive: value.positive };
  }
  window.TOD_FIELDWORK = { valid, cohort, newCode, formUrl, aggregate, route, version };
  const get = (id) => document.getElementById(id);
  if (get('fieldwork-aggregate')) {
    fetch('saha-ozeti.json?v=1')
      .then((response) => response.ok ? response.json() : null)
      .then((value) => {
        const totals = aggregate(value);
        if (!totals) return;
        const number = new Intl.NumberFormat('tr-TR', { maximumFractionDigits: 1 });
        get('fieldwork-matched').textContent = number.format(totals.matched);
        get('fieldwork-change').textContent = number.format(totals.change) + ' yüzde puan';
        get('fieldwork-positive').textContent = totals.feedback
          ? '%' + number.format(100 * totals.positive / totals.feedback) + ' (' + totals.feedback + ' yanıt)'
          : 'Henüz geri bildirim yok';
        get('fieldwork-no-results').hidden = true;
        get('fieldwork-aggregate').hidden = false;
      }).catch(() => {});
  }
  if (!get('fieldwork-retry')) return;
  const mode = new URLSearchParams(location.search).get('oturum');
  const currentCohort = mode === 'pilot' || mode === 'test' ? mode : 'saha';
  const prefix = prefixes[currentCohort];
  const key = (version === 'v43' ? 'tod-fieldwork-code-v43' : 'tod-fieldwork-code-v1') + (prefix ? '-' + currentCohort : '');
  const phases = Object.keys(formLabels);
  const roles = version === 'v43' ? ['preA','preB','postA','postB','feedback'] : phases;
  if (version === 'v42') {
    get('fw-instructions').textContent = 'Önceki oturumunuza beş soruluk testlerle devam edin.';
    for (const phase of phases) get('count-' + phase).textContent = {pre:'Beş', post:'beş', feedback:'Üç'}[phase];
  } else {
    // Older codes stay on the previous forms so a pair cannot cross versions.
    const legacy = get('fw-legacy');
    const previous = 'tod-fieldwork-code-v1' + (prefix ? '-' + currentCohort : '');
    try { legacy.hidden = cohort(localStorage.getItem(previous)) !== currentCohort; } catch (_) {}
    legacy.href = '?olcum=v42' + (prefix ? '&oturum=' + currentCohort : '') + '#olcme';
  }
  const controls = [...document.querySelectorAll('[data-fieldwork-step]')];
  const sessionControls = ['fieldwork-begin', 'fieldwork-new', 'fieldwork-use-code'].map(get);
  const status = get('fieldwork-status');
  const retry = get('fieldwork-retry');
  const share = get('fieldwork-share');
  let config = null;
  let code = '';
  try {
    const stored = localStorage.getItem(key);
    if (cohort(stored) === currentCohort) code = stored;
  } catch (_) {}
  if (prefix) {
    const notice = get('fieldwork-cohort');
    notice.hidden = false;
    notice.textContent = (mode === 'test' ? 'Deneme' : 'Pilot') + ' oturumu. Yanıtlar saha etki raporundan ayrı değerlendirilir.';
  }
  share.hidden = typeof navigator.share !== 'function';

  // This is a location indicator. Only the form's confirmation screen proves submission.
  const bar = get('fieldwork-progress');
  const stops = [...bar.querySelectorAll('button')];
  const titles = {pre:'Ön test', course:'Ortak eğitim', post:'Son test', feedback:'Geri bildirim'};
  const stopIds = stops.map(button => button.dataset.fieldworkStep);
  const resume = get('fw-resume');
  const lesson = () => window.TOD_LESSON_NAV?.coreProgress();
  const courseLink = () => '#ders-ortak-' + (lesson()?.remaining[0] || 'oltalama');
  const inCourse = () => location.hash.startsWith('#ders-ortak-');
  const positionKey = key + '-position';
  let selected = 'pre';
  let openPanel = '';
  let pending = '';
  try {
    const [owner,phase] = (sessionStorage.getItem(positionKey) || '').split(':');
    if (code && owner === code && stopIds.includes(phase)) selected = phase;
  } catch (_) {}

  const header = document.querySelector('.tn-header');
  function measure() {
    const offset = (header?.offsetHeight || 0) + 6;
    bar.style.setProperty('--fw-top', offset + 'px');
    document.documentElement.style.setProperty('--fw-clear', (offset + bar.offsetHeight + 12) + 'px');
  }
  if ('ResizeObserver' in window) {
    const observer = new ResizeObserver(measure);
    if (header) observer.observe(header);
    observer.observe(bar);
  }
  function mark(step) {
    selected = step;
    const index = stopIds.indexOf(step);
    const progress = lesson();
    const count = step === 'feedback' ? (version === 'v43' ? 4 : 3) : (version === 'v43' ? 10 : 5);
    const detail = step === 'course' ? (progress?.total || 4) + ' ders' : count + ' soru';
    get('fw-position').textContent = 'Adım ' + (index + 1) + ' / ' + stops.length + ' · ' + titles[step];
    get('fw-detail').textContent = detail;
    stops.forEach((button,i) => {
      if (i === index) button.setAttribute('aria-current','step');
      else button.removeAttribute('aria-current');
      button.parentElement.classList.toggle('fw-before', i < index);
      button.disabled = !config || !code;
    });
    get('fw-next-course').href = courseLink();
    if (code) {
      try { sessionStorage.setItem(positionKey,code + ':' + step); } catch (_) {}
    }
    measure();
  }
  function guide(step) {
    openPanel = '';
    for (const item of phases) get('fieldwork-' + item).hidden = true;
    resume.hidden = false;
    const prompts = {
      pre: 'Henüz ön testi göndermediyseniz buradan başlayın. Gönderdiyseniz yukarıdan ortak eğitimi seçin.',
      course: 'Kaldığınız dersten devam edin. Dersleri bitirdiyseniz yukarıdan son testi seçin.',
      post: 'Ön testin gönderildiğine dair onayı gördünüz mü? Dört ortak dersi de tamamladıysanız son teste geçin.',
      feedback: 'Son testin onay ekranını gördükten sonra aynı oturum koduyla görüşlerinizi paylaşabilirsiniz. Bu adım isteğe bağlıdır.'
    };
    get('fw-resume-info').textContent = prompts[step];
    get('fw-guide-course').hidden = step !== 'post' || !lesson()?.remaining.length;
    get('fw-guide-course').href = courseLink();
    get('fw-open').textContent = {pre:'Ön testi aç', course:'Eğitime devam et', post:'Son testi aç', feedback:'Geri bildirim formunu aç'}[step];
    mark(step);
  }
  function focusGuide() {
    get('fw-resume-info').focus({preventScroll:true});
    get('fw-resume-info').scrollIntoView({block:'center'});
  }
  function syncBar() {
    if (code && inCourse()) {
      get('lesson-work').before(bar);
      mark('course');
      return;
    }
    const returning = bar.nextElementSibling !== get('fieldwork');
    if (returning) get('fieldwork').before(bar);
    if (pending && location.hash === '#olcme') {
      const target = pending;
      pending = '';
      selectPhase(target);
    } else if (selected === 'course' && !lesson()?.remaining.length) {
      guide('post');
    } else if (selected !== openPanel) {
      guide(selected);
    } else {
      mark(selected);
    }
    if (returning && location.hash === '#olcme' && !resume.hidden) focusGuide();
  }
  function go(step, fromBar = false) {
    if (!code || !config) return;
    // A first visit to a later form from the bar should explain the order before loading it.
    if (fromBar && ['post','feedback'].includes(step) && !get('fieldwork-' + step).querySelector('iframe')) {
      guide(step);
      if (inCourse()) {
        location.hash = '#olcme';
      } else {
        focusGuide();
      }
      return;
    }
    if (step === 'course') {
      location.hash = courseLink();
    } else if (inCourse()) {
      pending = step;
      location.hash = '#olcme';
    } else selectPhase(step);
  }
  window.addEventListener('hashchange', syncBar);
  get('fw-open').addEventListener('click', () => go(selected));
  document.addEventListener('click', event => {
    const link = event.target.closest('a[data-step][href="#olcme"]');
    if (link && code && phases.includes(link.dataset.step) && !event.ctrlKey && !event.metaKey && !event.shiftKey && !event.altKey) guide(link.dataset.step);
  });

  function show() {
    const active = cohort(code) === currentCohort;
    get('fieldwork-session').hidden = !active;
    get('fieldwork-start').hidden = active;
    get('fw-actions').hidden = active;
    get('fieldwork-title').textContent = active ? 'Değerlendirme oturumu' : 'Başlamadan önce';
    get('fw-privacy').open = !active || !openPanel;
    get('fieldwork-code').textContent = active ? code : '';
    get('fieldwork-forms').hidden = !active || !config;
    for (const button of sessionControls) button.disabled = !config;
    syncBar();
  }

  function selectPhase(phase) {
    if (!config || cohort(code) !== currentCohort || !phases.includes(phase)) return;
    const panel = get('fieldwork-' + phase);
    const frameSlot = panel.querySelector('[data-fieldwork-frame]');
    for (const item of phases) get('fieldwork-' + item).hidden = item !== phase;
    openPanel = phase;
    resume.hidden = true;
    get('fw-privacy').open = false;
    get('fw-code-panel').open = false;
    mark(phase);
    if (!frameSlot.firstChild) {
      panel.querySelector('[data-fieldwork-external]').href = formUrl(config[route(phase,code)], code);
      const frame = document.createElement('iframe');
      frame.className = 'fieldwork-frame';
      frame.title = formLabels[phase] + ' · Google Forms';
      frame.referrerPolicy = 'no-referrer';
      frame.src = formUrl(config[route(phase,code)], code, true);
      frameSlot.append(frame);
    }
    const title = get('fieldwork-' + phase + '-title');
    title.focus({preventScroll:true});
    title.scrollIntoView({block:'start'});
  }

  function remember(value, openPreTest = false) {
    if (!config || cohort(value) !== currentCohort) return;
    if (value !== code) {
      window.TOD_LESSON_NAV?.resetCore();
      window.TOD_LEARNING_PATH?.clearFieldMarks();
      window.TOD_LEVEL?.resetFieldwork();
      for (const phase of phases) {
        const panel = get('fieldwork-' + phase);
        panel.querySelector('[data-fieldwork-frame]').replaceChildren();
        panel.hidden = true;
      }
      openPanel = '';
      selected = 'pre';
    }
    code = value;
    status.textContent = 'Oturum hazır.';
    try { localStorage.setItem(key, code); }
    catch (_) { status.textContent = 'Oturum hazır. Tarayıcı kodu saklayamıyor. Devam etmek için kodu kopyalayın.'; }
    show();
    if (openPreTest) selectPhase('pre');
    else controls[0].focus();
  }

  async function loadForms() {
    config = null;
    retry.hidden = true;
    status.textContent = 'Çevrimiçi formlar hazırlanıyor…';
    show();
    try {
      const response = await fetch(version === 'v43' ? 'saha-v43.json' : 'saha-formlari.json?v=1', { cache: 'no-store' });
      if (!response.ok) throw new Error('Form configuration unavailable');
      const value = await response.json();
      if (version === 'v43' && (value?.version !== 'v43' || value.itemsPerTest !== 10)) throw Error('Sürüm uyuşmuyor');
      const addresses = roles.map((phase) => formUrl(value?.[phase], prefix + 'AAAAAAAAAAAA'));
      if (addresses.some((address) => !address) || new Set(addresses.map((address) => new URL(address).pathname)).size !== roles.length) {
        if (prefix) {
          status.textContent = 'Bu oturum türü henüz kullanıma açılmadı. Proje ekibine haber verin.';
          return;
        }
        throw new Error('Invalid form configuration');
      }
      config = value;
      status.textContent = '';
    } catch (_) {
      status.textContent = version === 'v43' ? 'Yeni testler şu an kullanıma açık değil. Lütfen moderatöre bildirin.' : 'Çevrimiçi formlar yüklenemedi. İnternet bağlantınızı kontrol edip tekrar deneyin.';
      retry.hidden = false;
    }
    show();
  }

  get('fieldwork-begin').addEventListener('click', () => remember(prefix + newCode(), true));
  get('fieldwork-new').addEventListener('click', () => remember(prefix + newCode(), true));
  retry.addEventListener('click', loadForms);
  for (const button of controls) button.addEventListener('click', () => go(button.dataset.fieldworkStep,bar.contains(button)));
  get('fieldwork-restore').addEventListener('submit', (event) => {
    event.preventDefault();
    const input = get('fieldwork-input');
    const value = input.value.trim().toUpperCase();
    if (cohort(value) !== currentCohort) {
      status.textContent = prefix ? `Bu oturumda ${prefix} ile başlayan kodunuzu kullanın.` : '12 karakterli saha kodunuzu kontrol edin.';
      return;
    }
    input.value = '';
    remember(value);
  });
  get('fieldwork-copy').addEventListener('click', async () => {
    try { await navigator.clipboard.writeText(code); status.textContent = 'Oturum kodu kopyalandı.'; }
    catch (_) { status.textContent = 'Kodu yukarıdan seçip kopyalayabilirsiniz.'; }
  });
  share.addEventListener('click', async () => {
    if (cohort(code) !== currentCohort || typeof navigator.share !== 'function') return;
    try { await navigator.share({ text: 'Tıklamadan Önce Düşün oturum kodum: ' + code }); }
    catch (error) { if (error.name !== 'AbortError') status.textContent = 'Kodu paylaşamadık. Kodu kopyalayıp kendinize gönderebilirsiniz.'; }
  });
  loadForms();
})();
