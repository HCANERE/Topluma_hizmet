import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import {fieldworkSource} from '../scripts/fieldwork-source.mjs';
const read = path=>fs.readFileSync(new URL('../'+path,import.meta.url),'utf8');
const src=name=>read('dist/'+name);
const run=(name,ctx)=>vm.runInContext(name==='saha-oturumu'?read('tests/legacy-forms.js'):src(name+'.js'),ctx);
const env=(search='')=>vm.createContext({window:{location:{search}},URL,URLSearchParams,document:{getElementById:()=>null}});
const context=env('?olcum=v43&oturum=test');
for(const f of ['data','extra-scenarios','decision-data','egitim-oyunlari','saha-oturumu']) run(f,context);
const {TOD_DATA:bank,TOD_DECISIONS:dec,TOD_TRAINING_GAMES:games,TOD_FIELDWORK:site}=context.window;
const formSource = fieldworkSource('v43');
const api=vm.runInNewContext(formSource+'\n({analyze43,summarize43,read43,order43,bank43,display43,AGREEMENT,FEEDBACK,ROLES43,UNSURE})');
const legacy=env('?olcum=v42');
const defaultView=env();
run('saha-oturumu',defaultView);
assert.equal(defaultView.window.TOD_FIELDWORK.version,'v43');
run('saha-oturumu',legacy);
const oldSite=legacy.window.TOD_FIELDWORK;
assert.equal(oldSite.version,'v42');
assert.equal(site.version,'v43');
const template='https://docs.google.com/forms/d/e/Form43/viewform?entry.152=TODCODEPLACE&entry.208=TODVERSIONPLACE';
for(const char of 'ABCDEFGHIJKLMNOPQRSTUVWXYZ234567'){
  const code='TEST-'+char+'AAAAAAAAAAA';
  assert.equal(site.route('pre',code),'pre'+api.order43(code)[0]);
  assert.equal(site.route('post',code),'post'+api.order43(code)[1]);
  assert.equal(site.route('feedback',code),'feedback');
  assert.equal(oldSite.route('pre',code),'pre');
  assert.equal(new URL(site.formUrl(template,code)).searchParams.get('entry.208'),'v43');
  assert.equal(new URL(oldSite.formUrl(template,code)).searchParams.get('entry.208'),'v42');
}
const published=JSON.parse(src('saha-v43.json'));
assert.deepEqual(Object.keys(published).sort(),['feedback','itemsPerTest','postA','postB','preA','preB','version']);
assert.equal(published.itemsPerTest,10);
assert.equal(published.version,site.version);
const publishedPaths=Array.from(api.ROLES43,role=>new URL(site.formUrl(published[role],'TEST-AAAAAAAAAAAA')).pathname);
assert.equal(new Set(publishedPaths).size,5);
const tests=['A','B'].flatMap(x=>Array.from(api.bank43(x)));
assert.equal(new Set(tests.map(q=>q.title)).size,20);
for(const q of tests){
  const other=tests.find(t=>q.id!==t.id && q.pair===t.pair);
  assert.ok(other && q.level===other.level && q.skill===other.skill);
  assert.equal(new Set(q.choices).size,4);
  assert.equal(q.choices[3],api.UNSURE);
  assert.ok(q.review && q.source.startsWith('https:') && q.reason);
}
function row(code,role,time,score=3){
  const values=role==='feedback'?api.FEEDBACK.map(f=>f[1][0]):api.bank43(role.slice(-1)).map((q,i)=>i<score?q.choices['abc'.indexOf(q.answerId)]:i===9?api.UNSURE:q.choices[('abc'.indexOf(q.answerId)+1)%3]);
  return {code,role,time,version:'v43',consent:api.AGREEMENT,values};
}
const ab='TEST-AAAAAAAAAAAA',ba='TEST-BAAAAAAAAAAA';
for (const [code,letter] of [[ab,'A'],[ba,'B']]) {
  const questions=Array.from(api.bank43(letter));
  assert.equal(questions.length,10);
  const displayed=Array.from(api.display43(letter));
  assert.deepEqual(displayed.map(q=>q.id).sort(),questions.map(q=>q.id).sort());
  assert.equal(new Set(displayed.slice(0,5).map(q=>q.skill)).size,5);
  assert.equal(new Set(questions.map(q=>q.skill)).size,5);
  assert.ok(questions.every(q=>questions.filter(x=>x.skill===q.skill).length===2));
  if (!questions[0].title.startsWith('[Prova]')) {
    const counts=[...'abc'].map(k=>questions.filter(q=>q.answerId===k).length);
    assert.deepEqual(counts.sort(),[3,3,4]);
  }
  for (let n=0;n<=10;n++) {
    const result=api.analyze43([row(code,'pre'+letter,1,n)]).TEST;
    assert.equal(result.sessions.get(code).pre.score,n*10);
  }
  const old=row(code,'pre'+letter,1,5);
  old.values.length=8;
  assert.equal(api.analyze43([old]).TEST.reject.incomplete,1);
}
const first=row(ab,'preA',100),last=row(ab,'postB',200,5);
assert.equal(api.summarize43(api.analyze43([last,first]).TEST).change,20);
const bad=[{...first,version:'v42'},row(ab,'postA',220),row(ab,'postB',50),row(ab,'preA',120,8),row(ab,'postB',230,7),{...first,consent:''},{...last,values:[]},row('ERROR','preA',50)];
const rows=[...bad,last,row(ba,'postA',250,5),first,row(ba,'preB',90),row(ba,'feedback',280),row(ab,'feedback',300),row('PILOT-AAAAAAAAAAAA','preA',120),row('AAAAAAAAAAAA','preA',90)];
const result=api.analyze43(rows);
assert.equal(result.invalidCode,1);
assert.equal(result.PILOT.sessions.size,1);
assert.equal(result.SAHA.sessions.size,1);
assert.deepEqual({...result.TEST.reject},{version:1,route:1,early:1,duplicate:2,incomplete:2});
const report=api.summarize43(result.TEST);
assert.deepEqual([report.preCount,report.matched,report.pre,report.post,report.change,report.positive],[2,2,30,50,20,2]);
assert.equal(result.TEST.sessions.get(ab).post.answers[9],3);
assert.equal(api.summarize43(result.PILOT).change,'—');
assert.ok(!JSON.stringify(report.output).includes(ab));
assert.ok(report.output.every(line=>line.length<=6));
const fields=['code','consent','version',...api.bank43('A').map(q=>q.id)];
const values=[ab,api.AGREEMENT,'v43',...first.values];
const fakeForm={getId:()=>123,getResponses:()=>[{getTimestamp:()=>new Date(100),getItemResponses:()=>fields.map((_,i)=>({getItem:()=>({getId:()=>800+i}),getResponse:()=>values[i]})).reverse()}]};
const config={forms:{preA:{id:123,ready:true,fields:Object.fromEntries(fields.map((k,i)=>[800+i,k]))}}};
assert.equal(JSON.stringify(api.read43(fakeForm,config)[0].values),JSON.stringify(first.values));
assert.throws(()=>api.read43(fakeForm,{forms:{}}));
console.log('v43 synthetic A→B and B→A sessions: 30 → 50, +20 pp. Invalid code, order, duplicate, version, role, consent and missing items excluded.');

