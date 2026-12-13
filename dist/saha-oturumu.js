(function () {
  'use strict';
  const requested = new URLSearchParams(window.location?.search || '').get('olcum');
  const version = requested === 'v43' ? 'v43' : 'v42';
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
  if (version === 'v43') {
    get('fieldwork-title').textContent = 'Saha değerlendirmesi · v43';
    for (const phase of phases) get('count-' + phase).textContent = {pre:'Sekiz', post:'sekiz', feedback:'Dört'}[phase];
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

  function show() {
    const active = cohort(code) === currentCohort;
    get('fieldwork-session').hidden = !active;
    get('fieldwork-start').hidden = active;
    get('fieldwork-code').textContent = active ? code : '';
    get('fieldwork-forms').hidden = !active || !config;
    for (const button of sessionControls) button.disabled = !config;
  }

  function selectPhase(phase) {
    if (!config || cohort(code) !== currentCohort || !phases.includes(phase)) return;
    const panel = get('fieldwork-' + phase);
    const frameSlot = panel.querySelector('[data-fieldwork-frame]');
    for (const item of phases) get('fieldwork-' + item).hidden = item !== phase;
    for (const button of controls) {
      if (button.hasAttribute('aria-pressed')) {
        button.setAttribute('aria-pressed', String(button.dataset.fieldworkStep === phase));
      }
    }
    if (!frameSlot.firstChild) {
      panel.querySelector('[data-fieldwork-external]').href = formUrl(config[route(phase,code)], code);
      const frame = document.createElement('iframe');
      frame.className = 'fieldwork-frame';
      frame.title = formLabels[phase] + ' · Google Forms';
      frame.referrerPolicy = 'no-referrer';
      frame.src = formUrl(config[route(phase,code)], code, true);
      frameSlot.append(frame);
    }
    get('fieldwork-' + phase + '-title').focus();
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
      for (const button of controls) {
        if (button.hasAttribute('aria-pressed')) button.setAttribute('aria-pressed', 'false');
      }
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
      if (version === 'v43' && value?.version !== 'v43') throw Error('Sürüm uyuşmuyor');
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
  for (const button of controls) button.addEventListener('click', () => selectPhase(button.dataset.fieldworkStep));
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
