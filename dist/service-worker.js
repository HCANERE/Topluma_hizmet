const CACHE = 'tod-training-v65';
const CORE = [
  'etkinlik.js?v=65','atolye.js?v=65','gelisim.js?v=65','gelisim.css?v=65',
  'cihaz.js?v=65', 'profil.js?v=65', 'profil.css?v=60', 'media/profil-rota.svg',
  './', 'index.html', 'style.css', 'practice.css', 'laboratuvar.css?v=57', 'portal.css?v=16', 'portal.css?v=17', 'stitch-theme.css?v=1', 'lessons.css?v=55', 'onboarding.css?v=53', 'favicon.svg', 'manifest.webmanifest',
  'mesaj-inceleme.html', 'baglanti-inceleme.html', 'acil-yardim.html', 'hakkinda.html', 'gizlilik.html', 'egitim-oyunlari.html', 'saha-oturumu.html',
  'ogrenme/sahte-mesaj.html', 'ogrenme/baglanti-kontrolu.html', 'ogrenme/sahte-arama.html', 'ogrenme/dogrulama.html', 'ogrenme/hata-sonrasi.html',
  'public-pages.css?v=5', 'public-actions.js?v=2', 'site-theme.css?v=53',
  'fonts/plus-jakarta-sans-latin.woff2', 'fonts/plus-jakarta-sans-latin-ext.woff2',
  'zorluk.js?v=51', 'zorluk.css?v=51', 'data.js?v=47', 'extra-scenarios.js?v=46', 'app.js?v=65', 'lab-scenarios.js?v=57', 'practice.js?v=60', 'url-inspector.js?v=65',
  'decision-data.js?v=46', 'decision.js?v=60', 'report-merge.js?v=3', 'message-analyzer.js?v=2', 'image-ocr.js', 'learning-path.js?v=64', 'learning-path.css?v=54', 'lessons-data.js?v=50', 'lessons.js?v=65', 'guest-progress.js?v=60',
  'chatbot-data.js', 'chatbot.js?v=65', 'media-lab.js?v=51', 'portal.js?v=60', 'navigation.css?v=60', 'navigation.js?v=52', 'video-data.js?v=56', 'kanal.js?v=65', 'kanal.css?v=56', 'onboarding-data.js?v=53', 'onboarding.js?v=53',
  'fotograf-atolyesi.css?v=49', 'fotograf-verileri.js?v=49', 'fotograf-atolyesi.js?v=60',
  'media/bakis-01a.jpg', 'media/bakis-01c.jpg', 'media/bakis-02a.jpg', 'media/bakis-02f.jpg', 'media/bakis-03b.jpg', 'media/bakis-03d.jpg',
  'ses-atolyesi.css?v=50', 'ses-verileri.js?v=50', 'ses-dalgalari.js?v=50', 'ses-atolyesi.js?v=60',
  'media/duy-m7.mp3', 'media/duy-n2.mp3', 'media/duy-h4.mp3', 'media/duy-c9.mp3',
  'media/duy-p3.mp3', 'media/duy-s8.mp3', 'media/duy-f6.mp3', 'media/duy-r1.mp3',
  'vendor/jsQR.js', 'vendor/public_suffix_list.dat',
  'media/poster-wide.svg', 'media/poster-portrait.svg', 'media/stitch-shield.svg', 'media/lesson-art.svg',
  'egitim-oyunlari.css?v=2', 'egitim-oyunlari.js?v=65', 'saha-oturumu.js?v=61', 'olcum.js?v=65', 'olcum.css?v=64', 'saha-ozeti.json?v=1', 'itibar-sorgu.json?v=1',
  'oyun-inbox.json?v=46', 'oyun-link.json?v=46', 'oyun-audio.json?v=46', 'oyun-news.json?v=46',
  'oyun-profile.json?v=46', 'oyun-order.json?v=46', 'oyun-fast.json?v=46'
];

self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(CACHE)
    .then((cache) => cache.addAll(CORE.map((path) => new Request(path, { cache: 'reload' }))))
    .then(() => self.skipWaiting()));
});
self.addEventListener('activate', (event) => {
  event.waitUntil(caches.keys().then((names) => Promise.all(names.filter((name) => name.startsWith('tod-training-') && name !== CACHE).map((name) => caches.delete(name)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', (event) => {
  const request = event.request;
  const url = new URL(request.url);
  if (request.method !== 'GET' || url.origin !== self.location.origin || /\/media\/.*\.(?:mp4|vtt)$/.test(url.pathname) || request.headers.has('range')) return;
  if (url.pathname.endsWith('/panel.php') || url.pathname.endsWith('/api/olcum.php')) return;
  if (request.mode === 'navigate') {
    event.respondWith(fetch(request, { cache: 'no-cache' }).catch(async () => {
      const cache = await caches.open(CACHE);
      return (await cache.match(request, { ignoreSearch: true })) || cache.match('./');
    }));
    return;
  }
  if (url.pathname.endsWith('/api/kanal.php')) return;
  if (url.pathname.endsWith('/saha-formlari.json') || url.pathname.endsWith('/saha-v43.json')) return;
  if (['saha-ozeti.json', 'itibar-sorgu.json'].some((file) => url.pathname.endsWith('/' + file))) {
    event.respondWith(fetch(request).catch(() => caches.match(request)));
    return;
  }
  if (url.pathname.includes('/vendor/ocr/')) {
    event.respondWith(caches.open(CACHE).then(async (cache) => {
      const cached = await cache.match(request);
      if (cached) return cached;
      const response = await fetch(request);
      if (response.ok) await cache.put(request, response.clone());
      return response;
    }));
    return;
  }
  event.respondWith(caches.open(CACHE).then(cache => cache.match(request)).then((cached) => cached || fetch(request)));
});
