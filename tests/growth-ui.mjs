import {spawn,execFileSync} from 'node:child_process';
import {readFileSync,mkdtempSync,rmSync,writeFileSync,existsSync,unlinkSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {createServer} from 'node:net';
import {once} from 'node:events';
import {join} from 'node:path';
import {createHash,randomBytes} from 'node:crypto';
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
const {chromium}=await import(process.env.TOD_PLAYWRIGHT?pathToFileURL(process.env.TOD_PLAYWRIGHT).href:'playwright');
let browser;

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

  browser=await chromium.launch({headless:true,...(process.env.TOD_CHROME?{executablePath:process.env.TOD_CHROME}:{})});
  const p=await browser.newPage({viewport:{width:375,height:820}});
  p.setDefaultTimeout(4500);
  const errors=[];
  p.on('pageerror',e=>errors.push(e.message));
  await p.route('**/*',r=>r.request().url().startsWith(origin)?r.continue():r.abort());
  const at=s=>p.locator(s).first();
  const go=async hash=>{await p.goto(origin+'/index.html?oturum=test#'+hash);};
  const snap=async name=>{
    if(process.env.TOD_SHOTS)await p.screenshot({path:join(process.env.TOD_SHOTS,name+'.png')});
    assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false,name);
  };
  await go('icerikler');await at('.gd-test').waitFor();await snap('home');
  await at('.gd-test').click();await at('#nt-accept').waitFor();await snap('start');
  assert.equal(await at('#nt-extra').isChecked(),false);
  await at('#nt-extra').check();await at('#nt-accept').check();await at('#fieldwork-begin').click();
  const run=async phase=>{
   for(let i=0;i<10;i++){
    await p.waitForFunction(([phase,i])=>window.TOD_EXAM.view()?.phase===phase&&window.TOD_EXAM.view().question?.n===i,[phase,i]);
    await p.locator('#nt-question input').last().check();await at('#nt-question button').click();
   }
  };
  await run('pre');await at('.gd-recommend').waitFor();
  await at('.gd-recommend').scrollIntoViewIfNeeded();await snap('plan');
  assert.equal(await p.evaluate(()=>window.TOD_EXAM.view().review),undefined);
  await at('.gd-recommend button').click();await at('.gd-box label').click();await at('.gd-box button[type=submit]').click();await snap('activity');
  await at('.gd-close').click();await at('.nt-start').click();await at('.study-option').click();await at('#lesson-work button:visible').click();
  await at('#lesson-work .gd-pill').waitFor();await snap('lesson');await go('olcme');await at('#nt-post').waitFor();
  await p.evaluate(()=>{
    window.TOD_ACTIVITY.start('workshop','banka-promosyon');
    window.TOD_ACTIVITY.finish('workshop','banka-promosyon');
    document.querySelector('#nt-post').click();
  });
  await run('post');
  const saved=await p.evaluate(()=>Object.values(JSON.parse(localStorage.getItem('tod-extra-v1')))[0]['workshop:banka-promosyon']);
  assert.ok(saved.finished&&!saved.dirty);
  await at('.gd-review details').waitFor();assert.equal(await p.locator('.gd-review details').count(),10);
  await at('.gd-review details summary').click();await snap('review');await go('profilim');
  await at('.gd-radar').waitFor();await at('#gd-goal').selectOption('5');await snap('profile');
  assert.equal(await at('#gd-goal').inputValue(),'5');
  assert.ok((await at('.gd-radar svg').boundingBox()).width>130);
  await p.evaluate(()=>{window.print=()=>{window.report=document.querySelector('.gd-paper').innerText}});
  await at('#gd-print').click();assert.ok((await p.evaluate(()=>window.report)).length>60);
  const exercises=await p.evaluate(()=>Object.keys(window.TOD_WORKSHOP.bank));
  assert.equal(exercises.length,18);
  for (const id of exercises){
    await p.evaluate(id=>window.TOD_WORKSHOP.open(id),id);
    const type=await p.evaluate(id=>window.TOD_WORKSHOP.bank[id][6],id);
    for(let i=0;i<(type==='multi'?2:type==='order'?3:1);i++)await at('.gd-box input[value="'+i+'"]').check();
    await at('.gd-box button[type="submit"]').click();
    if(type==='branch')await at('.gd-box [role=status] button').click();
    assert.equal(await p.evaluate(id=>window.TOD_WORKSHOP.history()[id]?.ok,id),true,id);
    await at('.gd-close').click();
  }
  await p.setViewportSize({width:1360,height:900});await snap('wide');
  await p.goto(origin+'/panel.php');await p.locator('#file').setInputFiles(join(dir,'Panel-Erisim.txt'));await p.locator('#open').click();
  const frame=p.frameLocator('#view');await frame.getByText('Etkinlik analizi',{exact:true}).first().click();
  await frame.getByText('İçerik bazında katılım',{exact:true}).waitFor();await snap('panel');
  assert.ok((await frame.locator('body').innerText()).includes('Oltalama nedir?'));
  assert.deepEqual(errors,[]);console.log('18 alıştırma, rapor, hedef, gönüllü geçiş, ayrı izin ve şifreli panel doğrulandı.');
}finally{
 await browser?.close();php?.kill();await new Promise(r=>setTimeout(r,200));rmSync(dir,{recursive:true,force:true});
}