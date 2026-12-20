// Kanal yayınları ve altyazılı site arşivi için ortak video oynatıcı.
(() => {
  'use strict';
  const channel = document.querySelector('#videos-screen .channel');
  if (!channel) return;
  const {fallback, topics, workshops} = window.TOD_VIDEO_DATA;
  const lessons = new Map(window.TOD_LESSONS.map(lesson => [lesson.id,lesson]));
  const questions = new Map(Object.values(window.TOD_DATA).flatMap(group => group.questions).map(q=>[q.id,q]));
  const get = key => document.getElementById('channel-' + key);
  const stage = get('stage'), view = get('view'), list = get('list');
  const grid = document.querySelector('#videos-screen .video-grid');
  const cards = [...grid.querySelectorAll('.video-card')];
  const filters = [...document.querySelectorAll('[data-video-filter]')];
  const source = get('source'), search = get('search');
  const archive = get('archive');
  const api = 'api/kanal.php';
  let audience = 'all', catalog = [], selected = null, frame = null;
  let lastCheck = 0, pending = false, rowMap = new Map(), loadingTimer;
  const isLibrary = () => location.hash === '#egitim-videolari' || location.hash.startsWith('#video-');
  const normalize = text => text.toLocaleLowerCase('tr').replace(/ı/g,'i').normalize('NFD').replace(/[\u0300-\u036f]/g,'');
  const time = seconds => Math.floor(seconds/60) + ':' + String(Math.floor(seconds%60)).padStart(2,'0');
  function element(tag, css, label) {
    const node = document.createElement(tag);
    node.className = css;
    if (label) node.textContent = label;
    return node;
  }
  function artwork(topic) {
    const svg = document.createElementNS('http://www.w3.org/2000/svg','svg');
    const use = document.createElementNS(svg.namespaceURI,'use');
    svg.setAttribute('viewBox','77 0 246 158');
    svg.setAttribute('aria-hidden','true');
    svg.setAttribute('class','workshop-image');
    svg.dataset.topic = topic;
    use.setAttribute('href','media/lesson-art.svg#'+topic);
    use.setAttribute('width','400');
    use.setAttribute('height','158');
    svg.append(use);
    return svg;
  }
  function describe(entry, card) {
    const key = card ? card.id.slice(6) : entry.id;
    const {topic, label, question, seconds, group} = topics[key] || {
      topic:'library', label:'Siber gündem', group:'genel',
      question:'Bu örnekte dikkat etmeniz gereken ilk işaret hangisi?'
    };
    const title = card ? card.querySelector('.video-copy h2').textContent : entry.title;
    const video = card?.querySelector('video');
    const route = card ? '#'+card.id : '#video-yt-'+entry.id;
    const groups = (card?.dataset.videoGroup || group).split(' ');
    const text = [...(card?.querySelectorAll('.video-copy p') || [])].map(p=>p.lastElementChild?.textContent || p.textContent).join(' ');
    const headline = normalize([title, label, entry?.title].join(' '));
    const keywords = headline + ' ' + normalize(text);
    return {key, route, topic, label, title, question, seconds, headline, group:groups, card, video, keywords, id:entry?.id, short:entry?.short};
  }
  function library(feed) {
    const entries = [];
    const used = new Set();
    for (const item of feed) {
      const card = item.local && cards.find(c => c.id === 'video-'+item.local);
      entries.push(describe(item,card));
      if (card) used.add(card.id);
    }
    for (const card of cards) {
      if (used.has(card.id)) continue;
      entries.push(describe(fallback.find(f=>'video-'+f.local === card.id),card));
    }
    return entries;
  }

  // Keep the original video nodes (including their tracks and transcript) for deep links.
  const links = view.querySelector('.channel-links');
  links.after(grid);
  const notice = element('p','cinema-failure');
  notice.setAttribute('role','status');
  stage.after(notice);
  const policy = get('policy');
  const localNote = element('span','cinema-caption','6 dilde altyazı · Türkçe metin');
  policy.after(localNote);
  // Only the current embedded player may report playback. No API code runs in the parent site.
  let playerListener;
  function watch(frameNode,ref) {
    if(!window.TOD_ACTIVITY?.enabled())return;
    const origin='https://www.youtube-nocookie.com';
    playerListener=e=>{
      if(e.source!==frameNode.contentWindow||frameNode!==frame||e.origin!==origin)return;
      let message;
      try{message=JSON.parse(e.data)}catch{return}
      const state=message?.event==='onStateChange'?message.info:message?.info?.playerState;
      if(state===1)window.TOD_ACTIVITY.start('video',ref);
      if([0,2,3,5].includes(state))window.TOD_ACTIVITY.stop('video');
      if(state===0)window.TOD_ACTIVITY.finish('video',ref);
    };
    window.addEventListener('message',playerListener);
    frameNode.addEventListener('load',()=>{
      frameNode.contentWindow?.postMessage(JSON.stringify({event:'listening',id:ref}),origin);
      frameNode.contentWindow?.postMessage(JSON.stringify({event:'command',func:'addEventListener',args:['onStateChange']}),origin);
    });
  }
  function stop() {
    if(playerListener)window.removeEventListener('message',playerListener);
    window.TOD_ACTIVITY?.stop('video');
    clearTimeout(loadingTimer);
    if (frame) frame.remove();
    frame = null;
    selected?.video?.pause();
    view.removeAttribute('data-playing');
    stage.replaceChildren();
    stage.hidden = false;
    notice.replaceChildren();
    get('stop').hidden = true;
    get('review').open = false;
  }
  function sourceLinks(youtube) {
    get('watch').hidden = !selected.id;
    if (selected.id) get('watch').href = 'https://www.youtube.com/watch?v='+selected.id;
    else get('watch').removeAttribute('href');
    policy.hidden = !youtube;
    localNote.hidden = youtube;
    get('alt').hidden = !selected.id || !selected.card;
    get('alt').textContent = youtube ? 'Sitede oynat' : 'YouTube ile oynat';
    get('stop').hidden = !youtube || !frame;
  }
  function failLocal(item) {
    if (selected?.route !== item.route || view.dataset.playing !== 'local') return;
    preview();
    const link = element('a','','Dosyayı aç ↗');
    link.href = item.video.querySelector('source').src;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    notice.append('Video açılamadı. Aşağıdan Türkçe metni okuyabilir veya tekrar deneyebilirsiniz. ',link);
  }
  function startLocal(at) {
    if (!selected?.video) return;
    const item = selected;
    const video = item.video;
    const retry = notice.hasChildNodes();
    if (frame) frame.remove();
    frame = null;
    notice.replaceChildren();
    stage.replaceChildren();
    stage.hidden = true;
    view.dataset.playing = 'local';
    sourceLinks(false);
    // A <source> that fails can leave play() pending forever in Chromium.
    // Set the same URL directly after the visitor asks to play, preserving the tracks.
    if (!video.hasAttribute('src')) video.src = video.querySelector('source').src;
    else if (retry || video.error) video.load();
    if (at === undefined && !video.currentTime) {
      const saved = window.TOD_DEVICE?.read('tod-device-videos-v1',{})?.[item.route.slice(1)]?.sec;
      if (Number.isSafeInteger(saved) && saved > 0 && (!video.duration || saved < video.duration)) at = saved;
    }
    if (at !== undefined) video.currentTime = at;
    clearTimeout(loadingTimer);
    loadingTimer = setTimeout(()=>{
      if (view.dataset.playing !== 'local' || selected !== item || video.readyState >= 2) return;
      notice.textContent = 'Video hâlâ yükleniyor. Beklerken Türkçe metni okuyabilirsiniz.';
    },9000);
    video.play().catch(err=>{ if (err.name !== 'AbortError') failLocal(item); });
    video.focus({preventScroll:true});
    showPlayer(false);
  }
  function startYouTube() {
    if (!selected?.id) return;
    selected.video?.pause();
    notice.replaceChildren();
    frame = document.createElement('iframe');
    frame.title = 'YouTube · '+selected.title;
    frame.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
    frame.allowFullscreen = true;
    frame.referrerPolicy = 'strict-origin-when-cross-origin';
    frame.src = 'https://www.youtube-nocookie.com/embed/'+selected.id+'?autoplay=1&playsinline=1&rel=0&hl=tr'+(window.TOD_ACTIVITY?.enabled()?'&enablejsapi=1&origin='+encodeURIComponent(location.origin):'');
    watch(frame,selected.route.slice(1));
    stage.hidden = false;
    stage.classList.toggle('portrait',!!selected.short);
    stage.replaceChildren(frame);
    view.dataset.playing = 'youtube';
    sourceLinks(true);
    frame.focus({preventScroll:true});
    showPlayer(false);
  }
  function preview() {
    if (frame || view.dataset.playing) stop();
    const item = selected;
    if (!item) return;
    const useYouTube = !item.video || (source.value === 'youtube' && !!item.id);
    sourceLinks(useYouTube);
    stage.classList.remove('portrait');
    const button = element('button','channel-preview');
    button.type = 'button';
    const action = useYouTube ? 'YouTube ile oynat' : 'Videoyu oynat';
    button.setAttribute('aria-label',action+' · '+item.title);
    const copy = element('span','film-copy');
    const title = element('span','film-title',item.title);
    const play = element('span','channel-play',action);
    copy.append(element('span','film-topic',item.label),title,play);
    const illustration = element('span','film-art');
    illustration.append(artwork(item.topic));
    button.append(copy,illustration);
    button.addEventListener('click',()=>useYouTube ? startYouTube() : startLocal());
    stage.replaceChildren(button);
  }
  get('alt').addEventListener('click',()=>policy.hidden ? startYouTube() : startLocal());
  get('stop').addEventListener('click',()=>{preview();stage.querySelector('button').focus();});

  function showPlayer(focus) {
    if (focus) view.focus({preventScroll:true});
    if (focus || view.getBoundingClientRect().top < 0 || view.getBoundingClientRect().top > innerHeight*.35) {
      view.scrollIntoView({block:'start',behavior:'instant'});
    }
  }
  function practiceCase(item) {
    const host = get('activity');
    const question = questions.get(topics[item.key]?.caseId);
    const levels = window.TOD_LEVEL;
    if (!question) {
      // A newly published film may not have an exercise assigned yet.
      levels.reflect(host,'video',item.id || item.key,item.title);
      return;
    }
    const caseBox = element('div','film-case');
    const status = element('div','film-answer');
    status.setAttribute('role','status');
    const group = element('div','film-options');
    group.setAttribute('role','group');
    group.setAttribute('aria-label','Bu durumda ne yaparsınız?');
    const hint = element('div','');
    const rating = element('div','');
    const reset = element('button','film-again','Tekrar deneyin');
    reset.type = 'button';
    function draw() {
      status.replaceChildren();
      rating.replaceChildren();
      group.replaceChildren();
      reset.hidden = true;
      hint.replaceChildren();
      levels.hint(hint,question.clues[0]);
      const level = levels.get();
      question.choices.forEach((choice,i)=>{
        const button = element('button','',choice);
        button.type = 'button';
        button.addEventListener('click',()=>{
          if (!reset.hidden) return;
          const correct = question.correct === i;
          reset.hidden = false;
          for (const option of group.children) option.setAttribute('aria-disabled','true');
          button.setAttribute('aria-pressed','true');
          status.append(element('strong','',correct ? '✓ Güvenli seçim' : 'Daha güvenli bir seçenek var'));
          if (!correct) status.append(element('p','',question.feedback[i]),
            element('p','safe-choice','Güvenli adım · '+question.choices[question.correct]));
          status.append(element('p','',question.explanation));
          rating.append(levels.feedback('read-'+(item.id || item.card.id),level,'video'));
          status.scrollIntoView({block:'nearest'});
        });
        group.append(button);
      });
    }
    reset.addEventListener('click',()=>{draw();group.firstChild.focus();});
    caseBox.append(element('strong','',question.topic+' · Kurgusal örnek'),element('p','',question.message));
    const picker = levels.picker('decision',draw);
    host.replaceChildren(picker,caseBox,element('h3','','Bu durumda ne yaparsınız?'),hint,group,status,reset,rating);
    draw();
  }

  function select(item) {
    stop();
    selected = item;
    for (const card of cards) card.hidden = card !== item?.card;
    if (!item) return;
    // Keep the playing film, controls, error and transcript inside the original anchor.
    (item.card || view).prepend(stage,notice,get('title'),links);
    get('title').textContent = item.title;
    get('question').textContent = item.question;
    const [href,label] = workshops[item.key] || (lessons.has(item.topic)
      ? ['#ders-'+item.topic,'İlgili ders'] : ['#kisa-dersler','Derslere göz at']);
    const practice = get('practice');
    practice.href = href;
    practice.textContent = label+' →';
    practice.setAttribute('aria-label',label+(href.startsWith('#ders-') ? ' · '+lessons.get(item.topic).title : ''));
    practiceCase(item);
    for (const [route,row] of rowMap) row.setAttribute('aria-current',String(route===item.route));
    preview();
  }

  // A transcript can be read without playing or contacting a media service.
  for (const card of cards) {
    const video = card.querySelector('video');
    const transcript = card.querySelector('.video-transcript');
    card.hidden = true;
    video.tabIndex = 0;
    const onError = () => { if (selected?.video === video) failLocal(selected); };
    video.addEventListener('error',onError);
    for(const event of ['pause','waiting','ended'])video.addEventListener(event,()=>{if(selected?.video===video)window.TOD_ACTIVITY?.stop('video')});
    video.addEventListener('playing',()=>{
      if (selected?.video !== video || view.dataset.playing !== 'local') { video.pause(); return; }
      window.TOD_ACTIVITY?.start('video',selected.route.slice(1));
      clearTimeout(loadingTimer);
      notice.replaceChildren();
    });
    const cues = [...transcript.querySelectorAll('p[data-start]')];
    for (const cue of cues) {
      const seconds = Number(cue.dataset.start);
      const button = element('button','cue-time',time(seconds));
      button.type = 'button';
      button.setAttribute('aria-label',time(seconds)+' konumundan oynat');
      button.addEventListener('click',()=>startLocal(seconds));
      cue.replaceChildren(button,element('span','',cue.textContent));
    }
    let last, lastSaved=0;
    video.addEventListener('timeupdate',()=>{
      if (selected?.video===video && view.dataset.playing==='local' && !video.ended && Math.abs(video.currentTime-lastSaved)>=4) {
        lastSaved=video.currentTime;
        window.TOD_DEVICE?.video(selected.route.slice(1), lastSaved);
      }
      const active = cues.findLast(cue=>Number(cue.dataset.start)<=video.currentTime);
      if (last !== active) {
        last?.removeAttribute('aria-current');
        active?.setAttribute('aria-current','true');
        last = active;
      }
    });
    video.addEventListener('ended',()=>{
      if (selected?.video === video && view.dataset.playing === 'local') {
        lastSaved=0;
        window.TOD_DEVICE?.video(selected.route.slice(1),0);
        window.TOD_DEVICE?.record('video',selected.route.slice(1));
        get('review').open = true;
      }
    });
  }

  function matches(item, words) {
    return (audience === 'all' || item.group.includes(audience)) &&
      (source.value === 'all' || (source.value === 'local' ? item.video : item.id)) &&
      words.every(word => item.keywords.includes(word));
  }
  function clear() {
    audience = 'all';
    source.value = 'all';
    search.value = '';
  }
  function jumpToList() {
    get('list-title').focus({preventScroll:true});
    get('list-title').scrollIntoView({block:'start',behavior:'instant'});
  }
  function render(target, force = false) {
    const words = normalize(search.value).split(/\s+/).filter(Boolean);
    const shown = catalog.filter(item => matches(item,words));
    const score = item=>words.reduce((n,word)=>n+Number(item.headline.includes(word)),0);
    if (words.length) shown.sort((a,b)=>score(b)-score(a));
    const items = document.createDocumentFragment();
    rowMap = new Map();
    for (const item of shown) {
      const row = element('li','');
      const link = element('a','channel-row');
      link.href = item.route;
      const thumb = element('span','channel-thumb');
      thumb.append(artwork(item.topic));
      // Use the site's proxy for a new film until it has a topic illustration.
      if (!topics[item.key] && item.id) {
        const image = element('img','');
        image.alt = '';
        image.loading = 'lazy';
        image.addEventListener('error',()=>image.remove());
        image.src = api+'?kapak='+item.id;
        thumb.append(image);
      }
      const text = element('span','channel-text');
      const meta = item.video && source.value !== 'youtube' ? time(item.seconds)+' · Altyazı ve metin' : item.short ? 'YouTube · Shorts' : 'YouTube';
      text.append(element('span','channel-name',item.title),element('small','',meta));
      link.append(thumb,text);
      link.addEventListener('click', e=>{
        if (e.ctrlKey || e.shiftKey || e.metaKey || e.altKey) return;
        if (location.hash === item.route) {
          e.preventDefault();
          if (selected?.route !== item.route) select(item);
          showPlayer(true);
        }
      });
      rowMap.set(item.route,link);
      row.append(link);
      items.append(row);
    }
    list.replaceChildren(items);
    get('count').textContent = shown.length+' video';
    get('jump').textContent = shown.length+' video · Listeye git ↓';
    get('jump').hidden = !shown.length;
    get('clear').hidden = !words.length && audience === 'all' && source.value === 'all';
    filters.forEach(btn=>btn.setAttribute('aria-pressed',String(btn.dataset.videoFilter === audience)));
    archive.textContent = source.value === 'local' ? 'Tüm videoları göster →' : 'Altyazılı ve metinli videolar →';
    archive.href = source.value === 'local' ? '#egitim-videolari' : '#video-arsiv';
    channel.hidden = !shown.length;
    get('empty').hidden = !!shown.length;
    const item = target === 'first' ? shown[0] : shown.find(i=>i.route===(target || selected?.route)) || shown[0];
    if (force || item?.route !== selected?.route) select(item);
    else if (item) rowMap.get(item.route).setAttribute('aria-current','true');
    revealRow();
  }
  function revealRow() {
    const row = rowMap.get(selected?.route);
    if (!row || list.clientHeight >= list.scrollHeight) return;
    const y = row.getBoundingClientRect().top - list.getBoundingClientRect().top;
    if (y<0 || y+row.offsetHeight>list.clientHeight) list.scrollTop += y;
  }
  function applyFilters(event) {
    get('error').hidden = true;
    if (location.hash.startsWith('#video-')) history.replaceState(history.state,'',source.value==='local'?'#video-arsiv':'#egitim-videolari');
    const sourceChanged = event?.target === source;
    render(search.value.trim() || sourceChanged ? 'first' : undefined,sourceChanged);
  }
  filters.forEach(btn=>btn.addEventListener('click',()=>{audience=btn.dataset.videoFilter;applyFilters();}));
  search.addEventListener('input',applyFilters);
  source.addEventListener('change',applyFilters);
  for (const id of ['reset','clear']) get(id).addEventListener('click',()=>{clear();applyFilters();search.focus();});
  get('jump').addEventListener('click',jumpToList);
  archive.addEventListener('click',event=>{
    if (event.ctrlKey || event.shiftKey || event.metaKey || event.altKey || archive.hash !== location.hash) return;
    event.preventDefault();
    route();
    document.getElementById('videos-title').focus({preventScroll:true});
  });

  function clean(data) {
    if (!Array.isArray(data)) return [];
    const out = new Map();
    for (const entry of data.slice(0,15)) {
      if (typeof entry?.id !== 'string' || !/^[\w-]{11}$/.test(entry.id) || typeof entry.title !== 'string') continue;
      const title = entry.title.replace(/\s*(?:#shorts|\| Siber Gündem, Günlük Hayat)\s*$/i,'').trim().slice(0,180);
      if (title) out.set(entry.id,{id:entry.id,title,short:entry.short===true,local:fallback.find(f=>f.id===entry.id)?.local});
    }
    return [...out.values()];
  }
  async function refresh() {
    if (!isLibrary() || pending || Date.now()-lastCheck < 900000 || location.protocol==='file:') return;
    pending = true;
    const controller = new AbortController();
    const timer = setTimeout(()=>controller.abort(),9500);
    try {
      const response = await fetch(api,{cache:'no-store',credentials:'omit',signal:controller.signal});
      if (!response.ok) return;
      const fresh = clean(await response.json());
      if (!fresh.length || !isLibrary()) return;
      const newItems = library(fresh);
      const requested = newItems.find(i=>i.route===location.hash);
      // Do not replace a playing video or a keyboard user's current choice with a late response.
      if (view.dataset.playing || (channel.contains(document.activeElement) && document.activeElement !== view)) return;
      if (selected?.route === location.hash && !requested) newItems.unshift(selected);
      catalog = newItems;
      if (requested) get('error').hidden = true;
      const initial = location.hash==='#egitim-videolari' && get('clear').hidden;
      render(requested?.route || (initial ? catalog[0].route : undefined));
      if (requested && document.activeElement === document.getElementById('videos-title')) showPlayer(true);
      lastCheck = Date.now();
    } catch {
      // The bundled selection and captioned local players remain available without PHP.
    } finally {
      clearTimeout(timer);
      pending = false;
    }
  }
  function route() {
    if (!isLibrary()) {
      if (selected) stop();
      selected = null;
      return;
    }
    const hash = location.hash;
    get('error').hidden = true;
    if (hash === '#egitim-videolari' || hash === '#video-arsiv') {
      clear();
      if (hash === '#video-arsiv') source.value = 'local';
      render(catalog.find(i=>source.value==='all'||i.card)?.route,true);
      window.scrollTo(0,0);
    } else {
      const target = catalog.find(i=>i.route===hash);
      if (!target || !rowMap.has(hash)) clear();
      if (!target) {
        get('error').textContent = 'Bu video listede bulunamadı. Aşağıdan başka bir video seçebilirsiniz.';
        get('error').hidden = false;
      }
      if (target && rowMap.has(hash)) {
        if (selected?.route !== target.route) select(target);
        revealRow();
      } else render(hash,true);
      if (target) showPlayer(true);
    }
    refresh();
  }
  catalog = library(fallback);
  window.addEventListener('hashchange',route);
  window.addEventListener('online',refresh);
  window.addEventListener('pagehide',()=>{if (selected) preview();});
  route();
})();