let seed=13;
const random=()=>((seed=seed*16807%2147483647)-1)/2147483646;
let cases=0;
for(const [mode,settings] of Object.entries(games.modes)){
  const entries=JSON.parse(src('oyun-'+mode+'.json'));
  cases+=entries.length;
  let seen=[];
  for(let i=0;i<120;i++){
    const audience=['youth','parents','seniors'][i%3];
    const pick=games.selectRound(mode,entries,audience,seen,random);
    assert.equal(new Set(pick.map(q=>q.id)).size,settings.limit);
    assert.ok(pick.every(item=>!seen.includes(item.id)),mode+' repeated '+i);
    assert.equal(pick.filter(q=>q.level==='basic').length,settings.basic);
    if(mode==='audio') assert.equal(pick[0].audience,audience);
    if(['inbox','news','fast','audio'].includes(mode)) assert.ok(new Set(pick.map(q=>q.correct)).size>=({inbox:3,news:3}[mode]||2),mode+' variety');
    seen=pick.map(q=>q.id);
  }
  if(mode==='order')for(const e of entries.filter(x=>x.alsoAccept)){
    assert.ok(games.scoreAnswer(mode,e,e.alsoAccept[0]));
    assert.ok(!games.scoreAnswer(mode,e,e.alsoAccept[0].slice().reverse()));
  }
  if(mode==='fast'||mode==='audio'){
    const max=Math.max(...entries.map(q=>entries.filter(x=>x.correct===q.correct).length));
    assert.ok(max<=entries.length/2);
    console.log(mode+' most frequent action: '+max+'/'+entries.length);
  }
}
assert.equal(cases,77);
const qs=Object.values(bank).flatMap(g=>g.questions);
for(const group of Object.values(bank))for(const skill of ['mesaj','para','hesap','adres','medya','kurtarma']){
  assert.equal(group.questions.filter(q=>q.skill===skill).map(q=>q.level).sort().join(''),'123');
}
assert.deepEqual(['Gençler','Ebeveynler','İleri yaş'].map(group=>dec.filter(q=>q.audience===group).length),[4,4,4]);
function check(name,items){
  const totals=[0,0,0];let singleLongest=0;
  for(const {correct,choices} of items){
    const lengths=choices.map(s=>s.length);
    if(correct===0)totals[0]++;
    if(correct===lengths.indexOf(Math.max(...lengths)))totals[1]++;
    if(correct===lengths.indexOf(Math.min(...lengths)))totals[2]++;
    if(lengths.every((n,i)=>i===correct||n<lengths[correct]))singleLongest++;
  }
  console.log(name+' / '+items.length+' — first, longest, shortest: '+totals.join(', ')+'. Sole longest: '+singleLongest);
  assert.ok(totals.every(n=>n<=items.length/2),name);
}
const legacyItems=Object.values(bank).flatMap(g=>g.questions.slice(0,9));
check('Original questions after rewriting',legacyItems);
check('Initial rounds',qs);
const lessons=new Set();
run('lessons-data',context);
for(const lesson of context.window.TOD_LESSONS) lessons.add(lesson.id);
for(const q of qs){
  assert.ok(lessons.has(q.lesson));
  assert.equal(new Set(q.choiceIds).size,3);
  assert.equal(new Set(q.feedback).size,3);
  assert.equal(q.explanation,q.feedback[q.correct]);
}
for(const [index,old] of [...dec].slice(0,7).entries()) assert.equal(old.stages.length,3,'Legacy decisions '+index);

