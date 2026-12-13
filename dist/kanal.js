// Kanal akışı kullanılamadığında ve statik önizlemede gösterilecek seçki.
(() => {
  'use strict';
  const channel = document.querySelector('#videos-screen .channel');
  if (!channel) return;
  const fallback = [
    ['rXSOrJGp-Wk', 'IBAN kiralama tuzağı nasıl işler? İki öğrenci, tek havale'],
    ['JIJHVg7aUHI', 'Bu ekstreyi açar mıydınız? Sahte banka e-postası'],
    ['rQZWrO8-iFE', 'Şifre yazmadan giriş nasıl çalışır? | Geçiş anahtarı'],
    ['zEPt3jC-Vfs', 'WhatsApp hesabınızı nasıl korursunuz? | 2. Bölüm'],
    ['AA2bPymSd7U', 'WhatsApp hesabı nasıl ele geçirildi? | 1. Bölüm'],
    ['J80JbHj3wsE', 'Polis olduğunu söyleyen ararsa'],
    ['14ArxVK3SV4', 'Okul ödemesi gerçek mi?'],
    ['_8SJLURv9VA', 'Arkadaşınız mı gönderdi?'],
    ['9FUD9I0aakk', 'Resmî mağazadan indirdim. Güvenli mi?'],
    ['hA3_0N9jPok', 'Tanıdık sesle para isteğini nasıl doğrularız?', 'ileri-yas-ludo'],
    ['zN1km9-Y7xU', 'Okul adına acil ödeme mesajı geldiyse', 'ebeveynler-ludo'],
    ['IQLLkXuFb3c', 'Arkadaşın kod isterse ne yapmalısın?', 'gencler-ludo'],
    ['I4lf7nsBsdE', 'Tanıdık sesle gelen sahte aramaya dikkat', 'tanidik-ses'],
    ['ImBLmEm7HTQ', 'Yapay zekâyla üretilen sahte videolara dikkat', 'sahte-video'],
    ['BkNOpjfytkg', 'Güvenli Dijital Toplum nedir?', 'tanitim']
  ].map(([id, title, local]) => ({id, title, local, short: !['BkNOpjfytkg','rXSOrJGp-Wk'].includes(id)}));
  const get = id => document.getElementById('channel-' + id);
  const list = get('list');
  const stage = get('stage');
  const heading = get('title');
  const archive = get('local');
  const watch = get('watch');
  const source = 'api/kanal.php';
  const localVideos = document.querySelectorAll('#videos-screen video');
  const isLibrary = () => location.hash === '#egitim-videolari';
  let selected, activeFrame, lastCheck = 0, requested = false, picked = false;
  let feedIds = new Set();

  function element(tag, css, label) {
    const node = document.createElement(tag);
    node.className = css;
    if (label) node.textContent = label;
    return node;
  }
  // Yalnızca kaydırma alanında görünen küçük kapakları iste.
  const covers = typeof IntersectionObserver === 'function' ? new IntersectionObserver(entries => {
    for (const {target, isIntersecting} of entries) {
      if (isIntersecting) {
        target.src = target.dataset.source;
        covers.unobserve(target);
      }
    }
  }, { root:list, rootMargin:'40px' }) : null;
  function cover(id, container) {
    if (!feedIds.has(id)) return;
    const image = element('img', 'channel-image');
    image.alt = '';
    image.loading = 'lazy';
    image.decoding = 'async';
    image.addEventListener('load', () => image.classList.add('loaded'));
    image.addEventListener('error', () => image.remove());
    image.dataset.source = source + '?kapak=' + id;
    container.append(image);
    if (covers && container.classList.contains('channel-thumb')) covers.observe(image);
    else image.src = image.dataset.source;
  }
  function preview() {
    activeFrame = null;
    stage.classList.remove('playing');
    const button = element('button', 'channel-preview');
    button.type = 'button';
    button.setAttribute('aria-label', 'YouTube ile oynat · ' + selected.title);
    const fallbackTitle = element('span', 'channel-preview-title', selected.title.split(' | ')[0]);
    button.append(fallbackTitle);
    cover(selected.id, button);
    const play = element('span', 'channel-play', 'YouTube ile oynat');
    button.append(play);
    button.addEventListener('click', () => playSelection(true));
    stage.replaceChildren(button);
  }
  function choose(item) {
    selected = item;
    heading.textContent = item.title;
    const topic = {'tanidik-ses':'yapay-ses','sahte-video':'yapay-ses','ebeveynler-ludo':'oltalama'}[item.local] || 'video';
    window.TOD_LEVEL?.reflect(get('activity'),topic,item.id,item.title);
    watch.href = 'https://www.youtube.com/watch?v=' + item.id;
    archive.hidden = !item.local;
    if (item.local) archive.href = '#video-' + item.local;
    else archive.removeAttribute('href');
    for (const button of list.querySelectorAll('button')) {
      button.setAttribute('aria-current', String(button.dataset.clip === item.id));
    }
    preview();
  }
  function playSelection(focus) {
    picked = true;
    for (const video of localVideos) if (!video.paused) video.pause();
    const frame = document.createElement('iframe');
    frame.title = 'YouTube · ' + selected.title;
    frame.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
    frame.allowFullscreen = true;
    frame.referrerPolicy = 'strict-origin-when-cross-origin';
    frame.src = 'https://www.youtube-nocookie.com/embed/' + selected.id + '?autoplay=1&playsinline=1&rel=0&hl=tr';
    stage.classList.toggle('portrait', selected.short);
    stage.classList.add('playing');
    activeFrame = frame;
    stage.replaceChildren(frame);
    if (focus) frame.focus({preventScroll:true});
    if (stage.getBoundingClientRect().top < 75) stage.scrollIntoView({block:'start'});
  }
  function populate(items) {
    covers?.disconnect();
    const rows = document.createDocumentFragment();
    items.forEach((item, i) => {
      const row = document.createElement('li');
      const button = element('button', 'channel-row');
      button.type = 'button';
      button.dataset.clip = item.id;
      button.setAttribute('aria-label', 'YouTube ile oynat · ' + item.title);
      const thumb = element('span', 'channel-thumb', String(i + 1).padStart(2,'0'));
      thumb.setAttribute('aria-hidden','true');
      cover(item.id, thumb);
      button.append(thumb, element('span', 'channel-name', item.title));
      button.addEventListener('click', () => {
        choose(item);
        playSelection(false);
      });
      row.append(button);
      rows.append(row);
    });
    list.replaceChildren(rows);
    get('count').textContent = items.length + ' video';
    choose(items[0]);
  }
  function clean(data) {
    if (!Array.isArray(data)) return [];
    const out = new Map();
    for (const entry of data.slice(0,15)) {
      if (typeof entry?.id !== 'string' || !/^[\w-]{11}$/.test(entry.id) || typeof entry.title !== 'string') continue;
      const title = entry.title.replace(/\s*(?:#shorts|\| Siber Gündem, Günlük Hayat)\s*$/i,'').trim().slice(0,180);
      if (title) out.set(entry.id, {id:entry.id, title, short:entry.short === true, local:fallback.find(f=>f.id === entry.id)?.local});
    }
    return [...out.values()];
  }
  async function refresh() {
    if (!isLibrary() || requested || Date.now() - lastCheck < 900000 || location.protocol === 'file:') return;
    requested = true;
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 9500);
    try {
      const response = await fetch(source, {cache:'no-store', credentials:'omit', signal:controller.signal});
      if (!response.ok) return;
      const fresh = clean(await response.json());
      if (!fresh.length || !isLibrary() || picked || channel.contains(document.activeElement)) return;
      feedIds = new Set(fresh.map(item => item.id));
      populate(fresh);
      lastCheck = Date.now();
    } catch {
      // Kayıtlı seçki ve yerel arşiv ağ hatalarında da kullanılabilir.
    } finally {
      clearTimeout(timeout);
      requested = false;
    }
  }
  function route() {
    if (!isLibrary()) {
      if (activeFrame) preview();
      picked = false;
      return;
    }
    refresh();
  }
  // Korunan eski bağlantılar ve yerel dil seçenekleri de aynı oynatıcıya ulaşır.
  for (const item of fallback.filter(entry => entry.local)) {
    const card = document.getElementById('video-' + item.local);
    const copy = card?.querySelector('.video-copy');
    if (!copy) continue;
    const button = element('button', 'channel-alternate', 'YouTube ile burada oynat');
    button.type = 'button';
    button.addEventListener('click', () => {
      choose(item);
      playSelection(true);
      stage.scrollIntoView({block:'start'});
    });
    const oldLink = copy.querySelector('a[href^="https://youtube.com/shorts/"]');
    if (oldLink) oldLink.replaceWith(button);
    else copy.querySelector('.video-transcript')?.before(button);
  }
  for (const video of localVideos) {
    const card = video.closest('.video-card');
    video.addEventListener('play', () => { if (activeFrame) preview(); });
    video.addEventListener('ended', () => {
      if (!card || !window.TOD_LEVEL) return;
      const activity = card.querySelector('.archive-activity') || element('div','archive-activity');
      card.querySelector('.video-copy').append(activity);
      const item = fallback.find(entry=>'video-'+entry.local === card.id);
      window.TOD_LEVEL.reflect(activity,'video',item?.id || card.id,card.querySelector('h2,h3')?.textContent || 'Video');
    });
  }
  window.addEventListener('hashchange', route);
  window.addEventListener('online', refresh);
  window.addEventListener('pagehide', () => { if (activeFrame) preview(); });
  populate(fallback);
  route();
})();
