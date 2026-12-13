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
    kategoriler: 'games', 'tekrar-turu': 'review', pratik: 'practice', laboratuvar: 'practice',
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
    document.getElementById('practice-screen')?.setAttribute('aria-labelledby', section === 'inspector' ? 'inspector-title' : 'practice-title');
    if (section !== 'videos') videos.forEach(pauseVideo);
    if (section !== 'chat') window.TOD_CHAT_GUIDE?.clearConversation();
  }
  window.addEventListener('hashchange', updateNavigation);
  updateNavigation();

  const filterButtons = [...document.querySelectorAll('[data-video-filter]')];
  const cards = [...document.querySelectorAll('[data-video-group]')];
  filterButtons.forEach((button) => button.addEventListener('click', () => {
    const filter = button.dataset.videoFilter;
    filterButtons.forEach((item) => item.setAttribute('aria-pressed', String(item === button)));
    cards.forEach((card) => {
      const matches = filter === 'all' || card.dataset.videoGroup.split(' ').includes(filter);
      card.hidden = !matches;
      if (!matches) pauseVideo(card.querySelector('video'));
    });
  }));

  videos.forEach((video) => {
    const frame = video.parentElement;
    const source = video.querySelector('source');
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'video-play-button';
    button.textContent = 'Videoyu oynat';
    frame.append(button);

    const errorNotice = document.createElement('p');
    errorNotice.className = 'video-playback-error';
    errorNotice.hidden = true;
    const errorMessage = document.createElement('span');
    errorMessage.setAttribute('role', 'status');
    const file = document.createElement('a');
    file.href = source.src;
    file.target = '_blank';
    file.rel = 'noopener';
    file.textContent = 'Video dosyasını aç';
    errorNotice.append(errorMessage, ' ', file);
    frame.after(errorNotice);

    function playbackError() {
      button.hidden = false;
      button.textContent = 'Yeniden dene';
      errorNotice.hidden = false;
      errorMessage.textContent = 'Video yüklenemedi.';
    }

    button.addEventListener('click', async () => {
      if (button.getAttribute('aria-disabled') === 'true') return;
      const needsReload = !errorNotice.hidden;
      errorNotice.hidden = true;
      button.setAttribute('aria-disabled', 'true');
      button.textContent = 'Yükleniyor…';
      if (needsReload) video.load();
      try {
        await video.play();
      } catch (error) {
        if (error.name !== 'AbortError') playbackError();
      } finally {
        button.removeAttribute('aria-disabled');
        button.textContent = errorNotice.hidden ? 'Videoyu oynat' : 'Yeniden dene';
      }
    });
    video.addEventListener('play', () => videos.forEach((other) => { if (other !== video) pauseVideo(other); }));
    video.addEventListener('playing', () => {
      if (document.activeElement === button) video.focus({ preventScroll: true });
      button.hidden = true;
      errorNotice.hidden = true;
    });
    video.addEventListener('pause', () => { button.hidden = false; });
    video.addEventListener('ended', () => { button.hidden = false; });
    video.addEventListener('error', playbackError);
    source.addEventListener('error', playbackError);
  });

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
