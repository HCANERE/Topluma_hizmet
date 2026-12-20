(() => {
  'use strict';
  const get = id => document.getElementById(id);
  const page = get('path-screen');
  if (!page) return;

  const modes = [...page.querySelectorAll('[data-path-mode]')];
  const lists = [...page.querySelectorAll('[data-path-list]')];
  const boxes = [...page.querySelectorAll('[data-path-step]')];
  const steps = [...page.querySelectorAll('[data-step]')];
  const action = get('path-action');
  const confirm = get('path-confirm');
  const reset = get('path-reset');
  const status = get('path-reset-status');
  const key = 'tod-learning-path-v1'; // Also used by guest export/import.
  const modeKey = 'tod-path-view';
  const query = new URLSearchParams(location.search);
  const defaultMode = ['test', 'pilot', 'saha'].includes(query.get('oturum')) || query.get('olcum') === 'v43' ? 'field' : 'personal';
  let mode = defaultMode;
  let marked = new Set();
  let local = true;
  let selectedStep = null;
  const guide = {
    message: ['oltalama', 'Bir SMS, paketinizin yeniden teslimi için 14 TL istiyor. Örneği açıp “İşaretleri incele”ye basın.', 'Örneği aç'],
    video: ['okul-kargo', '“Kargo mesajına dikkat” anlatımında mesajdaki bağlantıyı kullanmadan gönderiyi nasıl kontrol edeceğinizi bulun.', 'Videoya git'],
    decision: ['baglanti-qr', 'Ödemeyi yapmadan önce neyi doğrularsınız? Üç seçim yapın ve en sonda kararlarınızın sonuçlarını inceleyin.', 'Provayı aç'],
    pre: ['library', 'Katılmak isterseniz “Ön testi başlat”ı seçin. Yarım kalan testiniz bu tarayıcıda açılır.', 'Değerlendirmeye git'],
    post: ['kanit-saklama', 'Son testte yeni örneklerle kararlarınızı karşılaştırın.', 'Son teste geç'],
    feedback: ['library', 'Son testi gönderdikten sonra isterseniz eğitimi değerlendirin. Bu adımı atlayabilirsiniz.', 'Geri bildirime geç']
  };

  // Stored IDs are personal checklist marks, never evidence of a form submission.
  function readMarks() {
    try {
      const ids = JSON.parse(localStorage.getItem(key) || '[]');
      if (!Array.isArray(ids)) return new Set();
      return new Set(boxes.map(box => box.dataset.pathStep).filter(id => ids.includes(id)));
    } catch (_) {
      local = false;
      return marked;
    }
  }
  function persist() {
    try {
      if (marked.size) localStorage.setItem(key, JSON.stringify([...marked]));
      else localStorage.removeItem(key);
      local = true;
    } catch (_) { local = false; }
  }

  function manualSteps(list) {
    return [...page.querySelector('[data-path-list="' + list + '"]').querySelectorAll('[data-path-step]')];
  }

  function closeReset() {
    confirm.hidden = true;
    reset.setAttribute('aria-expanded', 'false');
  }

  function render() {
    closeReset();
    const field = mode === 'field';
    reset.hidden=field;
    const course = window.TOD_LESSON_NAV.coreProgress();
    const active = steps.filter(a => a.closest('ol').dataset.pathList === mode);
    const done = id => ['pre','post','feedback'].includes(id) ? !!window.TOD_EXAM?.done(id) : id === 'course' ? course.remaining.length === 0 : marked.has(id);
    const required = field ? active.filter(a => ['pre','post'].includes(a.dataset.step)) : active;
    const pick = field && window.TOD_EXAM?.recommendation?.();
    const next = pick ? active.find(a=>a.dataset.step==='course') : required.find(a => !done(a.dataset.step));
    const n = required.filter(a => done(a.dataset.step)).length;

    for (const button of modes) button.setAttribute('aria-pressed', String(button.dataset.pathMode === mode));
    for (const list of lists) list.hidden = list.dataset.pathList !== mode;
    for (const input of boxes) input.checked = done(input.dataset.pathStep);
    for (const link of active) {
      const row = link.closest('li');
      row.classList.toggle('done', done(link.dataset.step));
      if (link === next) row.setAttribute('aria-current','step');
      else row.removeAttribute('aria-current');
      if (link.dataset.step === 'course') link.href = '#ders-ortak-' + (pick?.id || course.remaining[0] || 'oltalama');
    }
    get('path-intro').textContent = field
      ? 'Ön testten sonra size önerilen derslerle pratik yapın. Dilerseniz dersleri atlayıp son teste geçebilirsiniz.'
      : 'Kurgusal bir kargo SMS’ini üç adımda değerlendirin.';
    get('path-count').textContent = n + ' / ' + required.length + (field ? ' test' : ' adım');
    get('path-progress').max = required.length;
    get('path-progress').value = n;
    get('path-course-progress').textContent = 'Bu tarayıcıda ' + course.finished + ' / ' + course.total + ' ders tamamlandı.';
    get('path-guide').textContent = field
      ? 'Test ve geri bildirim adımları, kayıt sunucu tarafından onaylandığında otomatik işaretlenir.'
      : 'Çalışmayı bitirince buraya dönüp ilgili kutuyu işaretleyin. Tekrar etmek için istediğiniz adımı yeniden açabilirsiniz.';
    get('path-storage').textContent = local
      ? 'İşaretleriniz bu tarayıcıda kalır. ' + (field ? 'Ortak derslere bu tarayıcıda devam edebilirsiniz.' : 'Sıradaki öneri, işaretlemediğiniz ilk adımdır.')
      : 'Tarayıcı kayıtlarına erişilemiyor. İşaretleriniz sayfa yenilenince kaybolabilir.';
    reset.disabled = !manualSteps(mode).some(box => box.checked);
    const id = next?.dataset.step;
    const [art, goal, label] = pick ? [pick.id, 'Ön testinize göre sıralanan dört dersten istediğinizi seçebilirsiniz.',pick.label] : next ? guide[id] : field
      ? ['library', 'İki testi de tamamladınız. Sonuçlarınızı inceleyebilir veya isterseniz geri bildirim verebilirsiniz.', 'Değerlendirmeye dön']
      : ['library', 'Şimdi yeni bir mesajı yardım almadan değerlendirmeyi deneyin. Gelen Kutusu Simülatörü’nde farklı örnekler sizi bekliyor.', 'Gelen kutusunu dene'];
    get('path-art').setAttribute('href', 'media/lesson-art.svg#' + art);
    get('path-position').textContent = pick ? 'Önerilen ders · İsteğe bağlı' : next ? (field ? 'Sıradaki test · ' : 'Sıradaki adım · ') + (required.indexOf(next) + 1) : field ? 'İki test de tamam' : 'Üç adım da tamam';
    get('path-next').textContent = pick?.title || next?.textContent || (field ? 'Listeniz tamamlandı' : 'Kargo çalışmasını bitirdiniz');
    get('path-goal').textContent = goal;
    action.firstElementChild.textContent = label;
    action.href = next?.hash || (field ? '#olcme' : 'egitim-oyunlari.html#inbox');
    action.dataset.step = id || (field ? 'feedback' : '');
    get('path-status').textContent = get('path-count').textContent + '. ' + get('path-position').textContent + '. ' + get('path-next').textContent;
  }

  function clearMarks(list) {
    if (local) marked = readMarks();
    for (const input of manualSteps(list)) marked.delete(input.dataset.pathStep);
    persist();
    render();
  }

  modes.forEach(button => button.addEventListener('click', () => {
    mode = button.dataset.pathMode;
    try { sessionStorage.setItem(modeKey, defaultMode + '-' + mode); } catch (_) {}
    status.textContent = '';
    render();
  }));
  boxes.forEach(box => box.addEventListener('change', () => {
    if (local) marked = readMarks();
    if (box.checked) marked.add(box.dataset.pathStep);
    else marked.delete(box.dataset.pathStep);
    status.textContent = '';
    persist();
    render();
  }));
  reset.addEventListener('click', () => {
    if (!confirm.hidden) return closeReset();
    confirm.hidden = false;
    reset.setAttribute('aria-expanded', 'true');
    status.textContent = '';
    get('path-warning').textContent = mode === 'field'
      ? 'Saha kayıtlarınızı Değerlendir bölümünden yönetebilirsiniz.'
      : 'Yalnızca bireysel çalışmadaki işaretleriniz silinsin mi? Saha işaretleri, oyun puanları ve dersler değişmez.';
    get('path-cancel').focus();
  });
  const cancel = () => { closeReset(); reset.focus(); };
  get('path-cancel').addEventListener('click', cancel);
  confirm.addEventListener('keydown', event => { if (event.key === 'Escape') cancel(); });
  get('path-confirm-reset').addEventListener('click', () => {
    clearMarks(mode);
    status.textContent = local ? 'Bu listedeki işaretler temizlendi.' : 'Geçici işaretler temizlendi. Cihazdaki kayıt değiştirilemedi.';
    action.focus();
  });

  // Retain the current query and session code. Never open a Google form automatically.
  const back = document.createElement('a');
  back.className = 'journey-return';
  back.textContent = '← Öğrenme yoluna dön';
  back.href = '#ogrenme-yolu';
  const backAfterTask = back.cloneNode(true);
  let returning = false;
  let currentStep;
  for (const link of [back, backAfterTask]) {
    link.addEventListener('click', () => { returning = true; });
  }
  function followStep() {
    back.remove();
    backAfterTask.remove();
    if (location.hash === '#ogrenme-yolu') {
      selectedStep = null;
      status.textContent = '';
      render();
      if (returning) {
        const target = boxes.find(box => box.dataset.pathStep === currentStep) || action;
        target.focus({ preventScroll: true });
        target.scrollIntoView({block: 'center'});
      }
      returning = false;
      currentStep = null;
      return;
    }
    // Consecutive shared lessons replace the lesson panel on every route change.
    if (['pre', 'course', 'post', 'feedback'].includes(currentStep) && (location.hash.startsWith('#ders-ortak-') || location.hash === '#olcme')) {
      const active = document.querySelector('#fieldwork-progress [aria-current="step"]')?.dataset.fieldworkStep;
      selectedStep = { id: location.hash === '#olcme' ? active || 'pre' : 'course', hash: location.hash };
    }
    currentStep = null;
    returning = false;
    if (!selectedStep) return;
    const { id, hash } = selectedStep;
    selectedStep = null;
    if (location.hash !== hash) return;
    currentStep = id;
    if (id === 'message') {
      get('message-screen').querySelector('.module-heading').prepend(back);
      get('message-result').append(backAfterTask);
      if (!get('message-input').value) document.querySelector('[data-message-example="kargo"]').click();
    } else if (id === 'video') {
      get('video-kargo-mesaji').querySelector('.video-copy').prepend(back);
    } else if (id === 'decision') {
      get('decision-screen').querySelector('.module-heading').prepend(back);
      get('decision-summary').querySelector('.decision-summary-actions').before(backAfterTask);
      window.TOD_DECISION_ENGINE.openFromPath('kargo');
    } else if (id === 'course' && hash.startsWith('#ders-ortak-')) {
      get('lesson-work').prepend(back);
    } else {
      get('assessment-screen').querySelector('.module-heading').prepend(back);
      get('fieldwork-forms').append(backAfterTask);
      const phase = document.querySelector('[data-fieldwork-step="' + id + '"]');
      if (phase?.getClientRects().length && !get('fieldwork-forms').contains(document.activeElement)) phase.focus();
    }
  }
  for (const link of [action, ...steps]) {
    link.addEventListener('click', event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || !link.dataset.step) return;
      if (link.dataset.step === 'post') window.TOD_EXAM?.beginPost();
      selectedStep = { id: link.dataset.step, hash: link.hash };
    });
  }
  window.addEventListener('hashchange', followStep);
  window.addEventListener('storage', event => {
    if (local && (event.key === key || event.key === null)) { marked = readMarks(); render(); }
  });
  window.addEventListener('pageshow', event => {
    if (event.persisted && local) { marked = readMarks(); render(); }
  });
  try {
    const saved = sessionStorage.getItem(modeKey);
    const match = modes.find(button => defaultMode + '-' + button.dataset.pathMode === saved);
    if (match) mode = match.dataset.pathMode;
  } catch (_) {}
  marked = readMarks();
  document.addEventListener('tod:exam',render);
  window.TOD_LEARNING_PATH = { clearFieldMarks: () => clearMarks('field') };
  render();
})();
