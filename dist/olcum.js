// A pending answer is persisted before transmission. Only the server advances the step.
(function(){
'use strict';
const get=id=>document.getElementById(id);
const screen=get('native-test');
if(!screen)return;
const params=new URLSearchParams(location.search);
const group=params.get('oturum')==='test'?'TEST':params.get('oturum')==='pilot'?'PILOT':'SAHA';
const room=(params.get('sinif')||'').toUpperCase();
const scope=group+':'+room;
const storeKey='tod-exam-v1';
const lessons=['oltalama','baglanti-qr','hesap-koruma','iban-kiralama'];
const guides=['oltalama','baglanti-qr','hesap-koruma','iban-kiralama','yapay-ses'];
const titles=['Mesajı değerlendirin','Bağımsız doğrulayın','Hesabınızı koruyun','Para taleplerini inceleyin'];
const practiceGoals=[
  'Mesajdaki belge talebinin gerçekten kurumdan gelip gelmediğini kontrol edin.',
  'QR kodla açılan bir ödeme adresini başka bir kanaldan nasıl doğrulayacağınızı deneyin.',
  'Bir doğrulama kodunu paylaşmadan önce hangi işlemi onayladığını bulun.',
  'Hesabınıza gelen parayı aktarmanızı isteyen bir iş teklifini değerlendirin.'
];
const steps={pre:'Ön test',course:'Eğitim (isteğe bağlı)',post:'Son test',feedback:'Geri bildirim'};
const esc=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const status=get('nt-status'),stage=get('nt-stage'),retry=get('nt-retry'),start=get('fieldwork-begin');
function read(){try{return JSON.parse(localStorage.getItem(storeKey))||{}}catch{return {}}}
const previous=read();
let state=previous[scope]||null,busy=false,timer,failures=0,showFeedback=false,shown=0,elapsed=0;
const last=()=>state?.view;
const active=()=>location.hash==='#olcme';
function persist(){
  try{
    const all=read();
    if(state)all[scope]=state;else delete all[scope];
    localStorage.setItem(storeKey,JSON.stringify(all));
    return true;
  }catch{return false}
}
function done(p,v=last()){
  return !!(v&&(p==='course'?v.course.length===4:p==='feedback'?v.phase==='done':v[p]));
}
function report(v){
  const delta=v.post.score-v.pre.score;
  return `<div class="nt-scores"><div>Ön test<strong>${v.pre.score} / 100</strong></div><div>Son test<strong>${v.post.score} / 100</strong></div><div>Değişim<strong>${delta>0?'+':''}${delta} puan</strong></div></div>
    <p>Her konuda iki soru var. Aşağıda önceki ve son doğru sayılarınızı görebilirsiniz. Bu karşılaştırma yalnızca bu iki test içindir.</p>
    ${window.TOD_GROWTH?.review(v)||''}
    ${v.skills.map((name,i)=>`<a class="nt-topic" href="#ders-${guides[i]}"><span>${esc(name)}</span><b>${v.pre.topics[i]} → ${v.post.topics[i]} / 2</b><small>${v.post.topics[i]<2?'Tekrar et':'Derse git'} →</small></a>`).join('')}`;
}
function summary(){
  const v=last();
  const others=Object.entries(read()).filter(([id,s])=>id!==scope&&/^(SAHA|TEST|PILOT):([A-F0-9]{10})?$/.test(id)&&s?.view).map(([id,s])=>{
    const [g,r]=id.split(':');
    const path='?oturum='+g.toLowerCase()+(r?'&sinif='+r:'')+'#olcme';
    const label=({SAHA:'Saha',PILOT:'Pilot',TEST:'Teknik deneme'})[g]+(r?' · Sınıf '+r:'');
    const result=s.view.post?s.view.pre.score+' → '+s.view.post.score+' puan':steps[s.view.phase]||'';
    return '<a class="nt-topic" href="'+esc(path)+'"><span>'+esc(label)+'</span><b>'+esc(result)+' →</b></a>';
  }).join('');
  if(!v)return others||'<p>İlerlemenizi karşılaştırmak için ön testle başlayabilirsiniz.</p>';
  return `<div class="pf-steps">${Object.entries(steps).map(([key,label],i)=>`<div class="${done(key,v)?'is-done':v.phase===key?'here':''}"><b>${i+1}</b><span>${label}<small>${done(key,v)?'Kaydedildi':key==='course'?v.course.length+' / 4 ders':v.phase===key?(v.question.n+' yanıt'):'Bekliyor'}</small></span></div>`).join('')}</div>
    ${v.post?report(v):'<p>Son testten sonra konu bazlı karşılaştırmanız burada görünecek.</p>'}${others}`;
}
function stopClock(){
  if(shown)elapsed+=performance.now()-shown;
  shown=0;
}
function clock(){
  stopClock();
  if(active()&&!document.hidden&&stage.querySelector('#nt-question'))shown=performance.now();
}
// Measure only the voluntary common course. Never store input events or their contents.
let study=null;
const idleLimit=90000;
function tickStudy(interaction=false){
  if(!study)return;
  const now=performance.now();
  study.ms+=Math.max(0,Math.min(now,study.until)-study.from);
  study.from=now;
  if(interaction)study.until=now+idleLimit;
}
function saveStudy(stop=false){
  if(!study)return;
  tickStudy();
  const {id,ms,token}=study;
  if(stop){clearInterval(study.timer);study=null;}
  if(token!==state?.token||last()?.phase!=='course'||last().course.includes(id))return;
  const seconds=Math.min(86400,Math.round(ms/1000));
  const pending=state.queue.filter(c=>c.action==='lessonTime'&&c.id===id);
  if(seconds<=Math.max(last().courseSeconds?.[id]??-1,...pending.map(c=>c.seconds)))return;
  // Only replace unsent checkpoints. Do not change a request already in flight.
  const tail=pending.at(-1);
  if(tail&&(!busy||tail!==state.queue[0])){
    tail.seconds=seconds;
    persist();
  }else enqueue({action:'lessonTime',id,seconds});
}
function watchStudy(){
  const v=last(),id=location.hash.slice('#ders-ortak-'.length);
  const eligible=v?.courseSeconds&&v.phase==='course'&&location.hash.startsWith('#ders-ortak-')&&
    lessons.includes(id)&&!v.course.includes(id)&&!document.hidden&&document.hasFocus()&&
    !get('lessons-screen').hidden&&!get('lesson-work').hidden&&
    !state.queue.some(c=>c.action==='beginPost'||(c.action==='lesson'&&c.id===id));
  if(study&&(!eligible||study.id!==id||study.token!==state?.token))saveStudy(true);
  if(!eligible||study)return;
  const pending=state.queue.filter(c=>c.action==='lessonTime'&&c.id===id);
  const ms=1000*Math.max(v.courseSeconds[id]??0,...pending.map(c=>c.seconds));
  const now=performance.now();
  study={id,token:state.token,ms,from:now,until:now+idleLimit,timer:setInterval(saveStudy,15000)};
}
for(const name of ['pointerdown','keydown','scroll','touchstart']){
  document.addEventListener(name,()=>tickStudy(true),{capture:true,passive:true});
}
for(const name of ['blur','pagehide'])addEventListener(name,()=>saveStudy(true));
for(const name of ['focus','pageshow','hashchange'])addEventListener(name,watchStudy);
document.addEventListener('visibilitychange',watchStudy);
document.addEventListener('DOMContentLoaded',watchStudy);
function illustration(q){
  if(!q.media||!/^[a-z0-9-]+\.(jpg|mp4|mp3)$/.test(q.media))return '';
  const path='media/'+q.media;
  if(path.endsWith('.jpg'))return `<img src="${path}" alt="${esc(q.description)}">`;
  const caption=path.replace(/-9x16\.mp4$/,'-tr.vtt').replace(/\.mp4$/,'.vtt');
  const player=path.endsWith('.mp3')?`<audio controls preload="none" src="${path}"></audio>`:
    `<video playsinline controls preload="metadata" src="${path}"><track kind="captions" src="${caption}" label="Türkçe" srclang="tr" default></video>`;
  return player+'<details><summary>Metin karşılığını oku</summary>'+esc(q.description)+'</details>';
}
function question(v){
  const q=v.question,n=q.n,feedback=v.phase==='feedback',count=feedback?4:10;
  const type=feedback?'Görüşünüz':(['Mesaj kutusu','İşlem kontrolü','Hesap bildirimi','Ödeme talebi','Gelen arama'][q.kind]||'Örnek olay')+' · Kurgu';
  return `<div class="nt-count"><strong>${steps[v.phase]} · Soru ${n+1} / ${count}</strong><span>${count-n-1} soru daha</span></div>
    <progress value="${n}" max="${count}" aria-label="Kaydedilen yanıtlar"></progress>
    <form id="nt-question"><fieldset><legend><span class="nt-type">${type}</span>${esc(q.title)}</legend>${illustration(q)}
    ${q.choices.map((c,i)=>`<label><input type="radio" name="choice" value="${i}" required><span>${esc(c)}</span></label>`).join('')}</fieldset>
    <div class="nt-actions"><button disabled type="submit">${n+1===count?'Kaydet ve bitir':'Kaydet ve devam et →'}</button><small>Kaydedilen yanıt değiştirilemez.</small></div></form>`;
}
// Keep the same ordering in the assessment, course catalogue and lesson navigation.
function courseOrder(v=last()){
  if(!v?.pre)return lessons.slice();
  return lessons.map((id,i)=>({id,score:v.pre.topics[i]}))
    .sort((a,b)=>a.score-b.score).map(row=>row.id);
}
function recommendation(v=last()){
  if(v?.phase!=='course'||state?.queue.some(c=>c.action==='beginPost'))return null;
  const order=courseOrder(v);
  const remaining=order.filter(id=>!v.course.includes(id)&&!state?.queue.some(c=>c.action==='lesson'&&c.id===id));
  const recent=(window.TOD_LESSON_NAV?.progress?.()||[]).reverse()
    .find(s=>s.key.startsWith('ortak-')&&s.phase!=='result'&&remaining.includes(s.key.slice(6)));
  const id=recent?.key.slice(6)||remaining[0];
  if(!id)return null;
  const i=lessons.indexOf(id);
  const label=recent||v.course.length?'Eğitime devam et':'Eğitime başla';
  return {id,i,order,label,resume:!!recent,title:window.TOD_LESSONS?.find(l=>l.id===id)?.title||titles[i]};
}
function course(v){
  const pick=recommendation(v);
  if(!pick)return '<p>Dersleriniz kaydediliyor…</p>';
  const {id,i,order,label,resume,title}=pick;
  const n=v.course.length;
  const why=resume?'Kaldığınız yerden devam edin':v.pre.topics[i]===2?'Pekiştirme önerisi':'Ön testinize göre önerilen ders';
  const row=key=>{
    const k=lessons.indexOf(key),finished=v.course.includes(key);
    const hint=finished?'✓ Tamamlandı':key===id?(resume?'Devam et':'Önerilen'):'Dersi aç';
    return `<a class="nt-lesson${key===id?' nt-priority':''}" href="#ders-ortak-${key}">
      <span>${titles[k]}<small>Ön test · ${v.pre.topics[k]} / 2 doğru</small></span>
      <b>${hint} <span aria-hidden="true">→</span></b></a>`;
  };
  return `<div class="nt-plan">
    <div class="nt-plan-head"><strong>✓ Ön test kaydedildi</strong><span>${n} / 4 ders tamamlandı</span></div>
    <progress aria-label="Tamamlanan ortak dersler" value="${n}" max="4"></progress>
    <div class="nt-feature">
      <div><span class="nt-type">${why} · 3–5 dk</span>
        <h2>${esc(title)}</h2><p>${practiceGoals[i]}</p>
        <a class="nt-start" href="#ders-ortak-${id}">${label} <span aria-hidden="true">→</span></a>
      </div>
      <svg aria-hidden="true" viewBox="0 0 400 158"><use href="media/lesson-art.svg#${id}"></use></svg>
    </div>
    ${window.TOD_GROWTH?.plan(v)||''}
    <div class="nt-choice"><span>Dersler isteğe bağlıdır. Yanıtlarınız ve süreniz test puanınızı etkilemez.</span>
      <button type="button" id="nt-post">${n?'Kalan dersleri atla':'Eğitimi atla'} ve son teste geç</button></div>
    <h3>Size önerilen ders sırası</h3>
    <p>Ön testte daha az doğru yanıt verdiğiniz konular önce gelir. İstediğiniz dersten başlayabilirsiniz.</p>
    <div class="nt-outline">${order.map(row).join('')}</div>
    ${v.pre.topics[4]<2?'<p>Ek çalışma · <a href="#ders-yapay-ses">Ses taklidini nasıl doğrularsınız?</a> Bu çalışma dört derse dahil değildir.</p>':''}
    ${v.courseSeconds?'<p class="nt-recording">Ortak derslerde yaklaşık etkin süre kaydedilir. Süre sınırı yoktur.</p>':''}
  </div>`;
}
function draw(focus=false){
  const v=last();
  const step=v?.phase==='done'?'feedback':v?.phase||'pre';
  get('fieldwork-start').hidden=!!state;
  get('fieldwork-forms').hidden=!v;
  get('nt-new').hidden=!state;
  get('nt-id').textContent=[group==='TEST'?'Teknik deneme':group==='PILOT'?'Pilot':'',room?'Sınıf '+room:'',v?'Oturum '+v.code:''].filter(Boolean).join(' · ');
  start.disabled=!get('nt-accept').checked||busy;
  screen.querySelectorAll('[data-fieldwork-step]').forEach(b=>{
    const k=b.dataset.fieldworkStep;
    b.disabled=busy||(k!==step && !(k==='post' && step==='course'));
    if(k===step)b.setAttribute('aria-current','step');else b.removeAttribute('aria-current');
    b.classList.toggle('nt-saved',done(k));
  });
  if(!v){stage.replaceChildren();return;}
  elapsed=0;
  stage.innerHTML=v.post&&(!showFeedback||v.phase==='done')?
    `<h2>${v.phase==='done'?'Geri bildiriminiz kaydedildi':'Son testiniz kaydedildi'}</h2>
    ${v.phase==='feedback'?'<div class="nt-actions"><button id="nt-opinion">Geri bildirim ver · İsteğe bağlı</button><a href="#profilim">Profilime git</a></div>':'<p>Teşekkürler. Sonuçlarınız <a href="#profilim">Profilim</a> bölümünde de yer alıyor.</p>'}
    ${report(v)}`:step==='course'?course(v):question(v);
  if(get('nt-post'))get('nt-post').onclick=beginPost;
  const form=get('nt-question');
  if(form){
    form.onchange=()=>form.querySelector('button').disabled=busy||!!state.queue.length;
    form.onsubmit=e=>{
      e.preventDefault();
      if(busy||state.queue.length)return;
      stopClock();
      enqueue({action:'answer',phase:step,n:v.question.n,value:Number(form.elements.choice.value),seconds:Math.min(86400,Math.round(elapsed/1000))});
    };
    clock();
  }
  if(get('nt-opinion'))get('nt-opinion').onclick=()=>{showFeedback=true;draw(true)};
  if(focus&&active()){
    stage.tabIndex=-1;stage.focus({preventScroll:true});screen.scrollIntoView({block:'start'});
  }
}
function enqueue(command){
  state.queue.push(command);
  persist();
  sync();
}
async function sync(){
  if(!state||busy)return;
  clearTimeout(timer);
  const run=state;
  busy=true;retry.hidden=true;
  const writing=run.queue.length>0;
  status.textContent=writing?'Kayıt onayı bekleniyor…':'Oturum kontrol ediliyor…';
  stage.querySelectorAll('input,button').forEach(el=>el.disabled=true);
  try{
    do{
      const command=run.queue[0]||{action:'state'};
      if(command.action==='beginPost'&&window.TOD_ACTIVITY?.drain){
        await window.TOD_ACTIVITY.drain(run);
        if(state!==run)return;
      }
      const controller=new AbortController();
      const timeout=setTimeout(()=>controller.abort(),12000);
      let res,view;
      try{
        res=await fetch('api/olcum.php',{method:'POST',cache:'no-store',redirect:'error',keepalive:command.action==='lessonTime',
          headers:{'Content-Type':'application/json','X-TOD':'site'},signal:controller.signal,
          body:JSON.stringify({...command,token:run.token})});
        view=await res.json();
      }finally{clearTimeout(timeout)}
      if(state!==run)return;
      if(res.status===409){run.queue.shift();persist();busy=false;return sync()}
      if(!res.ok||!view.code||!steps[view.phase]&&view.phase!=='done'){
        if(res.status===404||res.status===422)throw new Error(view.error);
        throw new Error();
      }
      run.view=view;
      if(command.action==='start'){
        window.TOD_LESSON_NAV.resetCore();
        window.TOD_LEARNING_PATH?.clearFieldMarks();
        window.TOD_LEVEL?.resetFieldwork();
      }
      if(command.action==='answer'&&command.phase==='feedback')showFeedback=true;
      run.queue.shift();
      status.textContent=persist()?(writing?'Kaydedildi.':'Oturum güncel.'):'Bu tarayıcı oturumu saklayamıyor. Sayfayı kapatmayın.';
    }while(run.queue.length);
    failures=0;
    busy=false;draw(writing);document.dispatchEvent(new Event('tod:exam'));
  }catch(err){
    if(state!==run)return;
    busy=false;retry.hidden=false;
    const permanent=err.message&&/^(Oturum bulunamadı|Sınıf kodunu|Geçersiz|Gönüllü)/.test(err.message);
    status.textContent=permanent?err.message+' Yeni katılımcı seçeneğiyle baştan başlayabilirsiniz.':
      (writing?'Henüz kaydedilmedi. ':'Bağlantı kurulamadı. ')+'Bağlantı geri geldiğinde tekrar denenecek.';
    if(!permanent)timer=setTimeout(sync,Math.min(60000,3000*2**failures++));
  }
}
function visit(){
  clock();
  if(active()){
    draw();
    if(state&&!busy)sync();
  }
}
get('nt-accept').onchange=()=>start.disabled=!get('nt-accept').checked;
start.onclick=()=>{
  if(!get('nt-accept').checked||busy||state)return;
  const token=Array.from(crypto.getRandomValues(new Uint8Array(32)),b=>b.toString(16).padStart(2,'0')).join('');
  state={token,queue:[]};
  if(!persist()){state=null;status.textContent='Devam edebilmek için tarayıcıda site verilerini saklamaya izin verin.';return}
  draw();
  enqueue({action:'start',group,room,consent:true,courseTiming:true,activityOptIn:!!get('nt-extra')?.checked,age:get('nt-age').value,device:get('nt-device').value});
};
retry.onclick=sync;
get('nt-new').onclick=()=>{
  if(busy||!confirm('Bu tarayıcıdaki mevcut test oturumuna erişim ve gönderilmemiş yanıtlar silinecek. Sunucu kayıtları kalır. Yeni katılımcıya geçilsin mi?'))return;
  clearTimeout(timer);state=null;persist();showFeedback=false;retry.hidden=true;
  get('nt-age').value=get('nt-device').value='';get('nt-accept').checked=false;if(get('nt-extra'))get('nt-extra').checked=false;
  window.TOD_LESSON_NAV.resetCore();window.TOD_LEARNING_PATH?.clearFieldMarks();
  status.textContent='';draw();document.dispatchEvent(new Event('tod:exam'));
};
function beginPost(){
  if(last()?.phase!=='course'||state.queue.some(c=>c.action==='beginPost'))return;
  saveStudy(true);
  window.TOD_ACTIVITY?.stop();
  enqueue({action:'beginPost'});
}
get('fieldwork-progress').onclick=e=>{
  const button=e.target.closest('button:enabled');
  if(!button||busy)return;
  if(button.dataset.fieldworkStep==='post'&&last()?.phase==='course')return beginPost();
  if(last()?.phase==='feedback')showFeedback=true;
  if(state?.queue.length)sync();else draw(true);
};
window.TOD_EXAM={view:last,summary,done,beginPost,courseOrder,recommendation,clear:()=>{clearTimeout(timer);state=null;saveStudy(true);localStorage.removeItem(storeKey)},
  complete(id){
    if(study?.id===id)saveStudy(true);
    if(last()?.phase==='course'&&!last().course.includes(id)&&!state.queue.some(c=>c.action==='lesson'&&c.id===id))enqueue({action:'lesson',id});
  }};
addEventListener('storage',e=>{
  if(e.key===storeKey&&!busy){state=read()[scope]||null;draw();document.dispatchEvent(new Event('tod:exam'))}
});
document.addEventListener('visibilitychange',clock);
addEventListener('online',()=>{if(state?.queue.length||!retry.hidden)sync()});
addEventListener('hashchange',visit);
document.addEventListener('DOMContentLoaded',()=>{
  if(active())visit();else if(state?.queue.length)sync();
  if(location.hash==='#profilim')document.dispatchEvent(new Event('tod:exam'));
});
})();
