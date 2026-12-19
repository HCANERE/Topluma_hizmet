(function(){
  'use strict';
  function aggregate(value) {
    if (!Number.isSafeInteger(value?.matched) || value.matched < 1 ||
        !Number.isFinite(value.change) || Math.abs(value.change) > 100 ||
        !Number.isSafeInteger(value.feedback) || value.feedback < 0 || value.feedback > value.matched ||
        !Number.isSafeInteger(value.positive) || value.positive < 0 || value.positive > value.feedback) return null;
    return { matched: value.matched, change: value.change, feedback: value.feedback, positive: value.positive };
  }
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
