// Profil, yalnızca bu tarayıcının eğitim kayıtlarından oluşturulur.
(function(){
'use strict';
const api=window.TOD_DEVICE;
const root=document.getElementById('profile-screen');
if(!api||!root)return;
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const glyphs={
 compass:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M17 7l-3 7-7 3 3-7z',
 star:'M12 2l3 6 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1z',
 shield:'M12 2l9 3v6q0 7-9 11-9-4-9-11V5zM8 11l3 3 5-5',
 peak:'M2 20 10 4l4 8 3-4 6 12zM7 11l3 2 3-2',
 book:'M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14',
 game:'M8 6h8q4 0 5 5l1 6q0 4-4 1l-3-3H9l-3 3q-4 3-4-1l1-6q1-5 5-5ZM6 11h4m-2-2v4m7-2h.1m2.4-2h.1',
 arrow:'M4 12h16m-6-6 6 6-6 6',
 clock:'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M12 7v5l3 2',
 play:'M4 4h16v16H4zM10 8l6 4-6 4z',
 tune:'M3 7h3m5 0h10M6 5h5v4H6zM3 17h10m5 0h3M13 15h5v4h-5z',
 chart:'M3 3v18h18M8 16v-4m5 4V5m5 11V9',
 tag:'M6 3h12v18l-6-4-6 4z',
 tick:'M4 12l5 5L20 6',
 device:'M3 4h18v13H3zM7 21h10m-5-4v4'
};
const icon=name=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${glyphs[name]}"/></svg>`;
const avatars=['compass','star','shield','peak'];
const games={inbox:'Gelen Kutusu Simülatörü',link:'Bağlantı Dedektifi',audio:'Ses mi, Sahte mi?',news:'Haber Dedektifi',profile:'Profil Analisti',order:'Doğru Adımı Sırala',fast:'Hızlı Karar Koridoru'};
const skills={
  mesaj:['Mesajları değerlendirme','oltalama'],adres:['Bağlantı ve QR kodları','baglanti-qr'],
  medya:['Görüntü ve ses doğrulama','yapay-ses'],hesap:['Hesap güvenliği','hesap-koruma'],
  para:['Para talepleri','iban-kiralama'],kurtarma:['Olay sonrası adımlar','kanit-saklama']
};
const names={youth:'Gençler',parents:'Ebeveynler',seniors:'60 yaş ve üzeri'};
const routes={workshop:'kisa-dersler',lesson:'kisa-dersler',course:'kisa-dersler',round:'kategoriler',review:'tekrar-turu',lab:'laboratuvar',recovery:'zarar-kontrolu',decision:'karar-simulatoru',photo:'hangisi-yapay-zeka',sound:'ses-atolyesi',video:'egitim-videolari'};
const kinds={workshop:'Konu alıştırması',lesson:'Bireysel ders',course:'Ortak ders',round:'Başlangıç turu',review:'Tekrar turu',training:'Eğitim oyunu',lab:'Karar karşılaştırması',recovery:'Olay sonrası alıştırması',decision:'Karar provası',photo:'Fotoğraf atölyesi',sound:'Ses atölyesi',video:'Video sonuna ulaşıldı'};
const tabs={summary:'Genel bakış',lessons:'Derslerim',history:'Geçmişim',settings:'Ayarlar'};
const date=(at,clock=false)=>new Date(at).toLocaleString('tr-TR',{day:'numeric',month:'short',year:'numeric',...(clock?{hour:'2-digit',minute:'2-digit'}:{})});
const ymd=d=>[d.getFullYear(),d.getMonth()+1,d.getDate()].join('-');
const level=n=>['','Kolay','Orta','Zor'][n]||'';
const lessons=window.TOD_LESSONS;
const lessonTitle=id=>lessons.find(l=>l.id===id)?.title;
const questionById=new Map(Object.values(window.TOD_DATA).flatMap(g=>g.questions.map(q=>[q.id,q])));
const empty=t=>`<p class="pf-empty">${esc(t)}</p>`;
const link=(url,label,cls='pf-more')=>`<a href="${esc(url)}" class="${cls}">${esc(label)} ${icon('arrow')}</a>`;
const action=(id,label,cls='pf-more')=>`<button type="button" class="${cls}" data-pf="${id}">${esc(label)} ${icon('arrow')}</button>`;
const card=(title,inner,head='',css='')=>`<section class="pf-card ${css}"><div class="pf-head"><h2>${esc(title)}</h2>${head}</div>${inner}</section>`;
const track=(count,total)=>`<span class="pf-track"><i style="width:${total?Math.min(100,count*100/total):0}%"></i></span>`;
let tab='summary', scope='all', lessonFilter='all', range=0, limit=12;
function activity(e){
  const {kind:k,ref}=e;
  const details={
    workshop:lessonTitle(ref),lesson:lessonTitle(ref),course:lessonTitle(ref),round:names[ref],training:games[ref],
    decision:window.TOD_DECISIONS?.find(s=>s.id===ref)?.title,
    lab:window.TOD_LAB_SCENARIOS?.[Number(ref)]?.title,
    video:document.getElementById(ref)?.querySelector('.video-copy h2')?.textContent,
  };
  let href='#'+routes[k];
  if((k==='workshop'||k==='lesson'||k==='course') && details[k])href='#ders-'+(k==='course'?'ortak-':'')+ref;
  if(k==='training')href='egitim-oyunlari.html'+(Object.hasOwn(games,ref)?'#'+ref:'');
  if(k==='video'&&ref.startsWith('video-'))href='#'+ref;
  const title=details[k]||kinds[k];
  const group=['lesson','course'].includes(k)?'lessons':['round','training','review'].includes(k)?'games':k==='video'?'videos':'practice';
  const mark=({games:'game',lessons:'book',videos:'play',practice:'shield'})[group];
  const description=[details[k]&&kinds[k],level(e.level),date(e.at,true)].filter(Boolean).join(' · ');
  const result=e.total?e.correct+' / '+e.total+' '+(['decision','sound','photo'].includes(k)?'güvenli':'doğru'):'Tamamlandı';
  return {title,href,group,mark,description,result};
}
function historyRow(e){
  const a=activity(e);
  return `<a class="pf-item pf-event" href="${esc(a.href)}"><span class="pf-icon">${icon(a.mark)}</span><span><strong>${esc(a.title)}</strong><small>${esc(a.description)}</small></span><span class="pf-result">${esc(a.result)}</span></a>`;
}
function resumeList(states){
  const out=[];
  for(const [id,d] of Object.entries(api.drafts())){
    const n=d.picks.length;
    out.push({title:'Başlangıç turu · '+names[id],resume:id,at:d.at,info:level(d.level)+' · '+n+' / 5 yanıt',mark:'game'});
  }
  const training=api.read('tod-training-rounds-v1',{}).rounds;
  for(const [id,title] of Object.entries(games)){
    const r=training?.[id];
    if(!Array.isArray(r?.ids)||!Array.isArray(r.answers)||!r.ids.length||r.answers.length>r.ids.length)continue;
    out.push({title,href:'egitim-oyunlari.html#'+id,at:r.updated||0,info:'Eğitim oyunu · '+r.answers.length+' / '+r.ids.length+' yanıt',mark:'game'});
  }
  for(const s of states){
    const title=lessonTitle(s.key.replace(/^ortak-/,''));
    if(s.phase==='result'||!title)continue;
    const phase={first:'İlk karar',read:'İnceleme',review:'Çözüm',transfer:'Yeni durum',reason:'Gerekçe',retry:'Ek deneme'}[s.phase];
    out.push({title,href:'#ders-'+s.key,at:s.updated||0,info:(s.key.startsWith('ortak-')?'Ortak ders':'Bireysel ders')+' · '+phase,mark:'book'});
  }
  const vids=api.read('tod-device-videos-v1',{});
  for(const [id,v] of Object.entries(vids)){
    if(!/^video-[a-zA-Z0-9_-]+$/.test(id)||!Number.isSafeInteger(v?.sec)||v.sec<=0)continue;
    const title=document.getElementById(id)?.querySelector('.video-copy h2')?.textContent;
    if(title)out.push({title,href:'#'+id,at:v.at,info:'Videoya devam · '+Math.floor(v.sec/60)+':'+String(v.sec%60).padStart(2,'0'),mark:'play'});
  }
  return out.sort((a,b)=>b.at-a.at);
}
function resumeItem(r){
  const content=`<span class="pf-icon">${icon(r.mark)}</span><span><strong>${esc(r.title)}</strong><small>${esc(r.info)}</small></span>${icon('arrow')}`;
  return r.resume?`<button type="button" class="pf-item" data-pf="resume:${r.resume}">${content}</button>`:
     `<a class="pf-item" href="${esc(r.href)}">${content}</a>`;
}
function recentChart(events){
  const list=[];
  for(let n=6;n>=0;n--){
    const day=new Date();day.setDate(day.getDate()-n);
    const count=events.filter(e=>ymd(new Date(e.at))===ymd(day)).length;
    list.push({day,count});
  }
  const max=Math.max(1,...list.map(v=>v.count));
  const active=list.filter(d=>d.count>0).length;
  return card('Son 7 gün',`<p>${active} aktif gün · ${list.reduce((sum,d)=>sum+d.count,0)} tamamlanan etkinlik</p>
    <div class="pf-week">${list.map(({day,count},i)=>`<div aria-label="${date(day)} · ${count} etkinlik" title="${date(day)} · ${count} etkinlik"><b>${count}</b><span><i style="height:${count*100/max}%"></i></span><small>${i===6?'Bugün':day.toLocaleDateString('tr-TR',{weekday:'short'})}</small></div>`).join('')}</div>`,icon('chart'));
}
function measureCard(){
  return card('Test ve eğitim adımlarım',window.TOD_EXAM?.summary()||'<p>Henüz değerlendirme yok.</p>',link('#olcme','Değerlendirmeye git'),'pf-wide');
}
function reviewList(){
  const items=Object.entries(window.TOD_REVIEW?.getSchedule()||{}).filter(([id])=>questionById.has(id)).sort((a,b)=>a[1].due-b[1].due);
  return card('Tekrar planım',items.length?items.map(([id,s])=>`<div class="pf-review"><span>${esc(questionById.get(id).topic)}</span><b>${s.due<=Date.now()?'Hazır':date(s.due)}</b></div>`).join(''):empty('Yanlış yanıtladığınız oyun soruları için tekrar önerileri burada görünecek.'),link('#tekrar-turu','Tekrara git'));
}
function topicCard(rounds){
  const topics=Object.entries(skills).map(([key,[name,lesson]])=>{
    let total=0,correct=0;
    for(const r of rounds){
      const counts=r.skills?.[key];
      if(!Array.isArray(counts)||counts.length!==2||!counts.every(Number.isInteger)||
        counts[0]<0||counts[0]>counts[1]||counts[1]>5)continue;
      correct+=counts[0];total+=counts[1];
    }
    return {name,lesson,total,correct};
  }).filter(t=>t.total).sort((a,b)=>a.correct/a.total-b.correct/b.total);
  if(!topics.length)return '';
  return card('Konulara göre sonuçlarım',`<p>Başlangıç turlarındaki doğru yanıtlarınız, en çok zorlandığınız konudan başlayarak sıralanır. Tekrar etmek için bir konu seçin.</p>
    <div class="pf-catalog">${topics.map(t=>`<a class="pf-topic" href="#ders-${t.lesson}"><span class="pf-score"><span>${t.name} <b>${t.correct} / ${t.total}</b></span>${track(t.correct,t.total)}</span>${icon('arrow')}</a>`).join('')}</div>`,'','pf-wide');
}
function summary(p,states){
  const rounds=p.events.filter(e=>['round','training'].includes(e.kind));
  const done=states.filter(l=>!l.key.startsWith('ortak-')&&l.phase==='result').length;
  const points=rounds.reduce((a,r)=>a+r.correct,0);
  const answered=rounds.reduce((a,r)=>a+r.total,0);
  const pending=resumeList(states);
  const due=window.TOD_REVIEW?.dueQuestions().length||0;
  const stats=[['book','Bireysel ders',done+' / '+lessons.length],['game','Oyun turu',rounds.length],['chart','Doğru oyun yanıtı',answered?points+' / '+answered:'—'],['clock','Hazır tekrar',due]];
  const scores=api.read('tod-progress-v1',{});
  const scoresList=Object.entries(names).map(([k,name])=>{
    const best=Number.isInteger(scores[k])&&scores[k]>=0&&scores[k]<=100?scores[k]:null;
    return `<div class="pf-score"><div><span>${name}</span><b>${best===null?'Henüz oynanmadı':best+' / 100'}</b></div>${track(best,100)}</div>`;
  }).join('');
  const ongoing=pending.length?pending.slice(0,4).map(resumeItem).join('')+
    (pending.length>4?'<details class="pf-extra"><summary>Diğer '+(pending.length-4)+' etkinliği göster</summary>'+pending.slice(4).map(resumeItem).join('')+'</details>':''):
    `<p>Şu anda yarım kalan bir etkinliğiniz yok.</p>
    ${resumeItem({title:'Kısa dersler',info:'Bir konuyu seçip kendinizi deneyin',href:'#kisa-dersler',mark:'book'})}
    ${resumeItem({title:'Başlangıç turu',info:'5 soru · Süre sınırı yok',href:'#kategoriler',mark:'game'})}`;
  return `<div class="pf-metrics">${stats.map(([i,label,n])=>`<div><span class="pf-icon">${icon(i)}</span><span><strong>${n}</strong><small>${label}</small></span></div>`).join('')}</div>
    <div class="pf-grid">
      ${card(pending.length?'Kaldığım yer':'Sıradaki adımım',ongoing,pending.length?`<span class="pf-badge">${pending.length} etkinlik</span>`:'','pf-resume')}
      ${recentChart(p.events)}
      ${window.TOD_GROWTH?.profile(p,states)||''}
      ${topicCard(rounds)}
      ${measureCard()}
      ${card('En iyi başlangıç puanlarım',scoresList,link('#kategoriler','Tur seç'))}
      ${reviewList()}
      ${card('Son etkinliklerim',p.events.length?p.events.slice(-4).reverse().map(historyRow).join(''):empty('İlk etkinliğinizi tamamladığınızda geçmişiniz burada başlayacak.'),action('tab:history','Tüm geçmiş'),'pf-wide')}
    </div><p class="pf-note">Oyun istatistikleri ve günlük grafik son 500 etkinlik kaydını kullanır. Önceki en iyi puanlar ayrıca korunur.</p>`;
}

const tabsInput=(name,opts,selected,label)=>`<label>${label}<select data-pick="${name}">${Object.entries(opts).map(([key,title])=>`<option value="${key}" ${String(selected)===key?'selected':''}>${title}</option>`).join('')}</select></label>`;
function catalogue(states){
  const filters={all:'Tüm dersler',ongoing:'Başladıklarım',done:'Tamamladıklarım',new:'Başlamadıklarım'};
  const items=lessons.map(l=>{
    const state=states.find(s=>s.key===l.id);
    const status=!state?'new':state.phase==='result'?'done':'ongoing';
    return {l,status,state};
  }).filter(item=>lessonFilter==='all'||item.status===lessonFilter);
  const result=items.map(({l,status,state})=>{
    const name={done:'Tamamlandı',ongoing:'Devam ediyor',new:'Başlamadınız'}[status];
    return `<a class="pf-item" href="#ders-${esc(l.id)}"><span class="pf-icon">${icon(status==='done'?'tick':status==='new'?'book':'clock')}</span><span><strong>${esc(l.title)}</strong><small>${name}${state?' · '+level(state.level):''}</small></span>${icon('arrow')}</a>`;
  }).join('');
  return card('Bireysel derslerim',`<p>Ortak eğitim ayrı takip edilir. Bir ders seçerek kaldığınız adıma dönebilirsiniz.</p><div class="pf-catalog">${result}</div>`+(items.length?'':empty('Bu filtreye uyan ders yok.')),
    tabsInput('lesson',filters,lessonFilter,'Durum'));
}
function filterEvents(events){
  const start=new Date();start.setHours(0,0,0,0);start.setDate(start.getDate()-range+1);
  return events.filter(e=>(scope==='all'||activity(e).group===scope)&&(!range||e.at>=start.getTime())).reverse();
}
function historyPanel(events){
  const filtered=filterEvents(events);
  const controls=tabsInput('scope',{all:'Tüm etkinlikler',lessons:'Dersler',games:'Oyun ve tekrar',practice:'Alıştırmalar',videos:'Videolar'},scope,'Etkinlik')+
    tabsInput('range',{0:'Tüm tarihler',7:'Son 7 gün',30:'Son 30 gün'},range,'Tarih');
  return card('Etkinlik geçmişim',`<div class="pf-controls">${controls}<span role="status">${filtered.length} kayıt</span></div>
    <p>Son 500 tamamlanan etkinlik saklanır. Videolarda yalnızca site oynatıcısında sonuna ulaştıklarınız görünür. YouTube izleme bilgisi alınmaz.</p>
    ${filtered.length?filtered.slice(0,limit).map(historyRow).join(''):empty('Bu seçimde tamamlanmış etkinlik yok.')}
    ${filtered.length>limit?action('more','Daha fazla göster'):''}`,filtered.length?action('csv','CSV indir'):'');
}
function exportHistory(){
  const rows=filterEvents(api.profile().events).map(e=>[date(e.at,true),kinds[e.kind],activity(e).title,level(e.level),e.total?e.correct:'',e.total||'']);
  const cells=[['Tarih','Tür','Etkinlik','Zorluk','Doğru veya güvenli','Toplam'],...rows];
  const csv=cells.map(row=>row.map(value=>'"'+String(value).replace(/^\s*[=+@-]/,m=>"'"+m).replaceAll('"','""')+'"').join(';')).join('\r\n');
  const a=document.createElement('a');
  a.href=URL.createObjectURL(new Blob(['\uFEFF',csv],{type:'text/csv;charset=utf-8'}));
  a.download='etkinlik-gecmisim.csv';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1500);
}
function settings(p){
  const ratings=api.read('tod-difficulty-v1',{}).ratings;
  const chart=Array.isArray(ratings)?ratings.filter(r=>Array.isArray(r)&&[1,2,3].includes(r[1])):[];
  const feedback=['Kolaydı','Tam kararındaydı','Zordu'].map((title,i)=>{
    const n=chart.filter(([,v])=>v===i+1).length;
    return `<div class="pf-score"><div><span>${title}</span><b>${n}</b></div>${track(n,chart.length)}</div>`;
  }).join('');
  return `<div class="pf-grid">
    ${card('Profil simgem',`<p>Ad veya iletişim bilgisi vermeden bir simge seçebilirsiniz.</p><div class="pf-avatars">${avatars.map((i,n)=>`<button data-pf="avatar:${n}" type="button" aria-pressed="${p.avatar===n}">${icon(i)}${api.choices[n]}</button>`).join('')}</div><div id="pf-level"></div>`)}
    ${card('Zorluk değerlendirmelerim',chart.length?feedback+`<p>Her etkinlik ve seviye için son değerlendirmeniz gösterilir.</p>`:empty('Bir etkinliğin sonunda zorlukla ilgili görüşünüzü seçtiğinizde dağılımı burada görebilirsiniz.'))}
    ${card('Cihaz ve gizlilik',`<p>Bu profil, kullandığınız cihazdaki bu tarayıcıya aittir. Aynı tarayıcı profilini kullananlar da ilerlemenizi görebilir. Başka bir cihazda veya tarayıcıda ayrı bir profil oluşur. Tarayıcı verileri silinirse profil kaybolur.</p>
    <p>Kişisel profiliniz proje tablosuna gönderilmez. Gönüllü değerlendirmede yanıtlarınız, soru süreleri, ortak derslerdeki yaklaşık etkin süreler ve tamamlama bilgileri ayrıca sunucuda saklanır. Profilinizi temizlemek daha önce gönderdiğiniz yanıtları silmez.</p>
    <div class="pf-controls">${action('backup','İlerleme yedeğini yönet')}${link('gizlilik.html','Veri kullanımı')}
    <button type="button" data-pf="delete" class="pf-delete">Bu tarayıcıdaki kayıtlarımı sil</button></div>
    <p>İlerleme yedeği en iyi oyun puanlarını, tekrar planını, öğrenme işaretlerini ve metin tercihini taşır. Etkinlik listesini ayrıca Geçmişim bölümünden indirebilirsiniz.</p>`,'','pf-wide')}
  </div>`;
}
function render(){
  const p=api.profile();
  const states=window.TOD_LESSON_NAV?.progress()||[];
  const avatar=avatars[p.avatar];
  const body=tab==='lessons'?catalogue(states):tab==='history'?historyPanel(p.events):tab==='settings'?settings(p):summary(p,states);
  root.innerHTML=`<div class="pf-wrap"><header class="pf-hero">
    <button class="pf-avatar" type="button" data-pf="tab:settings" aria-label="Profil simgesini değiştir">${icon(avatar)}</button>
    <div><span class="pf-label">${icon('device')} Bu tarayıcıdaki profil</span><h1 tabindex="-1" id="profile-title">Profilim</h1>
    <p>${api.choices[p.avatar]} · ${date(p.since)} tarihinde oluşturuldu</p></div>
    <img alt="" src="media/profil-rota.svg" width="460" height="176"></header>
    <nav aria-label="Profil bölümleri" class="pf-tabs">${Object.entries(tabs).map(([k,text],i)=>`<button type="button" data-pf="tab:${k}" ${tab===k?'aria-current="page"':''}>${icon(['chart','book','clock','tune'][i])}${text}</button>`).join('')}</nav>
    ${api.available()?'':'<p class="pf-warning" role="status">Bu tarayıcı kayda izin vermiyor. Sayfayı kapattığınızda ilerleme kaybolabilir.</p>'}
    ${body}</div>`;
  if(tab==='settings'&&window.TOD_LEVEL)root.querySelector('#pf-level').append(window.TOD_LEVEL.picker('general'));
}
root.addEventListener('click',e=>{
  const b=e.target.closest('[data-pf]');if(!b)return;
  const key=b.dataset.pf;
  const [act,val]=key.split(':');
  if(act==='resume')return window.TOD_RESUME_ROUND(val);
  if(act==='csv')return exportHistory();
  if(act==='delete')return document.getElementById('clear-local-data').click();
  if(act==='backup'){
    window.addEventListener('hashchange',()=>{
      const backup=document.getElementById('guest-progress');
      backup.open=true;
      backup.scrollIntoView({block:'center'});
      backup.querySelector('summary').focus({preventScroll:true});
    },{once:true});
    location.hash='ogrenme-yolu';
    return;
  }
  if(act==='tab'){tab=val;limit=12;}
  else if(act==='avatar')api.avatar(Number(val));
  else if(act==='more')limit+=12;
  render();
  const target=root.querySelector('.pf-tabs [aria-current]');
  const focus=act==='tab'?target:root.querySelector('[data-pf="'+key+'"]')||target;
  focus.focus({preventScroll:true});
  if(act==='tab')window.scrollTo(0,0);
});
root.addEventListener('change',e=>{
  const f=e.target.dataset.pick;
  if(!f)return;
  if(f==='scope')scope=e.target.value;
  if(f==='range')range=Number(e.target.value);
  if(f==='lesson')lessonFilter=e.target.value;
  limit=12;render();
  root.querySelector('[data-pick="'+f+'"]').focus({preventScroll:true});
});
window.addEventListener('pageshow',e=>{if(e.persisted&&location.hash==='#profilim')location.reload()});
window.addEventListener('storage',e=>{
  if (location.hash!=='#profilim'||root.hidden||(e.key&&!e.key.startsWith('tod-')))return;
  if ((!e.key || e.key==='tod-device-v1') && e.newValue===null) {
    location.replace('#yerel-kayitlar');
    return;
  }
  if (e.key==='tod-device-videos-v1' && tab!=='summary')return;
  render();
});
document.addEventListener('tod:practice-end',()=>{if(!root.hidden&&tab==='summary')render()});
document.addEventListener('tod:exam',()=>{if(!root.hidden&&tab==='summary')render()});
window.TOD_PROFILE={open(){
  tab='summary';scope='all';range=0;lessonFilter='all';limit=12;
  render();
}};
})();
