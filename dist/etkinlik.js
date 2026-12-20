// Yalnız ayrı izin veren oturumlarda, iki test arasında özet kayıt. Ham mesaj ve yanıt yok.
(() => {
'use strict';
const query=new URLSearchParams(location.search);
const role=query.get('oturum')==='test'?'TEST':query.get('oturum')==='pilot'?'PILOT':'SAHA';
const room=(query.get('sinif')||'').toUpperCase();
const scope=role+':'+room;
const session=()=>{
 const s=window.TOD_DEVICE.read('tod-exam-v1',{})?.[scope];
 return s?.view?.activityOptIn&&s.view.phase==='course'&&!s.queue?.some(c=>c.action==='beginPost')?s:null;
};
const key='tod-extra-v1',read=()=>window.TOD_DEVICE.read(key,{})||{};
let active=null,until=0;
const pending=new Set();
function store(bag){try{localStorage.setItem(key,JSON.stringify(bag))}catch{}}
async function send(s,k){
 const id=s.view.code,entry=read()[id]?.[k],tag=id+'|'+k;
 if(!entry?.dirty||pending.has(tag))return;
 pending.add(tag);
 try{
  const bytes=JSON.stringify({token:s.token,action:'activity',key:k,finished:entry.finished,seconds:entry.seconds});
  const res=await fetch('api/olcum.php',{method:'POST',headers:{'X-TOD':'site','Content-Type':'application/json'},body:bytes,keepalive:true,redirect:'error',signal:AbortSignal.timeout(12000)});
  if(!res.ok||!(await res.json()).saved)return;
  const bag=read(),current=bag[id]?.[k];
  if(current&&current.seconds===entry.seconds&&current.finished===entry.finished){current.dirty=false;store(bag)}
 }catch{}finally{
  pending.delete(tag);
  const current=read()[id]?.[k];
  if(current?.dirty&&session()?.view.code===id&&(current.seconds!==entry.seconds||current.finished!==entry.finished))send(s,k);
 }
}
function checkpoint(k,extra,finished){
 const s=session();if(!s)return;
 const bag=read(),row=bag[s.view.code]||={},before=row[k]||{seconds:0,finished:false};
 const sec=Math.min(86400,before.seconds+extra);
 if(row[k]&&sec===before.seconds&&(!finished||before.finished)&&!before.dirty)return;
 row[k]={seconds:sec,finished:before.finished||finished,dirty:true};
 store(bag);send(s,k);
}
function flush(){
 if(!active)return;
 const now=Date.now();
 if(session()?.view.code!==active.code){active=null;return}
 const sec=Math.floor(Math.max(0,Math.min(now,until)-active.at)/1000);
 active.at+=sec*1000;
 if(sec)checkpoint(active.key,sec,false);
}
function stop(kind){
 if(!active||kind&&!active.key.startsWith(kind+':'))return;
 flush();active=null;
}
function start(kind,id){
 const s=session();if(!s)return;
 const k=kind+':'+id;
 if(active?.key===k&&active.code===s.view.code)return;
 stop();active={key:k,at:Date.now(),code:s.view.code};until=document.hidden?0:Date.now()+90000;
 checkpoint(k,0,false);
}
function finish(kind,id){
 const k=kind+':'+(['lab','decision','review','recovery'].includes(kind)?kind:id);
 if(active?.key===k)stop();
 checkpoint(k,0,true);
}
async function drain(run){
 if(!run.view?.activityOptIn||run.view.phase!=='course')return;
 const id=run.view.code,end=Date.now()+1600;
 // The test transition has priority even when optional telemetry is unavailable.
 const sent=new Set();
 while(Date.now()<end){
  const dirty=Object.entries(read()[id]||{}).filter(([,v])=>v.dirty);
  if(!dirty.length)return;
  let waiting=false;
  for(const [k] of dirty){
   if(!pending.has(id+'|'+k)&&!sent.has(k)){sent.add(k);send(run,k)}
   if(pending.has(id+'|'+k))waiting=true;
  }
  if(!waiting)return;
  await new Promise(resolve=>setTimeout(resolve,40));
 }
}
function retry(){
 const s=session();if(!s)return;
 for(const [k,v] of Object.entries(read()[s.view.code]||{}))if(v.dirty)send(s,k);
}
function activity(){
 if(!active||document.hidden)return;
 if(Date.now()>until){flush();if(active)active.at=Date.now()}
 until=Date.now()+90000;
}
for(const name of ['pointerdown','scroll','keydown','touchstart'])document.addEventListener(name,activity,{passive:true,capture:true});
addEventListener('blur',()=>{if(active&&!active.key.startsWith('video:')){flush();until=0}});
addEventListener('focus',activity);
document.addEventListener('visibilitychange',()=>{if(document.hidden){flush();until=0}else activity()});
addEventListener('pagehide',()=>stop());
addEventListener('online',retry);
addEventListener('hashchange',()=>{if(active?.key.startsWith('round:')||!location.hash.startsWith('#ders-')&&['lesson','course'].includes(active?.key.split(':')[0]))stop()});
setInterval(()=>{if(active){flush();if(active?.key.startsWith('video:')&&!document.hidden)activity()}retry()},15000);
if(role!=='SAHA'||room){
 const params=new URLSearchParams();params.set('oturum',role.toLowerCase());if(/^[A-F0-9]{10}$/.test(room))params.set('sinif',room);
 for(const a of document.querySelectorAll('a[href^="egitim-oyunlari.html"],a[href^="index.html"]')){
  const url=new URL(a.href);if(url.origin===location.origin&&!url.search){url.search=params;a.href=url.href}
 }
}
window.TOD_ACTIVITY={start,stop,drain,finish,enabled:()=>!!session()};
})();
