(function () {
  'use strict';
  const menu = document.getElementById('menu-button');
  const sidebar = document.getElementById('site-sidebar');
  const scrim = document.getElementById('sidebar-scrim');
  const navLinks = [...document.querySelectorAll('[data-site-nav]')];
  const bottomLinks = [...document.querySelectorAll('[data-bottom-group]')];
  const mobileNavigation = window.matchMedia('(max-width:900px)');
  const currentSectionLabel = document.getElementById('current-section-label');
  const videos = [...document.querySelectorAll('#videos-screen video')];
  const pauseVideo = (video) => { if (video && !video.paused) video.pause(); };
  function setMenu(open) {
    document.body.classList.toggle('menu-open', open);
    menu.setAttribute('aria-expanded', String(open));
    menu.setAttribute('aria-label', open ? 'Menüyü kapat' : 'Menüyü aç');
    scrim.hidden = !open;
  }
  menu.addEventListener('click', () => {
    const open = menu.getAttribute('aria-expanded') !== 'true';
    setMenu(open);
    if (open) sidebar.querySelector('a').focus();
  });
  scrim.addEventListener('click', () => { setMenu(false); menu.focus(); });
  mobileNavigation.addEventListener('change', () => { setMenu(false); updateNavigation(); });
  document.addEventListener('keydown', (event) => {
    if (event.key !== 'Escape') return;
    if (menu.getAttribute('aria-expanded') === 'true') { setMenu(false); menu.focus(); }
  });

  const routeGroups = {
    'ana-sayfa': 'home', baslangic: 'home', oneriler: 'home', icerikler: 'home', ozellikler: 'home', 'nasil-calisir': 'home', main: 'home',
    kategoriler: 'games', 'tekrar-turu': 'review', pratik: 'practice', laboratuvar: 'practice',
    'karar-simulatoru': 'decision', 'baglanti-incele': 'inspector',
    'inceleme-araclari': 'tools', 'mesaj-incele': 'message', 'rehber-asistani': 'chat', 'ogrenme-yolu': 'path', 'kisa-dersler': 'lessons',
    'egitim-videolari': 'videos', 'dijital-oyun-secimi': 'gameguide', 'ses-atolyesi': 'listen', 'hangisi-yapay-zeka': 'photos', 'medya-laboratuvari': 'media', olcme: 'assessment', 'saha-raporu': 'reports',
    'taktik-rehberi': 'guide', 'zarar-kontrolu': 'recovery'
  };
  const navigationGroups = {
    path: 'learn', lessons: 'learn', videos: 'learn', gameguide: 'learn', guide: 'learn',
    games: 'practice', decision: 'practice', practice: 'practice', listen: 'practice', photos: 'practice', media: 'practice', review: 'practice',
    tools: 'analyze', message: 'analyze', inspector: 'analyze', chat: 'analyze', recovery: 'analyze',
    assessment: 'measure', reports: 'measure'
  };
  const sectionLabels = {
    home: 'Ana sayfa', path: 'Öğrenme yolu', lessons: 'Kısa dersler', videos: 'Eğitim videoları',
    gameguide: 'Çocuğunuzun oyunları (yaş işaretleri)', guide: 'Dolandırıcılık yöntemleri',
    games: 'Başlangıç turu', decision: 'Karar provası', practice: 'Yanlış kararın sonucu',
    listen: 'Ses atölyesi', photos: 'Fotoğraf atölyesi', media: 'Video ve ses doğrulama', review: 'Eksiklerimi tekrar et', message: 'Mesajı incele', tools: 'İnceleme araçları',
    inspector: 'Bağlantı veya QR kodu incele', chat: 'Sorumu sor', recovery: 'Bir şey yaptım, ne olacak?',
    assessment: 'Ön test / Son test', reports: 'Toplu sonuç raporu'
  };
  function updateNavigation() {
    const hash = location.hash.slice(1);
    const detailRoute = hash.startsWith('ders-') ? 'lessons' : hash.startsWith('video-') ? 'videos' : hash.startsWith('taktik-') ? 'guide' : 'home';
    const section = routeGroups[hash] || detailRoute;
    document.body.dataset.section = section;
    document.getElementById('practice-screen')?.setAttribute('aria-labelledby', section === 'inspector' ? 'inspector-title' : 'practice-title');
    const activeGroup = navigationGroups[section];
    [...navLinks, ...bottomLinks].forEach((link) => {
      if ((link.dataset.siteNav || link.dataset.bottomGroup) === activeGroup) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
    currentSectionLabel.textContent = sectionLabels[section];
    if (section !== 'videos') videos.forEach(pauseVideo);
    if (section !== 'chat') window.TOD_CHAT_GUIDE?.clearConversation();
    setMenu(false);
  }
  sidebar.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => setMenu(false)));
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
      : 'Çevrimdışı · Oyun, simülasyon ve test kullanılabilir.';
  }
  window.addEventListener('online', updateOnlineStatus);
  window.addEventListener('offline', updateOnlineStatus);
  updateOnlineStatus();
  if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost' || location.hostname === '127.0.0.1')) {
    window.addEventListener('load', () => navigator.serviceWorker.register('service-worker.js').catch(() => {}));
  }
})();
