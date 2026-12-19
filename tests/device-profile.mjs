import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';

const file = name => readFileSync(new URL('../dist/'+name,import.meta.url),'utf8');
const device = file('cihaz.js');
const storage = () => {
  const map = new Map();
  return {
    get length(){return map.size}, key:i=>[...map.keys()][i],
    getItem: k => map.get(k) ?? null,
    setItem: (k,v) => map.set(k,String(v)),
    removeItem: k => map.delete(k)
  };
};
const questions = [1,2,3,4,5].map(i=>({id:'q'+i,choiceIds:['left','right','other']}));
function tab(localStorage,search='',sessionStorage=storage()){
  const window={TOD_DATA:{youth:{questions}}};
  vm.runInNewContext(device,{window,URLSearchParams,location:{search},localStorage,sessionStorage});
  return window.TOD_DEVICE;
}
const browser=storage();
const a=tab(browser);
const b=tab(browser);
a.avatar(2);
assert.equal(b.profile().avatar,2);
assert.equal(b.profile().since,a.profile().since);
assert.equal(tab(storage()).profile().avatar,0);
a.record('round','youth',2,4,5,{mesaj:[2,3],adres:[2,2],private:'must not persist'});
a.record('round','youth',2,6,5);
a.record('other','private');
a.record('lesson','https://example.org');
assert.equal(b.profile().events.length,1);
assert.equal(b.profile().events[0].skills.mesaj[1],3);
assert.doesNotMatch(browser.getItem('tod-device-v1'),/private|example.org/);

const draft={ids:questions.map(q=>q.id),picks:['right'],level:2,next:false};
a.saveRound('youth',draft);
assert.equal(b.drafts().youth.picks[0],'right');
a.saveRound('youth',{...draft,picks:['not-a-choice']});
assert.equal(b.drafts().youth,undefined);
a.saveRound('youth',{...draft,ids:Array(5).fill('q1')});
assert.equal(b.drafts().youth,undefined);
a.saveRound('youth',draft);
b.saveRound('youth',null);
assert.equal(a.drafts().youth,undefined);
a.video('video-gencler-ludo',35.5);
assert.equal(b.read('tod-device-videos-v1',{})['video-gencler-ludo'].sec,35);
a.video('video-gencler-ludo',0);
assert.deepEqual(Object.keys(b.read('tod-device-videos-v1',{})),[]);

const pilot=tab(browser,'?oturum=pilot');
const test=tab(browser,'?oturum=test');
const previous=tab(browser,'?olcum=v42');
assert.equal(new Set([a,pilot,test,previous].map(x=>x.fieldKey)).size,4);
const personal=['oltalama',{phase:'review'}];
a.saveLessons([personal,['ortak-oltalama',{phase:'result'}]]);
assert.equal(b.loadLessons().length,2);
for(const scope of [test,pilot,previous])assert.equal(scope.loadLessons().length,1);
pilot.saveLessons([personal,['ortak-oltalama',{phase:'transfer'}]]);
assert.equal(a.loadLessons()[1][1].phase,'result');
assert.equal(pilot.loadLessons()[1][1].phase,'transfer');
const session=storage();
session.setItem('tod-lesson-session-v47',JSON.stringify([personal]));
assert.equal(tab(storage(),'',session).loadLessons()[0][0],'oltalama');
assert.equal(session.getItem('tod-lesson-session-v47'),null);
for(let i=0;i<502;i++) a.record('lab',String(i),2);
assert.equal(b.profile().events.length,500);
assert.equal(b.profile().events[0].ref,'2');
browser.setItem('other-site','ok');
a.saveRound('youth',draft);
a.video('video-test',8);
for(const ctx of [test,pilot,previous,a])browser.setItem(ctx.fieldKey+'-position','code:pre');
a.wipe();
for(const ctx of [test,pilot,previous,a]){
  assert.equal(browser.getItem(ctx.fieldKey+'-position'),null);
  assert.equal(ctx.loadLessons().length,0);
}
assert.equal(browser.getItem('other-site'),'ok');
assert.equal(browser.getItem('tod-device-videos-v1'),null);
assert.equal(b.drafts().youth,undefined);
assert.equal(b.profile().events.length,0);
const denied=()=>{throw new Error('storage blocked')};
const tmp=tab({getItem:denied,setItem:denied,removeItem:denied});
tmp.record('lesson','oltalama',1,2,3);
assert.equal(tmp.available(),false);
assert.equal(tmp.profile().events.length,1);

const html=file('index.html');
const sw=file('service-worker.js');
for(const asset of ['cihaz.js?v=60','profil.js?v=61','profil.css?v=60','navigation.css?v=60']){
  assert.ok(html.includes('"'+asset+'"') && sw.includes("'"+asset+"'"),asset);
}
assert.ok(sw.includes('media/profil-rota.svg'));
assert.ok(html.indexOf('cihaz.js?')<html.indexOf('lessons.js?'));
assert.ok(html.indexOf('profil.js?')<html.indexOf('app.js?'));
assert.ok(file('egitim-oyunlari.html').includes('index.html#profilim'));
assert.ok(file('ogrenme/sahte-arama.html').includes('../index.html#profilim'));
console.log('Cihaz profili · kayıt sınırı, sekmeler, dersler, grup ayrımı, video, tur, silme ve çevrimdışı dosyalar geçti.');
