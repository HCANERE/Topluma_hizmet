(function () {
  'use strict';
  const menu = document.getElementById('menu-button');
  const sidebar = document.getElementById('site-sidebar');
  const scrim = document.getElementById('sidebar-scrim');
  const navLinks = [...document.querySelectorAll('[data-site-nav]')];
  const navGroups = [...document.querySelectorAll('[data-nav-group]')];
  const bottomLinks = [...document.querySelectorAll('[data-bottom-group]')];
  const mobileNavigation = window.matchMedia('(max-width:900px)');
  const currentSectionLabel = document.getElementById('current-section-label');
  const videos = [...document.querySelectorAll('#videos-screen video')];
  function setMenu(open) {
    document.body.classList.toggle('menu-open', open);
    menu.setAttribute('aria-expanded', String(open));
    menu.setAttribute('aria-label', open ? 'Menüyü kapat' : 'Menüyü aç');
    scrim.hidden = !open;
    if (open) navGroups.find((group) => group.classList.contains('nav-group-active'))?.setAttribute('open', '');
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
    if (menu.getAttribute('aria-expanded') === 'true') { setMenu(false); menu.focus(); return; }
    const openGroup = navGroups.find((group) => group.open);
    if (openGroup && !mobileNavigation.matches) { openGroup.open = false; openGroup.querySelector('summary').focus(); }
  });
  navGroups.forEach((group) => group.addEventListener('toggle', () => {
    if (group.open && !mobileNavigation.matches) navGroups.forEach((other) => { if (other !== group) other.open = false; });
  }));
  document.addEventListener('click', (event) => {
    if (!mobileNavigation.matches && !sidebar.contains(event.target)) navGroups.forEach((group) => { group.open = false; });
  });

  const routeGroups = {
    'ana-sayfa': 'home', ozellikler: 'home', 'nasil-calisir': 'home', main: 'home',
    kategoriler: 'games', 'tekrar-turu': 'review', pratik: 'practice', laboratuvar: 'practice',
    'karar-simulatoru': 'decision', 'baglanti-incele': 'inspector',
    'mesaj-incele': 'message', 'rehber-asistani': 'chat', 'ogrenme-yolu': 'path', 'kisa-dersler': 'lessons',
    'egitim-videolari': 'videos', 'dijital-oyun-secimi': 'gameguide', 'medya-laboratuvari': 'media', olcme: 'assessment', 'saha-raporu': 'reports',
    'taktik-rehberi': 'guide', 'zarar-kontrolu': 'recovery'
  };
  const navigationGroups = {
    path: 'learn', lessons: 'learn', videos: 'learn', gameguide: 'learn', guide: 'learn',
    games: 'practice', decision: 'practice', practice: 'practice', media: 'practice', review: 'practice',
    message: 'analyze', inspector: 'analyze', chat: 'analyze', recovery: 'analyze',
    assessment: 'measure', reports: 'measure'
  };
  const sectionLabels = {
    home: 'Ana sayfa', path: 'Öğrenme yolu', lessons: 'Kısa dersler', videos: 'Eğitim videoları', gameguide: 'Dijital oyun seçimi', guide: 'Taktik rehberi',
    games: 'Soru oyunları', decision: 'Karar simülatörü', practice: 'Tuzak laboratuvarı',
    media: 'Medya doğrulama', review: 'Kısa tekrar', message: 'Mesaj inceleme',
    inspector: 'Bağlantı ve QR', chat: 'Dijital güvenlik rehberi', recovery: 'Şimdi ne yapacağım?',
    assessment: 'Ön test / Son test', reports: 'Saha raporu'
  };
  function updateNavigation() {
    const hash = location.hash.slice(1);
    const section = routeGroups[hash] || (hash.startsWith('taktik-') ? 'guide' : 'home');
    document.body.dataset.section = section;
    document.getElementById('practice-screen')?.setAttribute('aria-labelledby', section === 'inspector' ? 'inspector-title' : 'practice-title');
    navLinks.forEach((link) => {
      if (link.dataset.siteNav === section) link.setAttribute('aria-current', 'page');
      else link.removeAttribute('aria-current');
    });
    const activeGroup = navigationGroups[section] || 'learn';
    const bottomGroup = section === 'home' ? 'home' : activeGroup;
    bottomLinks.forEach((link) => {
      if (link.dataset.bottomGroup === bottomGroup) link.setAttribute('aria-current', 'page');
      else link.removeAttribute('aria-current');
    });
    navGroups.forEach((group) => {
      const active = group.dataset.navGroup === activeGroup;
      group.classList.toggle('nav-group-active', active);
      group.open = mobileNavigation.matches && active;
    });
    currentSectionLabel.textContent = sectionLabels[section];
    if (section !== 'videos') videos.forEach((video) => video.pause());
    if (section !== 'chat') window.TOD_CHAT_GUIDE?.clearConversation();
    setMenu(false);
  }
  navLinks.forEach((link) => link.addEventListener('click', () => {
    setMenu(false);
    if (!mobileNavigation.matches) navGroups.forEach((group) => { group.open = false; });
  }));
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
      if (!matches) card.querySelector('video')?.pause();
    });
  }));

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
