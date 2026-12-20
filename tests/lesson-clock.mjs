import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';

// Run the actual assessment client against the temporary PHP test server.
export async function testLessonClock({start,send,admin,origin,token}){
  const request=payload=>send({...payload,token});
  await request({...start,courseTiming:true});
  let view;
  for(let n=0;n<10;n++)view=await request({action:'answer',phase:'pre',n,value:1,seconds:3});
  const events=new EventTarget();
  const fire=type=>events.dispatchEvent(new Event(type));
  const location={search:'?oturum=test&sinif='+start.room,hash:'#ders-ortak-oltalama'};
  const scope='TEST:'+start.room;
  let cache=JSON.stringify({[scope]:{view,token,queue:[]}});
  let now=0,tick,offline=false,focused=true;
  const advance=s=>{now+=s*1000};
  const nodes={};
  const node=id=>nodes[id]??={querySelectorAll:()=>[],querySelector:()=>null,replaceChildren(){}};
  const document=Object.assign(events,{hidden:false,hasFocus:()=>focused,
    getElementById:id=>['nt-question','nt-post'].includes(id)?null:node(id)});
  const window={TOD_LESSON_NAV:{progress:()=>[]}};
  const localStorage={getItem:()=>cache,setItem:(key,val)=>{cache=val}};
  const fetch=async(path,opts)=>{
    if(offline)throw Error('offline');
    return globalThis.fetch(origin+'/'+path,{...opts,headers:{...opts.headers,origin}});
  };
  const saved=()=>JSON.parse(cache)[scope];
  async function flushed(){
    for(let i=0;i<300&&saved().queue.length;i++)await new Promise(resolve=>setTimeout(resolve,10));
    assert.equal(saved().queue.length,0);
    return saved().view;
  }
  vm.runInNewContext(readFileSync('dist/olcum.js','utf8'),{
    window,location,localStorage,document,addEventListener:events.addEventListener.bind(events),
    fetch,URLSearchParams,Event,AbortController,performance:{now:()=>now},
    setTimeout:()=>0,clearTimeout(){},setInterval:fn=>(tick=fn,1),clearInterval(){tick=null}
  });
  fire('DOMContentLoaded');
  const exam=window.TOD_EXAM;
  const sample={phase:'course',course:[],pre:{topics:[2,0,1,1,0]}};
  assert.deepEqual([...exam.courseOrder(sample)],['baglanti-qr','hesap-koruma','iban-kiralama','oltalama']);
  assert.equal(exam.recommendation(sample).id,'baglanti-qr');
  assert.equal(exam.recommendation(sample).label,'Eğitime başla');
  window.TOD_LESSON_NAV.progress=()=>[{key:'ortak-iban-kiralama',phase:'review'}];
  assert.equal(exam.recommendation(sample).id,'iban-kiralama');
  window.TOD_LESSON_NAV.progress=()=>[];
  assert.equal(exam.recommendation({...sample,course:['baglanti-qr']}).id,'hesap-koruma');
  assert.equal(exam.recommendation({...sample,phase:'post'}),null);
  assert.equal(exam.recommendation({...sample,course:exam.courseOrder(sample)}),null);
  assert.equal(exam.recommendation({...sample,pre:{topics:[2,2,2,2,2]}}).id,'oltalama');
  advance(15);tick();
  assert.equal((await flushed()).courseSeconds.oltalama,15);
  advance(2);document.hidden=true;fire('visibilitychange');
  advance(300);document.hidden=false;fire('visibilitychange');
  advance(4);focused=false;fire('blur');
  advance(200);focused=true;fire('focus');
  advance(120);fire('keydown');advance(5);
  window.TOD_EXAM.complete('oltalama');
  const completed=await flushed();
  assert.equal(completed.courseSeconds.oltalama,15+2+4+90+5);
  assert.deepEqual(completed.course,['oltalama']);
  assert.match(node('nt-stage').innerHTML,/1 \/ 4 ders tamamlandı/);
  assert.match(node('nt-stage').innerHTML,/Eğitime devam et/);
  assert.match(node('nt-stage').innerHTML,/Kalan dersleri atla ve son teste geç/);
  assert.notEqual(exam.recommendation().id,'oltalama');
  fire('focus');assert.equal(tick,null);
  location.hash='#ders-hesap-koruma';fire('hashchange');assert.equal(tick,null);
  location.hash='#ders-ortak-baglanti-qr';fire('hashchange');
  offline=true;
  advance(15);tick();await new Promise(resolve=>setImmediate(resolve));
  advance(15);tick();advance(3);fire('pagehide');
  assert.equal(saved().queue.length,1);
  assert.equal(saved().queue[0].seconds,33);
  offline=false;fire('online');await flushed();fire('pageshow');
  advance(6);window.TOD_EXAM.beginPost();
  assert.equal((await flushed()).phase,'post');
  advance(120);fire('focus');assert.equal(tick,null);
  const {sessions}=(await admin({action:'read',rev:1})).books[0].data.TEST;
  const row=sessions.find(r=>r.id===view.code);
  assert.equal(row.progress,1);
  assert.deepEqual(row.courseSeconds,{oltalama:116,'baglanti-qr':39});
  console.log('Ders sayacı · sekme, odak, hareketsizlik, devam, çevrimdışı tekrar ve PHP panel kaydı geçti.');
}