check('Stories',dec.flatMap(d=>d.stages.map(s=>({correct:s.options.findIndex(o=>o.correct),choices:s.options.map(o=>o.text)}))));
check('A/B',tests.map(q=>({choices:q.choices.slice(0,3),correct:'abc'.indexOf(q.answerId)})));
const cache=vm.runInNewContext(src('service-worker.js')+'\n({CORE,CACHE})',{self:{addEventListener(){}}});
for(const asset of cache.CORE) if(asset!=='./')assert.ok(src(asset.split('?')[0]).length,asset);
for(const mode of Object.keys(games.modes))assert.ok(cache.CORE.includes('oyun-'+mode+'.json?v=46'));
assert.equal(cache.CACHE,'tod-training-v63');
for (const asset of ['onboarding-data.js','onboarding.js','onboarding.css','site-theme.css']) {
  const path = asset + '?v=53';
  assert.ok(cache.CORE.includes(path) && src('index.html').includes('"' + path + '"'), path);
}
for (const name of ['video-data.js','kanal.js','kanal.css']) {
  const path = name + (name==='kanal.js'?'?v=60':'?v=56');
  assert.ok(cache.CORE.includes(path) && src('index.html').includes('"' + path + '"'), path);
}
for (const name of ['lab-scenarios.js','practice.js','laboratuvar.css','portal.js']) {
  const path = name + (['practice.js','portal.js'].includes(name)?'?v=60':'?v=57');
  assert.ok(cache.CORE.includes(path) && src('index.html').includes('"' + path + '"'), path);
}
for (const name of ['lessons.js','lessons.css']) {
  const path = name + (name==='lessons.js'?'?v=62':'?v=55');
  assert.ok(cache.CORE.includes(path) && src('index.html').includes('"' + path + '"'), path);
}
for (const file of ['app.js','learning-path.js','guest-progress.js','olcum.js','olcum.css']) {
  const path=file+(file==='guest-progress.js'?'?v=60':file==='olcum.js'?'?v=63':file==='learning-path.js'?'?v=62':'?v=61');
  assert.ok(cache.CORE.includes(path) && src('index.html').includes('"'+path+'"'),path);
}
for (const asset of ['decision.js','learning-path.css']) {
  const path = asset + (asset==='decision.js'?'?v=60':'?v=54');
  assert.ok(cache.CORE.includes(path) && src('index.html').includes('"' + path + '"'), path);
}
for (const asset of ['zorluk.js?v=51','zorluk.css?v=51']) assert.ok(cache.CORE.includes(asset));
console.log('77 cases, 840 rounds, disjoint replay, quotas and offline assets passed.');

