import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import {fieldworkSource} from '../scripts/fieldwork-source.mjs';
const read = path=>fs.readFileSync(new URL('../'+path,import.meta.url),'utf8');
const src=name=>read('dist/'+name);
const run=(name,ctx)=>vm.runInContext(src(name+'.js'),ctx);
const env=(search='')=>vm.createContext({window:{location:{search}},URL,URLSearchParams,document:{getElementById:()=>null}});
const context=env('?olcum=v43&oturum=test');
for(const f of ['data','extra-scenarios','decision-data','egitim-oyunlari','saha-oturumu']) run(f,context);
const {TOD_DATA:bank,TOD_DECISIONS:dec,TOD_TRAINING_GAMES:games,TOD_FIELDWORK:site}=context.window;
const formSource = fieldworkSource('v43');
const api=vm.runInNewContext(formSource+'\n({analyze43,summarize43,read43,order43,bank43,AGREEMENT,FEEDBACK,ROLES43,UNSURE})');
const legacy=env();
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
const tests=['A','B'].flatMap(x=>Array.from(api.bank43(x)));
assert.equal(new Set(tests.map(q=>q.title)).size,16);
for(const q of tests){
  const other=tests.find(t=>q.id!==t.id && q.pair===t.pair);
  assert.ok(other && q.level===other.level && q.skill===other.skill);
  assert.equal(new Set(q.choices).size,4);
  assert.equal(q.choices[3],api.UNSURE);
  assert.ok(q.review && q.source.startsWith('https:') && q.reason);
}
function row(code,role,time,score=3){
  const values=role==='feedback'?api.FEEDBACK.map(f=>f[1][0]):api.bank43(role.slice(-1)).map((q,i)=>i<score?q.choices['abc'.indexOf(q.answerId)]:i===7?api.UNSURE:q.choices[('abc'.indexOf(q.answerId)+1)%3]);
  return {code,role,time,version:'v43',consent:api.AGREEMENT,values};
}
const ab='TEST-AAAAAAAAAAAA',ba='TEST-BAAAAAAAAAAA';
const first=row(ab,'preA',100),last=row(ab,'postB',200,5);
assert.equal(api.summarize43(api.analyze43([last,first]).TEST).change,25);
const bad=[{...first,version:'v42'},row(ab,'postA',220),row(ab,'postB',50),row(ab,'preA',120,8),row(ab,'postB',230,7),{...first,consent:''},{...last,values:[]},row('ERROR','preA',50)];
const rows=[...bad,last,row(ba,'postA',250,5),first,row(ba,'preB',90),row(ba,'feedback',280),row(ab,'feedback',300),row('PILOT-AAAAAAAAAAAA','preA',120),row('AAAAAAAAAAAA','preA',90)];
const result=api.analyze43(rows);
assert.equal(result.invalidCode,1);
assert.equal(result.PILOT.sessions.size,1);
assert.equal(result.SAHA.sessions.size,1);
assert.deepEqual({...result.TEST.reject},{version:1,route:1,early:1,duplicate:2,incomplete:2});
const report=api.summarize43(result.TEST);
assert.deepEqual([report.preCount,report.matched,report.pre,report.post,report.change,report.positive],[2,2,37.5,62.5,25,2]);
assert.equal(result.TEST.sessions.get(ab).post.answers[7],3);
assert.equal(api.summarize43(result.PILOT).change,'—');
assert.ok(!JSON.stringify(report.output).includes(ab));
assert.ok(report.output.every(line=>line.length<=6));
const fields=['code','consent','version',...api.bank43('A').map(q=>q.id)];
const values=[ab,api.AGREEMENT,'v43',...first.values];
const fakeForm={getId:()=>123,getResponses:()=>[{getTimestamp:()=>new Date(100),getItemResponses:()=>fields.map((_,i)=>({getItem:()=>({getId:()=>800+i}),getResponse:()=>values[i]})).reverse()}]};
const config={forms:{preA:{id:123,ready:true,fields:Object.fromEntries(fields.map((k,i)=>[800+i,k]))}}};
assert.equal(JSON.stringify(api.read43(fakeForm,config)[0].values),JSON.stringify(first.values));
assert.throws(()=>api.read43(fakeForm,{forms:{}}));
console.log('v43 synthetic A→B and B→A sessions: 37.5 → 62.5, +25 pp. Invalid code, order, duplicate, version, role, consent and missing items excluded.');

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
assert.equal(cache.CACHE,'tod-training-v55');
for (const asset of ['onboarding-data.js','onboarding.js','onboarding.css','portal.js','site-theme.css']) {
  const path = asset + '?v=53';
  assert.ok(cache.CORE.includes(path) && src('index.html').includes('"' + path + '"'), path);
}
for (const name of ['lessons.js','lessons.css']) {
  const path = name + '?v=55';
  assert.ok(cache.CORE.includes(path) && src('index.html').includes('"' + path + '"'), path);
}
for (const asset of ['app.js','decision.js','saha-oturumu.js','learning-path.js','learning-path.css']) {
  const path = asset + '?v=54';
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
    name,data,getCharts:()=>[],newChart:()=>chain(),getRange:(...coords)=>chain({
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
assert.equal(workbooks,1);
assert.equal(forms.size,5);
assert.equal(triggers.length,5);
assert.equal(sheets.size,4);
for(const [role,spec] of Object.entries(JSON.parse(properties).forms)){
  assert.ok(site.formUrl(spec.url,ab));
  assert.equal(Object.keys(spec.fields).length,role==='feedback'?7:role.startsWith('pre')?13:11);
  assert.equal(forms.get(spec.id).getItems().filter(item=>item.required).length,role==='feedback'?7:11);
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
for(const path of ['saha-v43.json','saha-formlari.json?v=1','api/kanal.php','api/kanal.php?kapak=rXSOrJGp-Wk']){
  handlers.fetch({request:{...request,url:'https://example.com/'+path},respondWith:()=>assert.fail('Live configuration and channel requests must bypass the service worker cache')});
}
console.log('Old cache retired, unrelated cache retained, fieldwork config bypasses cache.');
