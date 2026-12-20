(function () {
  'use strict';

  const lessons = window.TOD_LESSONS;
  const levels = window.TOD_LEVEL;
  const tasks = new Map([...Object.values(window.TOD_DATA).flatMap(g => g.questions), ...window.TOD_EXAMPLES].map(q => [q.id, q]));
  const common = ['oltalama', 'baglanti-qr', 'hesap-koruma', 'iban-kiralama'];
  const groups = { common:'Herkes için', youth:'Gençler', parents:'Ebeveynler', seniors:'60 yaş ve üzeri' };
  const byId = id => document.getElementById(id);
  const catalog = byId('lesson-catalog');
  const list = byId('lesson-list');
  const panel = byId('lesson-work');
  const search = byId('lesson-search');
  const filters = [...document.querySelectorAll('[data-lesson-filter]')];
  const attempts = new Map();
  const storageKey = 'tod-lesson-session-v47';
  let activeFilter = 'all';
  let canSave = true;

  function el(tag, style, value) {
    const node = document.createElement(tag);
    if (style) node.className = style;
    if (value !== undefined) node.textContent = value;
    return node;
  }
  function link(href, label, style = 'lesson-link') {
    const a = el('a', style, label);
    a.href = href;
    if (href.startsWith('https://')) {
      a.target = '_blank';
      a.rel = 'noopener noreferrer';
    }
    return a;
  }
  function button(label, action, style = 'study-next') {
    const node = el('button', style, label);
    node.type = 'button';
    node.addEventListener('click', action);
    return node;
  }
  function image(id) {
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    const use = document.createElementNS(svg.namespaceURI, 'use');
    svg.setAttribute('viewBox', '0 0 400 158');
    svg.setAttribute('aria-hidden', 'true');
    use.setAttribute('href', 'media/lesson-art.svg#' + id);
    svg.append(use);
    return svg;
  }
  function shuffled(ids) {
    const copy = [...ids];
    for (let i = copy.length - 1; i; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  // Tutorial exercises only. Device storage keeps personal and field lessons separate.
  function save() {
    try {
      const entries = [...attempts].map(([key,{phase,answers,clue,assisted,level,updated}])=>[key,{phase,answers,clue,assisted,level,updated}]);
      if (window.TOD_DEVICE) { window.TOD_DEVICE.saveLessons(entries); canSave=window.TOD_DEVICE.available(); }
      else sessionStorage.setItem(storageKey, JSON.stringify(entries));
    } catch (_) {canSave = false;}
  }
  const savedKeys = new Set([...lessons.map(l=>l.id),...common.map(id=>'ortak-'+id)]);
  function restore() {
    attempts.clear();
    try {
      for (const [key, s] of window.TOD_DEVICE?.loadLessons() ?? JSON.parse(sessionStorage.getItem(storageKey) || '[]')) {
        if (!savedKeys.has(key) || !s || !Array.isArray(s.answers) || s.answers.length > 3 ||
            !s.answers.every(i => [0,1,2].includes(i)) || ![0,1,2].includes(s.clue) ||
            ![null,0,1,2].includes(s.assisted)) continue;
        const level = [1,2,3].includes(s.level) ? s.level : 2;
        const required = {read:key.startsWith('ortak-') || level===3 ? 1:0,first:0,review:1, transfer:1, reason:2, result:3, retry:3};
        if (s.answers.length === required[s.phase] && (s.phase === 'result' || s.assisted === null)) {
          attempts.set(key, {...s, level:key.startsWith('ortak-') ? 0 : level, layouts:{}});
        }
      }
    } catch (_) {canSave = false;}
  }
  restore();
  if (window.TOD_DEVICE) window.addEventListener('storage',event=>{
    if (!event.key || /^tod-device-(lessons|course)-/.test(event.key)) {
      if (location.hash.startsWith('#ders-')) {
        // Discard an open copy after another tab removed its saved record.
        const current = location.hash.slice(6);
        const wasOpen = attempts.has(current);
        const live = attempts.get(current);
        restore();
        if (wasOpen && !attempts.has(current)) {location.replace('#kisa-dersler');return;}
        if (live && live.updated >= attempts.get(current)?.updated) attempts.set(current,live);
      } else restore();
      if (location.hash==='#kisa-dersler') render(activeFilter);
    }
  });

  function normalize(value) {
    return value.toLocaleLowerCase('tr-TR').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replaceAll('ı','i');
  }
  const topics = lessons.map(l => normalize([l.title, l.guide.goal, l.intro, l.example, l.id.replaceAll('-',' '),
    l.guide.from, l.guide.context, ...l.guide.clues.map(c => c.quote)].join(' ')));
  function matching() {
    const terms = normalize(search.value || '').trim().split(/\s+/);
    return lessons.filter((l, i) => (activeFilter === 'all' || l.group === activeFilter) &&
      terms.every(term => topics[i].includes(term)));
  }
  const coreOrder = () => window.TOD_EXAM?.courseOrder?.() || common;
  function coreProgress() {
    const remaining = coreOrder().filter(id => attempts.get('ortak-' + id)?.phase !== 'result');
    const started = common.some(id => attempts.has('ortak-' + id));
    return { remaining, started, finished:common.length - remaining.length, total:common.length };
  }
  const sections = [
    ['browse-lessons','personal-lessons'],
    ['browse-labs','lesson-labs'],
    ['browse-course','lesson-course']
  ];
  function switchSection(section) {
    for (const [id, panelId] of sections) {
      byId(id).setAttribute('aria-pressed',String(id === section));
      byId(panelId).hidden = id !== section;
    }
  }
  for (const [id] of sections) byId(id).addEventListener('click',()=>switchSection(id));

  const levelSwitch = byId('level-switch');
  function labelLevel() {
    levelSwitch.textContent = 'Seviye · ' + (levels?.label(levels.get()) || 'Orta');
  }
  levelSwitch.addEventListener('click',()=>{
    const host = byId('lesson-level');
    host.hidden = !host.hidden;
    levelSwitch.setAttribute('aria-expanded',String(!host.hidden));
  });
  if (levels) document.addEventListener('tod:level',labelLevel);
  labelLevel();

  function personalProgress() {
    // The most recently opened unfinished lesson comes last in this map.
    const done = lessons.filter(l => attempts.get(l.id)?.phase === 'result').length;
    const last = [...attempts.keys()].reverse().find(key =>
      !key.startsWith('ortak-') && attempts.get(key).phase !== 'result');
    const resume = byId('lesson-resume');
    byId('personal-count').textContent = done + ' / ' + lessons.length + ' ders tamamlandı';
    byId('lesson-ring').style.background =
      'conic-gradient(#ffbf4b ' + (done * 100 / lessons.length) + '%, #ffffff3d 0)';
    resume.hidden = !last;
    if (last) {
      resume.href = '#ders-' + last;
      byId('resume-title').textContent = lessons.find(l => l.id === last).title;
    }
    byId('lesson-scope').textContent = canSave
      ? 'Bu tarayıcıdaki bireysel dersler' : 'İlerleme sayfa yenilenince silinebilir.';
  }

  function courseHeader() {
    const {remaining, started, finished, total} = coreProgress();
    const a = byId('course-start');
    byId('course-status').textContent = finished + ' / ' + total + ' ders tamamlandı';
    const suggested = window.TOD_EXAM?.recommendation?.()?.id || remaining[0];
    a.href = remaining.length ? '#ders-ortak-' + suggested : '#olcme';
    a.textContent = !remaining.length ? 'Değerlendirmeye geç →' : started ? 'Eğitime devam et →' : 'Ortak eğitime başla →';
    const outline = byId('course-outline');
    outline.replaceChildren();
    coreOrder().forEach((id,i)=>{
      const item = el('li');
      const done = !remaining.includes(id);
      const current = id === suggested;
      const title = lessons.find(l=>l.id===id).title;
      const label = done ? 'Tamamlandı' : current ? 'Sırada' : '';
      const row = link('#ders-ortak-' + id,undefined,'course-row');
      if (current) row.setAttribute('aria-current','step');
      row.append(el('span','course-number',done ? '✓' : String(i+1)),el('span','',title));
      if (label) row.append(el('small','',label));
      item.append(row);
      outline.append(item);
    });
  }
  function clearFilters() {
    search.value = '';
    render('all');
    search.focus();
  }
  byId('lesson-clear').addEventListener('click',clearFilters);
  function render(filter) {
    activeFilter = filter;
    byId('lessons-screen').setAttribute('aria-labelledby','lessons-title');
    panel.hidden = true;
    catalog.hidden = false;
    const visible = matching();
    courseHeader();
    personalProgress();
    byId('lesson-clear').hidden = filter === 'all' && !(search.value || '').trim();
    filters.forEach(btn => btn.setAttribute('aria-pressed', String(btn.dataset.lessonFilter === filter)));
    list.replaceChildren();
    let finished = 0;
    for (const lesson of visible) {
      const state = attempts.get(lesson.id);
      const done = state?.phase === 'result';
      if (done) finished++;
      const card = link('#ders-' + lesson.id, undefined, 'lesson-card');
      card.dataset.topic = lesson.id;
      card.dataset.group = lesson.group;
      const cover = el('div','lesson-cover');
      cover.append(image(lesson.id));
      if (state) cover.append(el('span','lesson-badge',done ? '✓ Tamamlandı' : 'Devam ediyor'));
      const body = el('div','lesson-body');
      const meta = el('div','lesson-byline');
      meta.append(el('span','',groups[lesson.group]),el('span','lesson-time','3–5 dk'));
      const action = el('span','lesson-cta',done ? 'Sonucu gör' : state ? 'Devam et' : 'Derse başla');
      action.append(el('span','','→'));
      body.append(meta,el('h2','',lesson.title),el('p','',lesson.guide.goal),action);
      card.append(cover,body);
      list.append(card);
    }
    byId('lesson-count').textContent = visible.length + ' ders' + (finished ? ' · ' + finished + ' tamamlandı' : '');
    if (!visible.length) {
      const empty = el('div','lesson-empty');
      empty.append(el('h2','','Eşleşen ders bulunamadı'),el('p','','Daha kısa bir sözcük deneyin veya grubu değiştirin.'),
        button('Tüm dersleri göster',clearFilters));
      list.append(empty);
    }
  }

  function open(hash, expandPicker = false) {
    const core = hash.startsWith('ders-ortak-');
    const key = hash.slice(5);
    const id = core ? key.slice(6) : key;
    const lesson = lessons.find(l => l.id === id);
    if (!lesson || (core && !common.includes(id))) { render('all'); return null; }
    const {task,guide} = lesson;
    const first = tasks.get(task.first);
    const transfer = tasks.get(task.transfer);
    const retry = tasks.get(task.retry);
    const reason = {choices:[task.why, ...task.alternatives],choiceIds:['basis','other','unrelated'],correct:0};
    // Keep the independent first response for the four shared fieldwork lessons.
    const saved = attempts.get(key);
    const level = core ? 0 : (saved?.answers.length ? saved.level : levels?.get() || 2);
    window.TOD_ACTIVITY?.start(core?'course':'lesson',id);
    const decideFirst = core || level === 3;
    const order = decideFirst ? ['first','review','read','transfer','result'] : ['read','first','review','transfer','result'];
    const labels = {read:'İncele',first:'Karar ver',review:'Çözüm',transfer:'Yeni durum',result:'Sonuç'};
    const state = saved && saved.level === level ? saved : {phase:order[0],layouts:{},answers:[],assisted:null,clue:0,level};
    state.updated=Date.now();
    attempts.delete(key);
    attempts.set(key,state);
    switchSection(core ? 'browse-course' : 'browse-lessons');
    catalog.hidden = true;
    panel.hidden = false;
    byId('lessons-screen').setAttribute('aria-labelledby','active-lesson-title');
    panel.dataset.group = lesson.group;
    panel.dataset.topic = id;
    const title = el('h1','',lesson.title);
    title.id = 'active-lesson-title';
    title.tabIndex = -1;
    const top = el('div','study-top');
    top.append(link('#kisa-dersler','← Derslere dön'),el('span','',core ? 'Ortak eğitim · Ders ' + (coreOrder().indexOf(id)+1) + ' / 4' : groups[lesson.group]));
    if (core && window.TOD_EXAM?.done('pre') && !window.TOD_EXAM.done('post')) {
      const post = link('#olcme','Son teste geç →');
      post.addEventListener('click',e=>{
        if(!e.ctrlKey&&!e.metaKey&&!e.shiftKey&&!e.altKey)window.TOD_EXAM.beginPost();
      });
      top.append(post);
    }
    const content = el('div','study-stage');
    const heading = el('div','study-heading');
    const intro = el('div','study-intro');
    intro.append(title);
    if (!decideFirst) intro.append(el('p','study-goal',guide.goal));
    heading.append(intro,image(id));
    panel.replaceChildren(top,heading,content);
    let control;
    if (levels) {
      control = el('div','study-level');
      panel.insertBefore(control,content);
    }

    function move(phase) {
      if (phase==='result' && state.phase==='reason') {
        const correct = [first.correct,transfer.correct,0].filter((v,i)=>v===state.answers[i]).length;
        window.TOD_DEVICE?.record(core?'course':'lesson',id,level,correct,3);
        if(core) window.TOD_EXAM?.complete(id);
      }
      state.updated=Date.now();
      state.phase = phase;
      draw();
      const target = content.querySelector('h2');
      target.tabIndex = -1;
      target.focus({preventScroll:true});
      window.scrollTo({top:0,behavior:'instant'});
    }
    function progress() {
      const track = el('ol','study-progress');
      const current = state.phase === 'reason' ? 'transfer' : state.phase === 'retry' ? 'result' : state.phase;
      const pos = order.indexOf(current);
      track.setAttribute('aria-label','Ders adımları');
      order.forEach((phase,i) => {
        const item = el('li',i<pos ? 'complete' : '');
        if (i === pos) item.setAttribute('aria-current','step');
        item.append(el('span','',i<pos?'✓':String(i+1)),el('span','',labels[phase]));
        track.append(item);
      });
      return track;
    }

    function explore(revisit = false) {
      const example = el('div','clue-layout');
      const scene = el('section','clue-scene');
      const bubble = el('div','clue-message');
      bubble.append(el('p','clue-channel',guide.channel + ' · Kurgu'),el('h3','',guide.from));
      const detail = el('div','clue-detail');
      const counter = el('p','study-label');
      const heading = el('h3');
      const note = el('p');
      const change = el('div','clue-controls');
      const prev = button('← Önceki',()=>select(state.clue-1,true),'study-alt');
      const next = button('Sonraki ipucu →',()=>select(state.clue+1,true),'study-alt');
      const explanation = el('div','clue-explanation');
      explanation.setAttribute('aria-live','polite');
      explanation.setAttribute('aria-atomic','true');
      explanation.append(counter,heading,note);
      const clues = guide.clues.map(({quote},i)=>{
        const b = button(undefined,()=>select(i,true),'clue-quote');
        b.append(el('span','clue-no',String(i+1)),el('span','',quote));
        return b;
      });
      function select(index, reveal = false) {
        if (!clues[index]) return;
        state.clue = index;
        clues.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===index)));
        counter.textContent = 'İpucu ' + (index+1) + ' / ' + clues.length;
        heading.textContent = guide.clues[index].heading;
        note.textContent = guide.clues[index].note;
        prev.disabled = !index;
        next.disabled = index === clues.length-1;
        if (reveal && window.matchMedia?.('(max-width:800px)').matches) {
          detail.scrollIntoView({block:'nearest',behavior:'instant'});
        }
        save();
      }
      bubble.append(...clues);
      scene.append(bubble);
      change.append(prev,next);
      detail.append(explanation,change);
      example.append(scene,detail);
      select(state.clue);
      const take = el('aside','study-tip');
      take.append(el('strong','','Nasıl kontrol edersiniz?'),el('p','',guide.check));
      const help = el('details','study-help');
      help.append(el('summary','','Bunu yaşadıysanız'),el('p','',guide.help),link('acil-yardim.html','Acil yardım rehberi →'));
      content.append(el('h2','','İpuçlarını keşfedin'),el('p','study-context',guide.context+' Açıklama için bir satır seçin.'),example,take,help);
      const controls = el('div','study-controls');
      const proceed = revisit ? button('Çalışmaya dön →',()=>move(state.phase))
        : button(decideFirst?'Yeni duruma geç →':'İlk kararı ver →',()=>move(decideFirst?'transfer':'first'));
      controls.append(link(lesson.sourceUrl,lesson.source+' ↗'),proceed);
      if(window.TOD_WORKSHOP)content.insertAdjacentHTML('beforeend',window.TOD_WORKSHOP.launch(id));
      content.append(controls);
    }
    function question(q, heading, next) {
      const phase = state.phase;
      const layout = state.layouts[phase] ||= shuffled(q.choiceIds);
      const card = el('aside','decision-story');
      const types = {call:'Telefon görüşmesi',sms:'SMS',social:'Mesaj',email:'E-posta'};
      const medium = types[q.kind] || 'Örnek olay';
      card.append(el('p','study-label',medium + ' · Kurgu'));
      if (q.from) card.append(el('h3','',q.from));
      card.append(el('p','',q.message));
      if (phase === 'reason') card.append(el('p','study-choice','Seçiminiz · ' + transfer.choices[state.answers[1]]));
      if (!core) levels?.hint(card, phase==='reason' ? guide.check : (q.clues?.[0] || guide.check),level);
      const options = el('div','study-options');
      options.setAttribute('role','group');
      options.setAttribute('aria-label',heading);
      layout.forEach((choice,i) => {
        const index = q.choiceIds.indexOf(choice);
        const b = button(undefined,()=>{
          if (state.phase !== phase || !options.isConnected) return;
          next(index);
        },'study-option');
        b.dataset.answerId = choice;
        b.append(el('span','option-key','ABC'[i]),el('span','',q.choices[index]));
        options.append(b);
      });
      const grid = el('div','choice-grid');
      grid.append(card,options);
      content.append(el('h2','',heading),grid);
    }

    function feedback(q,index) {
      const correct = index === q.correct;
      const box = el('div','answer-review ' + (correct?'positive':'rethink'));
      box.append(el('strong','',correct ? '✓ Doğru seçim' : '↺ Bir daha düşünün'),
        el('p','','Seçiminiz · ' + q.choices[index]));
      if (!correct) box.append(el('p','',q.feedback[index]), el('p','study-choice','Güvenli seçim · ' + q.choices[q.correct]));
      box.append(el('p','',q.explanation));
      return box;
    }
    function actionPlan() {
      const plan = el('ol','study-steps');
      lesson.actions.forEach(action=>plan.append(el('li','',action)));
      return plan;
    }
    function review() {
      const pair = el('div','answer-pair');
      const compare = el('div','answer-context');
      compare.append(el('h3','','Aradaki fark'),el('p','',lesson.intro),el('p','',task.contrast));
      pair.append(feedback(first,state.answers[0]),compare);
      content.append(el('h2','','Kararınızı karşılaştırın'),pair,el('h3','','Günlük hayatta üç adım'),actionPlan(),
        button(decideFirst?'İpuçlarını incele →':'Yeni duruma geç →',()=>move(decideFirst?'read':'transfer')));
    }
    function summary() {
      const passed = state.answers[1] === transfer.correct && state.answers[2] === 0;
      const pair = el('div','answer-pair');
      const why = el('div','answer-context');
      why.append(el('h3','',state.answers[2]===0?'✓ Doğru gerekçe':'↺ Gerekçeyi inceleyin'));
      if (state.answers[2]!==0) why.append(el('p','','Seçtiğiniz gerekçe · '+reason.choices[state.answers[2]]),
        el('p','',task.corrections[state.answers[2]-1]));
      why.append(el('p','',task.why),el('strong','',lesson.takeaway));
      pair.append(feedback(transfer,state.answers[1]),why);
      content.append(el('h2','',passed?'Karar ve gerekçe doğru':'Güvenli adımı gözden geçirin'),pair);
      const recap = el('details','study-help recap');
      recap.append(el('summary','','İlk kararımı ve açıklamasını gör'),
        el('p','',first.message),feedback(first,state.answers[0]));
      content.append(recap);
      if (state.assisted!==null) {
        content.append(el('h3','','Açıklamadan sonraki deneme'),feedback(retry,state.assisted));
      } else if (!passed || state.answers[0]!==first.correct) {
        content.append(button('Başka bir durumda deneyin',()=>move('retry'),'study-alt'));
      }
      const recovery = el('section','study-tip');
      recovery.append(el('strong','','Olay yaşandıysa'),el('p','',guide.help),link('acil-yardim.html','Acil yardım rehberi →'));
      content.append(recovery);
      if (levels) content.append(levels.feedback('lesson-'+key,level,'ders'));
      if(window.TOD_WORKSHOP)content.insertAdjacentHTML('beforeend',window.TOD_WORKSHOP.launch(id));
      const resources = el('div','lesson-links');
      resources.append(link(lesson.sourceUrl,lesson.source+' ↗'));
      if (lesson.video) resources.append(link(lesson.video,'İki öğrenci, tek havale · YouTube ↗'));
      if (guide.watch) resources.append(link(guide.watch,'İlgili videoyu izle'));
      resources.append(link(lesson.practice,lesson.practiceLabel));
      const actions = el('div','study-controls');
      const restart = button('Baştan dene',()=>{attempts.delete(key);open(hash).focus({preventScroll:true});window.scrollTo({top:0,behavior:'instant'});},'study-alt');
      actions.append(restart,link('#kisa-dersler','Tüm dersler'));
      if (core) {
        const {remaining,finished,total}=coreProgress();
        const next = window.TOD_EXAM?.recommendation?.()?.id || remaining[0];
        const progressBar=el('progress','shared-progress');
        progressBar.max=total;
        progressBar.value=finished;
        progressBar.setAttribute('aria-label','Bu tarayıcıda tamamlanan ortak dersler');
        content.append(el('p','study-context',finished+' / '+total+' ders tamamlandı'),progressBar);
        if (!next) content.append(el('p','study-context','Dört ortak dersi tamamladınız. Değerlendirme bölümünde testlerinize dönebilirsiniz.'));
        actions.append(link(next?'#ders-ortak-'+next:'#olcme',next?'Sıradaki ders · '+lessons.find(l=>l.id===next).title+' →':'Değerlendirmeye dön →','study-next'));
      } else {
        const visible = matching();
        const pos = visible.indexOf(lesson);
        const order = pos < 0 ? [] : [...visible.slice(pos+1), ...visible.slice(0,pos)];
        const next = order.find(l => attempts.get(l.id)?.phase !== 'result');
        if (next) actions.append(link('#ders-'+next.id,'Sonraki ders →','study-next'));
      }
      content.append(el('h3','','Pekiştirme ve kaynaklar'),resources,actions);
    }
    let choosingLevel = expandPicker;
    function draw() {
      content.replaceChildren(progress());
      if (control) {
        const text = core ? 'Ortak eğitim · Dersler isteğe bağlıdır.' : 'Bu dersin seviyesi · ' + levels.label(level);
        const selector = !core && !state.answers.length;
        if (selector) {
          const picker = levels.picker('lesson',()=>{
            if (location.hash !== '#'+hash || panel.hidden || state.answers.length) return;
            open(hash, true);
            panel.querySelector('.lvl-btn[aria-pressed=true]')?.focus({preventScroll:true});
          });
          const toggle = button('Seviye · ' + levels.label(level),()=>{
            choosingLevel = !choosingLevel;
            picker.hidden = !choosingLevel;
            toggle.setAttribute('aria-expanded',String(choosingLevel));
          },'study-adjust');
          picker.id = 'study-picker';
          picker.hidden = !choosingLevel;
          toggle.setAttribute('aria-controls','study-picker');
          toggle.setAttribute('aria-expanded',String(choosingLevel));
          control.replaceChildren(toggle,picker);
        } else control.replaceChildren(el('p','lvl-fixed',text));
      }
      switch(state.phase) {
        case 'read': explore(); break;
        case 'first': question(first,'İlk kararınız ne olur?',i=>{state.answers[0]=i;move('review');}); break;
        case 'review': review(); break;
        case 'transfer': question(transfer,id==='baglanti-qr'?'Adresi inceleyin':'Şimdi ne yaparsınız?',i=>{state.answers[1]=i;move('reason');}); break;
        case 'reason': question({...reason,kind:transfer.kind,from:transfer.from,message:transfer.message},'Kararınızın en güçlü dayanağı hangisi?',i=>{state.answers[2]=i;move('result');}); break;
        case 'retry': question(retry,'Başka bir durumda deneyin',i=>{state.assisted=i;move('result');}); break;
        case 'result': summary(); break;
      }
      if (state.phase!=='read' && (!decideFirst || !['first','review'].includes(state.phase))) {
        content.append(button('Örneği tekrar incele',()=>{
          content.replaceChildren();
          explore(true);
          content.querySelector('h2').tabIndex=-1;
          content.querySelector('h2').focus();
          window.scrollTo({top:0,behavior:'instant'});
        },'lesson-revisit'));
      }
      save();
    }
    draw();
    return title;
  }

  filters.forEach(btn=>btn.addEventListener('click',()=>render(btn.dataset.lessonFilter)));
  search.addEventListener('input',()=>render(activeFilter));
  render('all');
  window.TOD_LESSON_NAV = {
    open, coreProgress, progress:()=>[...attempts].map(([key,s])=>({key,phase:s.phase,updated:s.updated||0,level:s.level})), catalog:()=>render(activeFilter),
    resetCore:()=>{common.forEach(id=>attempts.delete('ortak-'+id));save();courseHeader();}
  };
})();
