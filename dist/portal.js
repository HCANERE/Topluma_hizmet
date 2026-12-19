(function () {
  'use strict';
  // The sample never opens an address, stores a decision or changes a test score.
  const demo = document.querySelector('.demo-decision');
  const result = document.getElementById('demo-result');
  const answers = demo.querySelectorAll('[data-demo]');
  const safeStep = result.textContent;
  result.textContent = '';
  demo.hidden = false;
  answers.forEach(button => button.addEventListener('click', () => {
    const safe = button.dataset.demo === 'app';
    answers.forEach(answer => answer.setAttribute('aria-pressed', String(button === answer)));
    result.dataset.choice = button.dataset.demo;
    const label = document.createElement('strong');
    label.textContent = safe ? 'Güvenli seçim. ' : 'Önce durun. ';
    result.replaceChildren(label, safe
      ? '“Bugün” ifadesi sizi aceleye getirebilir. Uygulamayı kendiniz açarak ödeme isteğini bağımsız olarak kontrol edebilirsiniz.'
      : 'Küçük bir tutar istenmesi bağlantıyı güvenilir kılmaz. ' + safeStep);
    result.scrollIntoView({ block: 'nearest', behavior: 'instant' });
  }));

  const videos = [...document.querySelectorAll('#videos-screen video')];
  const pauseVideo = (video) => { if (video && !video.paused) video.pause(); };

  const routeGroups = {
    'ana-sayfa': 'home', baslangic: 'home', oneriler: 'home', icerikler: 'home', ozellikler: 'home', 'nasil-calisir': 'home', main: 'home',
    profilim: 'profile', kategoriler: 'games', 'tekrar-turu': 'review', pratik: 'practice', laboratuvar: 'practice',
    'karar-simulatoru': 'decision', 'baglanti-incele': 'inspector',
    'inceleme-araclari': 'tools', 'mesaj-incele': 'message', 'rehber-asistani': 'chat', 'ogrenme-yolu': 'path', 'kisa-dersler': 'lessons',
    'egitim-videolari': 'videos', 'dijital-oyun-secimi': 'gameguide', 'ses-atolyesi': 'listen', 'hangisi-yapay-zeka': 'photos', 'medya-laboratuvari': 'media', olcme: 'assessment', 'saha-raporu': 'reports',
    'taktik-rehberi': 'guide', 'zarar-kontrolu': 'recovery'
  };
  function updateNavigation() {
    const hash = location.hash.slice(1);
    const detailRoute = hash.startsWith('ders-') ? 'lessons' : hash.startsWith('video-') ? 'videos' : hash.startsWith('taktik-') ? 'guide' : 'home';
    const section = routeGroups[hash] || detailRoute;
    document.body.dataset.section = section;
    document.getElementById('practice-screen')?.setAttribute('aria-labelledby', section === 'inspector' ? 'inspector-title' : hash === 'laboratuvar' ? 'lab-title' : 'practice-title');
    if (section !== 'videos') videos.forEach(pauseVideo);
    if (section !== 'chat') window.TOD_CHAT_GUIDE?.clearConversation();
  }
  window.addEventListener('hashchange', updateNavigation);
  updateNavigation();

  const status = document.getElementById('offline-status');
  function updateOnlineStatus() {
    if (!status) return;
    status.textContent = navigator.onLine
      ? 'Çevrimiçi · Eğitim araçları çevrimdışı da açılabilir.'
      : 'Çevrimdışı · Oyunlar ve alıştırmalar kullanılabilir. Testler için bağlantı gerekir.';
  }
  window.addEventListener('online', updateOnlineStatus);
  window.addEventListener('offline', updateOnlineStatus);
  updateOnlineStatus();
  if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost' || location.hostname === '127.0.0.1')) {
    window.addEventListener('load', () => navigator.serviceWorker.register('service-worker.js').catch(() => {}));
  }
})();
