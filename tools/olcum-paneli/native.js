// Runs inside the existing, sandboxed and encrypted report. No key enters this frame.
let classCode='',request=null,baseUrl='',loadedAt=0;
pages.live='Canlı takip';pages.bank='Soru bankası';pages.db='Soru kalitesi';
icons.live=icons.clock;icons.bank=icons.list;
icons.courses='M3 5h11v4H3zM3 14h18v4H3z';
page='live';
const currentRev=()=>Number(book.version.slice(5));
const stepNames={pre:'Ön test',course:'Eğitim',post:'Son test',feedback:'Geri bildirim',done:'Tamamlandı'};
function getNative(input){
  if(request)return;
  request=input;
  parent.postMessage({type:'native-request',input},'*');
}
window.addEventListener('message',e=>{
  if(e.source!==parent||e.data?.type!=='native-result'||!request)return;
  const {base,value}=e.data;
  const cmd=request;request=null;
  if(value.error||!value.books){
    const error=esc(value.error||'Ölçüm alınamadı.');
    if(!book)$('#main').innerHTML=`<p role="alert">${error}</p><button id="reload-native">Yeniden dene</button>`;
    else if(dialog.open)dialog.querySelector('.inside').insertAdjacentHTML('afterbegin',`<p role="alert">${error}</p>`);
    else $('#main').insertAdjacentHTML('afterbegin',`<p role="alert">Bağlantı kesildi. Son okunan kayıtlar gösteriliyor. ${error}</p>`);
    return;
  }
  if(cmd.action!=='read')dialog.close();
  baseUrl=base;
  if(cmd.action==='edit'||(book&&book.version!==value.books[0].version)){classCode='';period={};offset=0;courseFilter='';}
  loadedAt=Date.parse(value.at+'+03:00');
  const focus=document.activeElement?.id;
  init(value,!!book);
  if(focus)document.getElementById(focus)?.focus({preventScroll:true});
});
function nativeToolbar(){
  if(page==='courses')$('.subtitle').textContent='Son test öncesinde tamamlanan derslere göre puan karşılaştırması';
  $('#version').innerHTML=options(book.versions.map(n=>[n,'Site · Sürüm '+n]),currentRev());
  $('.toolbar').insertAdjacentHTML('beforeend',`<label class="select"><select id="nt-room" aria-label="Sınıf">${options([['','Tüm sınıflar'],['none','Sınıfsız'],...book.rooms.map(r=>[r.code,r.label+' · '+r.code])],classCode)}</select></label>`);
  $('#nt-room').onchange=e=>{classCode=e.target.value;period={};offset=0;render()};
  if(page==='live'||page==='bank'||page==='db'){
    $('.actions').innerHTML='<button id="reload-native">Şimdi yenile</button>'+(page==='live'?btn('page:courses','Dersleri karşılaştır')+'<button id="new-room" class="primary">Sınıf oluştur</button>':'');
    $('.chips')?.remove();
    $('.scope span').textContent=cohorts[group]+' · Seçilen sınıf ve sürümdeki tüm tarihler';
  }
}
function runs(){
  return book.data[group].runs.filter(s=>!classCode||(s.room||'none')===classCode).sort((a,b)=>b.updated.localeCompare(a.updated));
}
const tr=cells=>'<tr>'+cells.map(c=>'<td>'+esc(c)+'</td>').join('')+'</tr>';
const classNameFor=code=>book.rooms.find(r=>r.code===code)?.label||'—';
function livePage(){
  const list=runs();
  const counts=Object.keys(stepNames).map(p=>list.filter(s=>s.phase===p).length);
  const room=book.rooms.find(r=>r.code===classCode);
  const share=room?`<button data-class="${room.code}">Katılım QR kodu</button>`:'';
  return `<div class="kpis">
    ${kpi('users','Başlayan',list.length,'Katılımı onaylayan oturum','blue')}
    ${kpi('clock','Ön testte',counts[0],'Henüz bitirmedi','gold')}
    ${kpi('up','Eğitim veya son test',counts[1]+counts[2],counts[1]+' derste · '+counts[2]+' son testte','purple')}
    ${kpi('check','İki testi de bitiren',counts[3]+counts[4],counts[4]+' geri bildirim','green')}</div>`+
    section('Katılım akışı','Son kayıt · '+date(book.at)+' · 15 saniyede bir yenilenir. Dersler isteğe bağlıdır. Sayı, son test öncesinde tamamlanan dersleri gösterir. Sekmelerdeki sayaçlar başlayan herkesi içerir. Analizlere yalnızca tamamlanan testler girer.',
    list.length?table(['Oturum','Sınıf','Aşama','Kaydedilen','Dersler','Ders süresi','Ön','Son','Son kayıt',''],list.map(s=>tr([s.id,classNameFor(s.room),stepNames[s.phase],s.phase==='course'?'Ön test bitti':s.phase==='done'?'✓':s.waiting+' / '+(s.phase==='feedback'?4:10),s.progress+' / 4',studyDuration(courseTotal(s)),s.pre?.score??'—',s.post?.score??'—',date(s.updated)]).replace('</tr>', '<td><button data-run="'+esc(s.id)+'">Yanıtlar</button></td></tr>')).join('')):blank('Bu grupta henüz katılım yok.','Sınıf oluşturabilir veya değerlendirme sayfasını paylaşabilirsiniz.'),share,'tablebox')+
    section('Sınıf bağlantıları','QR kodu seçili gruba ve bu soru sürümüne bağlıdır.',
      `<div class="room-list">${book.rooms.map(r=>`<button data-class="${r.code}">${esc(r.label)} · ${r.code} ↗</button>`).join('')||'Henüz sınıf oluşturulmadı.'}</div>`);
}
function nativeQuality(){
  const list=runs();
  const data=book.items.map(q=>{
    const times=list.map(r=>r.timings[q.id]).filter(Number.isFinite);
    const stalled=list.filter(r=>r.question===q.id&&loadedAt-Date.parse(r.updated+'+03:00')>=1800000).length;
    const reached=times.length+list.filter(r=>r.question===q.id).length;
    const samples=list.filter(r=>r.pre&&r.order[0]===q.id[0]).map(r=>{
      const ok=Number(r.pre.answers[Number(q.id.slice(1))-1]===q.correct);
      return {ok,rest:r.pre.score-10*ok};
    }).sort((a,b)=>a.rest-b.rest);
    const n=samples.length,h=Math.floor(n/3),hits=arr=>sum(arr.map(s=>s.ok));
    const diff=n>=15&&samples[h-1].rest<samples[n-h].rest?(hits(samples.slice(-h))-hits(samples.slice(0,h)))/h:null;
    const easy=hits(samples)/n;
    return tr([q.id,n,pct(hits(samples),n),times.length?num(sum(times)/times.length)+' sn':'—',stalled+' / '+reached+' · '+pct(stalled,reached),num(diff),n<15?'Az veri':easy>=.9?'Çok kolay':easy<=.2?'Çok zor':diff===null?'Dağılım dar':diff<.2?'Ayırt edicilik düşük':'—']);
  });
  return section('Soru bazında değerlendirme','Doğru oranı ön testten hesaplanır. Süre ve bekleme her iki testi kapsar. En az 30 dakikadır bu soruda kalanlar bekliyor sayılır. Kesin terk bilgisi yoktur.',
    table(['Soru','Ön test n','Doğru','Ort. süre','Bekleyen / ulaşan','Ayırt edicilik','İnceleme'],data.join(''))+
    '<p>En az 15 ön testte diğer dokuz soruya göre üst ve alt üçte birlik grupların doğru oranı farkı gösterilir. 0,20 altı fark, %90 ve üzeri ya da %20 ve altı başarı birer inceleme işaretidir.</p>','','tablebox');
}
function bankPage(){
  return section('Soru bankası','Ön ve son test için eşdeğer iki set. Mevcut oturumlar başladıkları sürümle devam eder.',
    book.items.map((q,i)=>`<article class="bank-line"><div><small>${q.id} · ${esc(book.skills[q.skill])} · ${esc(q.audience)} · ${esc(q.level)}</small><p>${esc(q.title)}</p></div><button data-edit="${i}">İncele</button></article>`).join(''));
}
function editQuestion(i){
  const q=book.items[i];
  const select=(id,name,opts,v)=>`<label>${name}<select name="${id}">${options(opts.map(t=>[t,t]),v)}</select></label>`;
  show('Soru '+q.id+' · '+book.skills[q.skill],`<form id="bank-form" class="native-form">
    <p>Bu konudaki soru yerine yeni soru yazabilir veya metni düzenleyebilirsiniz. Kaydettiğinizde yeni sürüm oluşur. Eski sınıf bağlantıları önceki sürümde kalır.</p>
    <label>Soru<textarea name="title" required maxlength="400">${esc(q.title)}</textarea></label>
    ${q.choices.slice(0,3).map((c,k)=>`<label>${'ABC'[k]}<input name="c${k}" value="${esc(c)}" maxlength="160" required></label>`).join('')}
    ${select('correct','Doğru seçenek',['A','B','C'],'ABC'[q.correct])}
    ${select('level','Zorluk',['Temel','Orta','İleri'],q.level)}
    ${select('audience','Kitle',['Herkes','Gençler','Ebeveynler','60+'],q.audience)}
    <label>Görsel, ses veya video<select name="media">${options([['','Yalnızca metin'],...book.mediaOptions.map(m=>[m,m])],q.media||'')}</select></label>
    <p>İçeriği yayımlamadan önce kontrol edin. Doğru yanıtı açıklayan bir eğitim klibini test sorusuna bağlamayın.</p>
    <div id="media-preview"></div>
    <label>Medya açıklaması veya ses dökümü<textarea name="description" maxlength="480">${esc(q.description)}</textarea></label>
    <label>Gerekçe<textarea name="reason" required maxlength="400">${esc(q.reason)}</textarea></label>
    ${currentRev()===book.versions[0]?'<button class="primary">Yeni sürüm olarak kaydet</button>':'Arşiv sürümü'}</form>`);
  const media=$('#bank-form [name=media]');
  media.onchange=()=>{
    const m=media.value;
    const view=$('#media-preview');
    view.replaceChildren();
    $('#bank-form [name=description]').required=!!m;
    if(!m)return;
    const asset=document.createElement(m.endsWith('.mp3')?'audio':m.endsWith('.jpg')?'img':'video');
    asset.controls=true;asset.preload='none';asset.src=new URL('media/'+m,baseUrl).href;
    view.append(asset);
  };
  media.onchange();
  $('#bank-form').onsubmit=e=>{
    e.preventDefault();
    const d=Object.fromEntries(new FormData(e.target));
    getNative({action:'edit',rev:currentRev(),index:i,edit:{...d,correct:'ABC'.indexOf(d.correct),choices:[d.c0,d.c1,d.c2]}});
  };
}
document.addEventListener('click',e=>{
  const b=e.target.closest('button');if(!b)return;
  if(b.dataset.run){
    const run=runs().find(s=>s.id===b.dataset.run);
    if(!run)return;
    const details=Object.entries(run.responses).map(([id,[p,n]])=>{
      const q=book.items.find(q=>q.id===id);
      const feedbackItem=book.feedback[Number(id.slice(1))-1];
      const title=q?q.title:feedbackItem[0];
      const answer=q?q.choices[n]:feedbackItem[1][n];
      const verdict=q?(q.correct===n?'Doğru':n===3?'Emin değil':'Yanlış'):'Geri bildirim';
      return `<article class="bank-line"><div><small>${stepNames[p]} · ${id} · ${run.timings[id]} sn · ${verdict}</small><p>${esc(title)}</p><b>${esc(answer)}</b></div></article>`;
    }).join('');
    show('Oturum '+run.id,courseTimeDetail(run)+(details||'Henüz kaydedilmiş bir yanıt yok.'));
  }
  if(b.id==='reload-native')getNative({action:'read',rev:book?currentRev():undefined});
  if(b.id==='new-room'){
    show('Sınıf oluştur',`<form id="new-class" class="native-form"><label>Sınıf etiketi · Kişi adı yazmayın<input name="label" maxlength="30" required></label><button class="primary">Oluştur</button></form>`);
    $('#new-class').onsubmit=ev=>{ev.preventDefault();getNative({action:'room',rev:currentRev(),label:new FormData(ev.target).get('label')})};
  }
  if(b.dataset.edit)editQuestion(Number(b.dataset.edit));
  if(b.dataset.class){
    const url=new URL(baseUrl);url.searchParams.set('sinif',b.dataset.class);url.searchParams.set('oturum',group.toLowerCase());url.hash='olcme';
    const qr=qrcode(0,'M');qr.addData(url.href);qr.make();
    show(cohorts[group]+' · '+b.dataset.class,`<div class="native-qr">${qr.createSvgTag(5,20)}<a href="${esc(url.href)}" target="_blank" rel="noopener">${esc(url.href)}</a></div>`);
  }
});
getNative({action:'read'});
setInterval(()=>{
  if(!document.hidden&&!dialog.open&&book&&page!=='bank'&&!document.querySelector('input:focus,select:focus'))getNative({action:'read',rev:currentRev()});
},15000);