// Exercise the Apps Script setup locally. No Google calls or student responses.
let properties, formCount=0, workbooks=0;
const sheets=new Map(), forms=new Map(), triggers=[];
const chain=(methods={})=>new Proxy(methods,{get:(self,key)=>self[key] ?? function(){return this;}});
function sheet(name) {
  const data=[];
  const object=chain({
    name,data,setFrozenRows(n){assert.equal(n,2);},getCharts:()=>[],newChart:()=>chain(),getRange:(...coords)=>chain({
      setValues(rows){assert.ok(rows.every(r=>r.length===coords[3]));data.push(rows);return this;}
    })
  });
  sheets.set(name,object);
  return object;
}
const book={getId:()=>471,getUrl:()=>'',getSheets:()=>[sheet('Kontrol')],getSheetByName:name=>sheets.get(name),insertSheet:sheet};
function draft(title,publish) {
  assert.equal(publish,false);
  const id='form'+(++formCount), items=[];
  const add=()=>{
    const number=items.length+1;
    const item=chain({getId:()=>number,createResponse:value=>[number,value],setRequired(v){this.required=v;return this;}});
    items.push(item);return item;
  };
  const form=chain({
    getId:()=>id,isPublished:()=>false,getItems:()=>items,getResponses:()=>[],
    addTextItem:add,addMultipleChoiceItem:add,
    addPageBreakItem(){const item=add();item.pageBreak=true;return item;},
    setProgressBar(enabled){this.progress=enabled;return this;},
    setCollectEmail(v){assert.equal(v,false);return this;},
    setDestination(type,bookId){assert.equal(bookId,471);return this;},
    createResponse:()=>{
      const params=new URLSearchParams();
      return {withItemResponse([key,value]){params.set('entry.'+key,value);return this;},
        toPrefilledUrl:()=> 'https://docs.google.com/forms/d/e/'+id+'/viewform?'+params};
    }
  });
  forms.set(id,form);return form;
}
const dependencies={
  LockService:{getScriptLock:()=>chain()},
  PropertiesService:{getScriptProperties:()=>({getProperty:()=>properties,setProperty:(_,v)=>{properties=v;}})},
  FormApp:{create:draft,openById:key=>forms.get(key),createTextValidation:()=>chain(),DestinationType:{SPREADSHEET:'table'}},
  SpreadsheetApp:{create:()=>{workbooks++;return book;},openById:()=>book},Charts:{ChartType:{COLUMN:'chart'}},
  ScriptApp:{getProjectTriggers:()=>triggers,newTrigger:handler=>({forForm(form){this.form=form;return this;},onFormSubmit(){return this;},
    create(){triggers.push({getHandlerFunction:()=>handler,getTriggerSourceId:()=>this.form.getId()});}})},
  console:{log(){}}
};
vm.runInNewContext(formSource+'\nsetup43();setup43();',dependencies);
assert.throws(()=>vm.runInNewContext(formSource+'\nsettings43()',{
  PropertiesService:{getScriptProperties:()=>({getProperty:()=>'{"forms":{},"itemsPerTest":8}'})}
}), /Önceki form yapısı/);
assert.equal(workbooks,1);
assert.equal(forms.size,5);
assert.equal(triggers.length,5);
assert.equal(sheets.size,4);
assert.equal(JSON.parse(properties).itemsPerTest,10);
for(const [role,spec] of Object.entries(JSON.parse(properties).forms)){
  const form=forms.get(spec.id);
  assert.equal(form.progress,role!=='feedback');
  const cuts=form.getItems().map((item,i)=>item.pageBreak===true?i:-1).filter(i=>i>=0);
  assert.deepEqual(cuts,role==='feedback'?[]:[role.startsWith('pre')?10:8]);
  assert.ok(site.formUrl(spec.url,ab));
  assert.equal(Object.keys(spec.fields).length,role==='feedback'?7:role.startsWith('pre')?15:13);
  assert.equal(forms.get(spec.id).getItems().filter(item=>item.required===true).length,role==='feedback'?7:13);
}
console.log('Offline Google adapter test: one isolated workbook, five draft forms, five triggers after two setup passes.');

const handlers={},deleted=[],matched=[];
const offline=vm.createContext({
 self:{location:{origin:'https://example.com'},addEventListener:(key,cb)=>{handlers[key]=cb;},clients:{claim(){}},skipWaiting(){}},
 URL,caches:{keys:async()=>['tod-training-v50','tod-training-v51',cache.CACHE,'unrelated'],delete:async key=>deleted.push(key),
    open:async key=>({match:async r=>{matched.push(key);return 'new';}})}
});
vm.runInContext(src('service-worker.js'),offline);
let done;
handlers.activate({waitUntil:p=>{done=p;}});
await done;
assert.deepEqual(deleted,['tod-training-v50','tod-training-v51']);
const request={method:'GET',url:'https://example.com/data.js?v=47',headers:{has:()=>false}};
handlers.fetch({request,respondWith:p=>{done=p;}});
assert.equal(await done,'new');
assert.deepEqual(matched,[cache.CACHE]);
for(const path of ['api/olcum.php','saha-v43.json','saha-formlari.json?v=1','api/kanal.php','api/kanal.php?kapak=rXSOrJGp-Wk']){
  handlers.fetch({request:{...request,url:'https://example.com/'+path},respondWith:()=>assert.fail('Live configuration and channel requests must bypass the service worker cache')});
}
console.log('Old cache retired, unrelated cache retained, fieldwork config bypasses cache.');
