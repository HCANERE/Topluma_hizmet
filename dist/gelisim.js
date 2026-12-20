(() => {
'use strict';
const topics=['Mesaj','Doğrulama','Hesap','Para','Ses ve görüntü'];
const ids=['oltalama','baglanti-qr','hesap-koruma','iban-kiralama','yapay-ses'];
const label=['Belge talebini doğrula','Ödeme adresini karşılaştır','Beklenmeyen girişi yönet','Şüpheli transferi durdur','Sesin kaynağını doğrula'];
const escape=s=>String(s).replace(/[&<>"']/g,x=>'&#'+x.charCodeAt()+';');
const W=window.TOD_WORKSHOP;
function scores(v){
 return '<div class="gd-scores">'+topics.map((name,i)=>'<div><span>'+name+'</span><strong>'+v.pre.topics[i]+' / 2</strong><meter min="0" max="2" value="'+v.pre.topics[i]+'" aria-label="'+name+'"></meter></div>').join('')+'</div>';
}
function plan(v){
 if(!v.pre)return '';
 const weak=v.pre.topics.map((score,i)=>({score,i})).sort((a,b)=>a.score-b.score)[0];
 const head=weak.score===2?'Beş konuda da iki doğru yaptınız. Bir örnekle pekiştirin.':topics[weak.i]+' konusunda '+weak.score+' / 2 doğru yaptınız. Önce bu beceriyi deneyin.';
 return '<section class="gd-recommend"><h3>Ön testte hangi konular öne çıktı?</h3>'+scores(v)+'<p>'+head+'</p>'+W.launch(ids[weak.i])+' <small>1 dakika · Test puanına dahil olmaz.</small></section>';
}
function review(v){
 if(!v.post)return '';
 const missing=v.review||[];
 const best=v.post.topics.map((score,i)=>({score,i})).sort((a,b)=>a.score-b.score)[0];
 return '<section class="gd-review"><h3>'+(best.score===2?'Kendinizi yeni bir durumla sınayın':'Sıradaki çalışma · '+label[best.i])+'</h3>'+W.launch(ids[best.i])+
 (missing.length?'<h3>Yanlış ve kararsız kaldığınız sorular</h3><p>Açıklamayı görmek için bir soruyu açın.</p>'+missing.map(m=>'<details><summary>'+escape(m.title)+'</summary><p>Seçiminiz · '+escape(m.pick)+'</p><p><strong>Güvenli yaklaşım</strong> · '+escape(m.note)+'</p>'+W.launch(ids[m.skill])+'</details>').join(''):'')+'</section>';
}
function radar(v){
 if(!v?.pre)return '<p>Beş becerideki başlangıç durumunuzu görmek için <a href="#olcme">ön testi çözün</a>.</p>';
 const point=(i,k)=>[126+94*k*Math.sin(i*2*Math.PI/5),126-94*k*Math.cos(i*2*Math.PI/5)];
 const polygon=(n,c,f)=>'<polygon points="'+topics.map((_,i)=>point(i,Array.isArray(n)?n[i]/2:n).join(',')).join(' ')+'" fill="'+f+'" stroke="'+c+'" stroke-width="2.5"/>';
 return '<div class="gd-radar"><svg aria-hidden="true" viewBox="0 0 252 252">'+polygon(1,'#9cafc1','none')+polygon(.5,'#b2c2d1','none')+
 topics.map((_,i)=>{const [x,y]=point(i,1.18);return '<text x="'+x+'" y="'+(y+5)+'" text-anchor="middle" fill="#112743" font-size="16">'+(i+1)+'</text>'}).join('')+
 polygon(v.pre.topics,'#2255b1','#2255b125')+(v.post?polygon(v.post.topics,'#00745f','#00745f33'):'')+'</svg><div><p><b style="color:#2255b1">Ön test</b>'+(v.post?' → <b style="color:#00745f">Son test</b>':'')+' · 2 soruda doğru</p>'+
 topics.map((name,i)=>'<p>'+(i+1)+'. '+name+' <b>'+v.pre.topics[i]+(v.post?' → '+v.post.topics[i]:'')+'</b></p>').join('')+'</div></div>';
}
const today=()=>{const x=new Date();x.setHours(0,0,0,0);x.setDate(x.getDate()-(x.getDay()+6)%7);return x.getTime()};
function profile(p,states){
 const v=window.TOD_EXAM?.view?.(),completed=v?.course?.length===4||(!v&&states.filter(l=>l.key.startsWith('ortak-')&&l.phase==='result').length===4);
 const weekly=p.events.filter(e=>e.at>=today()).length;
 const goal=[2,3,5,7].find(n=>n===window.TOD_DEVICE.read('tod-goal-v1',3))||3;
 const medals=[[p.events.length>0,'İlk adım'],[p.events.some(e=>e.kind==='workshop'&&e.correct),'Dikkatli karar'],[completed,'Dört ortak ders'],[v?.post,'İki test'],[weekly>=goal,'Haftalık hedef']];
 const h=W.history(),attempted=Object.keys(W.bank).filter(k=>Number.isFinite(h[k]?.due)).sort((a,b)=>h[a].due-h[b].due);
 const due=attempted.filter(id=>h[id].due<=Date.now());
 const scores=v?.post||v?.pre;
 const rank=id=>scores?.topics[W.bank[id][0]]??0;
 const choice=due[0]||Object.keys(W.bank).filter(id=>!attempted.includes(id)).sort((a,b)=>rank(a)-rank(b))[0]||attempted[0];
 return '<section class="pf-card pf-wide gd-profile"><div class="gd-split"><div><h2>Beceri haritam</h2>'+radar(v)+'</div><div><h2>Bu haftaki hedefim</h2><p>Pazartesiden beri '+weekly+' etkinlik tamamladınız.</p><label>Haftalık hedef <select id="gd-goal">'+[2,3,5,7].map(n=>'<option value="'+n+'" '+(n===goal?'selected':'')+'>'+n+' etkinlik</option>').join('')+'</select></label><progress aria-label="Haftalık ilerleme" value="'+Math.min(weekly,goal)+'" max="'+goal+'"></progress><div class="gd-badges">'+medals.map(([ok,n])=>'<span class="'+(ok?'earned':'')+'">'+(ok?'✓ ':'Bekliyor · ')+n+'</span>').join('')+'</div></div></div>'+
 '<h3>'+(due.length?due.length+' alıştırmanın tekrarı geldi':'Önerilen alıştırma')+'</h3>'+W.launch(choice)+
 (attempted.length?'<details><summary>Tekrar takvimim</summary><p>Tekrar aralığı yanlışta 1 güne iner, doğru yanıtlarda 3, 7, 14 ve 30 güne çıkar.</p>'+attempted.map(id=>'<p>'+new Date(h[id].due).toLocaleDateString('tr-TR')+' · '+W.launch(id)+'</p>').join('')+'</details>':'')+
 '<div class="gd-actions"><button id="gd-print">Gelişim raporu · PDF / Yazdır</button>'+(completed?'<button id="gd-cert">Katılım belgesi · PDF / Yazdır</button>':'<small>Katılım belgesi dört ortak dersi tamamladığınızda açılır.</small>')+'</div></section>';
}
function print(cert){
 const v=window.TOD_EXAM.view(),p=window.TOD_DEVICE.profile(),states=window.TOD_LESSON_NAV.progress();
 const list=states.filter(s=>s.phase==='result').map(s=>window.TOD_LESSONS.find(l=>l.id===s.key.replace(/^ortak-/,''))?.title).filter(Boolean);
 const d=document.createElement('article');d.className='gd-paper';
 d.innerHTML='<p>TIKLAMADAN ÖNCE DÜŞÜN</p><h1>'+(cert?'Katılım belgesi':'Gelişim raporu')+'</h1><p>'+new Date().toLocaleDateString('tr-TR')+'</p>'+
 (cert?'<h2>Ortak eğitim tamamlandı</h2><p>Bu cihazda aşağıdaki dört güvenlik dersi tamamlandı.</p><ol>'+ids.slice(0,4).map(id=>'<li>'+escape(window.TOD_LESSONS.find(l=>l.id===id).title)+'</li>').join('')+'</ol><p>Bu kayıt katılımı gösterir. Kimlik doğrulaması veya resmî yeterlilik sağlamaz.</p>':
 '<p>Son 500 etkinlik içinde '+p.events.length+' kayıt · Bu hafta '+p.events.filter(e=>e.at>=today()).length+' tamamlanan etkinlik</p>'+radar(v)+'<p>'+[...new Set(list)].map(escape).join(' · ')+'</p>'+(v?.post?'<p>Ön test '+v.pre.score+' / 100 · Son test '+v.post.score+' / 100</p>':'')+'<p>Önerilen tekrarlar · '+topics.filter((_,i)=>((v?.post||v?.pre)?.topics[i]??2)<2).join(', ')+'</p>')+
 '<p>Güvenli Dijital Toplum · sibertoplum.omeratici.com</p>';
 document.body.append(d);document.body.classList.add('gd-printing');try{window.print()}finally{d.remove();document.body.classList.remove('gd-printing')}
}
document.addEventListener('click',e=>{if(['gd-print','gd-cert'].includes(e.target.id))print(e.target.id==='gd-cert')});
document.addEventListener('change',e=>{if(e.target.id==='gd-goal'){try{localStorage.setItem('tod-goal-v1',JSON.stringify(Number(e.target.value)))}catch{}document.dispatchEvent(new Event('tod:practice-end'))}});
window.TOD_GROWTH={plan,review,profile};
})();
