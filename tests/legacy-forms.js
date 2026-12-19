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
})();
