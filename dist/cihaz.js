// Tarayıcıya özel ilerleme. Kimlik, mesaj, URL, saha kodu veya form yanıtı etkinliklere eklenmez.
(function () {
  'use strict';
  const key = 'tod-device-v1';
  const roundKey = 'tod-device-rounds-v1';
  const choices = ['Pusula','Yıldız','Kalkan','Zirve'];
  const kinds = ['workshop','lesson','course','round','training','review','decision','lab','photo','sound','video','recovery'];
  const categories = ['youth','parents','seniors'];
  let persistent = true;
  const memory = new Map();
  function read(name, fallback) {
    let value;
    try { value = localStorage.getItem(name); }
    catch { persistent = false; }
    if (memory.has(name)) value = memory.get(name);
    try { return JSON.parse(value) ?? fallback; } catch { return fallback; }
  }
  function write(name, data) {
    const value = JSON.stringify(data);
    try { localStorage.setItem(name,value); memory.delete(name); }
    catch { persistent = false; memory.set(name,value); }
  }
  const validDate = n => Number.isSafeInteger(n) && n>0 && n<8640000000000000;
  const validScore = e => Number.isInteger(e.total) && e.total>0 && e.total<=100 && Number.isInteger(e.correct) && e.correct>=0 && e.correct<=e.total;
  const validEvent = e => e && kinds.includes(e.kind) && validDate(e.at) && typeof e.ref==='string' &&
    /^[a-zA-Z0-9_-]{1,90}$/.test(e.ref) && [0,1,2,3].includes(e.level) && (e.total===0 || validScore(e));
  function profile() {
    const raw = read(key,null);
    if (!raw || !validDate(raw.since) || !Array.isArray(raw.events)) {
      const initial = {since:Date.now(),avatar:0,events:[]};
      write(key,initial);
      return initial;
    }
    return {since:raw.since,avatar:Number.isInteger(raw.avatar)&&choices[raw.avatar]?raw.avatar:0,
      events:raw.events.filter(validEvent).slice(-500)};
  }
  function record(kind,ref,level=0,correct=0,total=0,skills={}) {
    const e={kind,ref:String(ref),level,correct,total,at:Date.now()};
    if(!validEvent(e))return;
    if(kind==='round'){
      e.skills={};
      for(const topic of ['mesaj','adres','medya','hesap','para','kurtarma']){
        const counts=skills[topic];
        if(Array.isArray(counts)&&validScore({correct:counts[0],total:counts[1]})&&counts[1]<=total)
          e.skills[topic]=counts.slice(0,2);
      }
    }
    const p=profile();
    p.events.push(e);
    window.TOD_ACTIVITY?.finish(kind,e.ref);
    p.events=p.events.slice(-500);
    write(key,p);
  }
  function avatar(index) {
    if (Number.isInteger(index) && choices[index])write(key,{...profile(),avatar:index});
  }
  function drafts() {
    const raw=read(roundKey,{});
    const safe={};
    for(const cat of categories){
      const r=raw[cat];
      const pool=window.TOD_DATA?.[cat]?.questions;
      if(!pool || !validDate(r?.at)|| ![1,2,3].includes(r.level)||!Array.isArray(r.ids)||r.ids.length!==5||
        new Set(r.ids).size!==5||!Array.isArray(r.picks)||r.picks.length>5||
        !r.ids.every((id,i)=>pool.some(q=>q.id===id&&(i>=r.picks.length||q.choiceIds.includes(r.picks[i])))))continue;
      safe[cat]=r;
    }
    return safe;
  }
  function saveRound(cat,round) {
    if(!categories.includes(cat))return;
    const map=drafts();
    if(round)map[cat]={...round,at:Date.now()};
    else delete map[cat];
    write(roundKey,map);
  }
  // Bireysel dersler tüm sekmelerde ortak. Saha dersleri kendi ölçüm grubunda saklanır.
  const params=new URLSearchParams(location.search);
  const role=['test','pilot'].includes(params.get('oturum'))?params.get('oturum'):'saha';
  const version=params.get('olcum')==='v42'?'v1':'v43';
  const fieldKey='tod-fieldwork-code-'+version+(role==='saha'?'':'-'+role);
  const personal='tod-device-lessons-v1';
  const room=(params.get('sinif')||'').toUpperCase();
  const course='tod-device-course-site-'+version+'-'+role+(/^[0-9A-F]{10}$/.test(room)?'-'+room:'');
  const legacy='tod-lesson-session-v47';
  function loadLessons(){
    const combined=[];
    for(const [name,core] of [[personal,false],[course,true]]){
      const list=read(name,[]);
      if(Array.isArray(list))combined.push(...list.filter(row=>Array.isArray(row)&&typeof row[0]==='string'&&row[0].startsWith('ortak-')===core));
    }
    if(!combined.length){
      try{
        const previous=JSON.parse(sessionStorage.getItem(legacy)||'[]');
        if(Array.isArray(previous)&&previous.length){saveLessons(previous);sessionStorage.removeItem(legacy);return previous;}
      }catch{}
    }
    return combined;
  }
  function saveLessons(entries){
    write(personal,entries.filter(([id])=>!id.startsWith('ortak-')));
    write(course,entries.filter(([id])=>id.startsWith('ortak-')));
  }
  const videoKey='tod-device-videos-v1';
  function video(id,seconds){
    if(!/^video-[a-zA-Z0-9_-]{1,80}$/.test(id)||!Number.isFinite(seconds)||seconds<0)return;
    const stored=read(videoKey,{});
    const entries=stored&&typeof stored==='object'&&!Array.isArray(stored)?stored:{};
    if(seconds>=3)entries[id]={sec:Math.floor(seconds),at:Date.now()};
    else delete entries[id];
    write(videoKey,entries);
  }
  function wipe(){
    const names=[key,roundKey,personal,videoKey,course,'tod-workshop-v1','tod-goal-v1','tod-extra-v1'];
    for(let i=0;i<localStorage.length;i++){
      const n=localStorage.key(i);
      if(n?.startsWith('tod-device-course-site-'))names.push(n);
    }
    for(const v of ['v1','v43'])for(const r of ['saha','pilot','test']){
      names.push('tod-device-course-'+v+'-'+r,'tod-fieldwork-code-'+v+(r==='saha'?'':'-'+r)+'-position');
    }
    for(const name of names){memory.delete(name);localStorage.removeItem(name);}
  }
  window.TOD_DEVICE={read,record,profile,avatar,choices,drafts,saveRound,loadLessons,saveLessons,wipe,fieldKey,video,
    available:()=>persistent};
})();
