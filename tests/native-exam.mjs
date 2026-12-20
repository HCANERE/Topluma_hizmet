import {spawn,execFileSync} from 'node:child_process';
import {readFileSync,mkdtempSync,rmSync,writeFileSync,existsSync,unlinkSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {createServer} from 'node:net';
import {once} from 'node:events';
import {join} from 'node:path';
import {createHash,randomBytes} from 'node:crypto';
import assert from 'node:assert/strict';
import {testLessonClock} from './lesson-clock.mjs';

const dir=mkdtempSync(join(tmpdir(),'tod-exam-'));
const env={...process.env,TOD_PRIVATE_DIR:dir,TOD_DSN:process.env.TOD_TEST_DSN||''};
const probe=createServer();probe.listen(0,'127.0.0.1');await once(probe,'listening');
const host='127.0.0.1:'+probe.address().port;probe.close();
const origin='http://'+host;
let php;
try{
  execFileSync(process.execPath,['tools/olcum/kur.mjs'],{env,windowsHide:true});
  php=spawn('php',['-S',host,'-t','dist'],{env,windowsHide:true,stdio:['ignore','ignore','pipe']});
  await once(php.stderr,'data');php.stderr.resume();
  const bytes=Buffer.from(readFileSync(join(dir,'Panel-Erisim.txt'),'utf8').trim(),'base64url');
  const proof=createHash('sha256').update('tod-panel-v1:').update(bytes).digest('hex');
  const token=randomBytes(32).toString('hex');
  const send=async(payload,status=200,admin=false,source=origin)=>{
    const r=await fetch(origin+'/api/olcum.php',{method:'POST',headers:{origin:source,'content-type':'application/json','X-TOD':'site',
      ...(admin?{'X-TOD-Proof':proof}:{})},body:JSON.stringify({token,...payload})});
    assert.equal(r.status,status,payload.action);
    const v=await r.json();
    if(!admin)assert.doesNotMatch(JSON.stringify(v),/"(correct|reason|answers|token|answerId)":/);
    return v;
  };
  const admin=payload=>send(payload,200,true);
  const start={action:'start',consent:true,group:'TEST'};
  const answer=(phase,n,value=1,status=200)=>send({action:'answer',phase,n,value,seconds:8},status);
  if(!env.TOD_DSN){
    const config=join(dir,'olcum-mariadb.txt');
    writeFileSync(config,'invalid;host=remote\nexample\nexample\n');
    await send({action:'read'},503,true);
    assert(!existsSync(join(dir,'olcum.sqlite')));
    unlinkSync(config);
  }
  await send({action:'read'},403);
  await send({...start,consent:false},422);
  await send(start,403,false,'https://example.org');
  const {books:[book]}=await admin({action:'room',label:'Deneme',rev:1});
  start.room=book.rooms[0].code;
  const initial=await send(start);
  assert.equal((await send(start)).code,initial.code);
  await send({action:'beginPost'},409);
  await answer('post',0,1,409);await answer('pre',1,2,409);await answer('pre',0,7,422);
  await send({action:'lesson',id:'oltalama'},409);
  await answer('pre',0);await answer('pre',0);
  await answer('pre',0,2,409);
  const partial=(await admin({action:'read'})).books[0].data.TEST;
  assert.equal(partial.runs.length,1);assert.equal(partial.sessions.length,0);
  assert.equal(partial.runs[0].waiting,1);
  const item=book.items[0];
  const edited=await admin({action:'edit',rev:1,index:0,edit:{...item,title:'Yeni sürüm denemesi',media:book.mediaOptions[0],description:'Kurgusal video',choices:item.choices.slice(0,3)}});
  assert.equal(edited.books[0].version,'site-2');
  assert.equal(edited.books[0].items[0].media,book.mediaOptions[0]);
  assert.equal((await send({action:'state'})).rev,1);
  for(let n=1;n<10;n++)await answer('pre',n);
  assert.equal((await send({action:'state'})).phase,'course');
  await send({action:'lessonTime',id:'oltalama',seconds:15},409);
  for(const id of ['oltalama','oltalama','baglanti-qr','hesap-koruma','iban-kiralama'])await send({action:'lesson',id});
  for(let n=0;n<10;n++)await answer('post',n,2);
  for(let n=0;n<4;n++)await answer('feedback',n);
  const result=await send({action:'state'});
  assert.equal(result.phase,'done');
  const {data}= (await admin({action:'read',rev:1})).books[0];
  assert.equal(data.SAHA.sessions.length+data.PILOT.sessions.length,0);
  const row=data.TEST.sessions[0];
  assert.equal(row.id,result.code);assert.equal(row.room,start.room);
  for(const [p,i,v] of [['pre',0,1],['post',1,2]]){
    const score=10*book.items.filter(q=>q.id[0]===row.order[i]&&q.correct===v).length;
    assert.equal(row[p].score,score);assert.equal(result[p].score,score);
    assert.equal(row[p].seconds.length,10);
  }
  assert.equal(row.feedback.answers.length,4);
  assert.equal(Object.keys(row.timings).length,24);
  assert.equal(Object.keys(row.responses).length,24);
  assert.equal(row.progress,4);
  assert.equal(row.courseSeconds,undefined);
  for(const scenario of ['skip','partial','direct']){
    const testToken=randomBytes(32).toString('hex');
    const run=payload=>send({...payload,token:testToken});
    const timing={action:'lessonTime',id:'oltalama',seconds:15,token:testToken};
    await run({...start,courseTiming:true});
    await send(timing,409);
    const respond=(phase,n)=>run({action:'answer',phase,n,value:3,seconds:4});
    for(let n=0;n<10;n++)await respond('pre',n);
    const before=await run({action:'state'});
    assert.equal(before.pre.score,0);
    assert.deepEqual(before.courseSeconds,{});
    await send({...timing,id:'yapay-ses'},422);
    for(const seconds of [-1,0.5,'60',86401])await send({...timing,seconds},422);
    if(scenario==='partial'){
      for(const seconds of [15,45,45,15])await run({...timing,seconds});
      const v=await run({action:'lesson',id:'oltalama'});
      assert.equal(v.courseSeconds.oltalama,45);
      await send({...timing,seconds:56},409);
    }
    if(scenario!=='skip')await run({...timing,id:'baglanti-qr',seconds:11});
    if(scenario!=='direct'){
      await run({action:'beginPost'});
      await run({action:'beginPost'});
      const resumed=await run({action:'state'});
      assert.equal(resumed.phase,'post');
      assert.equal(resumed.question.n,0);
    }
    for(let n=0;n<10;n++)await respond('post',n);
    const result=await run({action:'beginPost'});
    assert.equal(result.phase,'feedback');
    assert.equal(result.post.score,0);
    const panel=(await admin({action:'read',rev:1})).books[0].data.TEST;
    const session=panel.sessions.find(s=>s.id===result.code);
    await send({...timing,id:'iban-kiralama'},409);
    assert.deepEqual(session.completedLessons,scenario==='partial'?['oltalama']:[]);
    assert.deepEqual(session.courseSeconds,scenario==='skip'?{}:scenario==='partial'?{oltalama:45,'baglanti-qr':11}:{'baglanti-qr':11});
    assert.equal(session.progress,scenario==='partial'?1:0);
    assert.equal(Object.keys(session.responses).length,20);
  }
  for(const opted of [false,true]){
    const k=randomBytes(32).toString('hex'),fire=(pl,status=200)=>send({...pl,token:k},status);
    const act={action:'activity',key:'workshop:oltalama',seconds:12,finished:true};
    await fire({...start,activityOptIn:opted,courseTiming:true});await fire(act,409);
    let v;for(let n=0;n<10;n++)v=await fire({action:'answer',phase:'pre',n,value:3,seconds:5});
    assert.equal(v.review,undefined);await fire(act,opted?200:409);
    if(opted){await fire({...act,key:'message:raw'},422);await fire({...act,seconds:1,finished:false});}
    await fire({action:'beginPost'});await fire(act,409);
    for(let n=0;n<10;n++)v=await fire({action:'answer',phase:'post',n,value:3,seconds:5});
    assert.equal(v.review.length,10);
    const row=(await admin({action:'read',rev:v.rev})).books[0].data.TEST.sessions.find(r=>r.id===v.code);
    assert.equal(row.activities?.[act.key]?.seconds,opted?12:undefined);
    assert.equal(row.activities?.[act.key]?.finished,opted?true:undefined);
  }
  await testLessonClock({start,send,admin,origin,token:randomBytes(32).toString('hex')});
  console.log('Ders süreleri · eski oturum, tekrar, yarım ders, atlama, kısmi katılım ve son test sınırı doğrulandı.');
  console.log('Site ölçümü · izin, rol, yalıtım, tekrar, sıra, sürüm, süre, puanlama ve panel eşleşmesi geçti.');
}finally{
  if(php?.pid&&php.exitCode===null){php.kill();await once(php,'exit')}
  rmSync(dir,{recursive:true,force:true,maxRetries:3});
}
