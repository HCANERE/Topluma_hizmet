// Yalnızca yerel prova. Üretim dosyalarına veya Google hesaplarına yazmaz.
import http from 'node:http';
import vm from 'node:vm';
import {readFileSync} from 'node:fs';
import {serveStatic} from './serve.mjs';
import {fieldworkSource} from './fieldwork-source.mjs';
const read=path=>readFileSync(new URL('../'+path,import.meta.url),'utf8');
const api=vm.runInNewContext(fieldworkSource('v43')+'\n({ROLES43, NAMES43, AGREEMENT, FEEDBACK, bank43, display43, analyze43, summarize43})');
const origin='http://127.0.0.1:8794';
const start='/index.html?olcum=v43&oturum=test#olcme';
const entries=[];
const config={version:'v43',itemsPerTest:api.bank43('A').length};
for(const role of api.ROLES43) config[role]=origin+'/forms/d/e/'+role+'/viewform?entry.1=TODCODEPLACE&entry.2=TODVERSIONPLACE';
const escape=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const page=html=>'<!doctype html><html lang="tr"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Yerel prova · v43</title><style>body{max-width:980px;margin:24px auto;padding:0 14px;color:#102f3d;font:1.2rem/1.55 system-ui;background:#f6f9f9}h1{font-size:1.6rem}fieldset{padding:16px;margin:24px 0;background:white;border:1px solid #afc9c7;border-radius:12px;min-width:0}legend{font-weight:bold}label,button{display:block;padding:10px;cursor:pointer}label:has(:checked){background:#e1f5f2}button{background:#075550;color:white;border:0;border-radius:12px;font:inherit;min-height:48px}a{color:#00605a}td{border-bottom:1px solid #e1e7ed;padding:8px}tr:nth-child(-n+3),tr:nth-child(7),tr:nth-child(13){background:#113644;color:white}div{overflow:auto}</style><body><b>Yerel prova · Google’a gönderilmez</b>'+html+'</body></html>';
function showReport(){
  const set=api.analyze43(entries).TEST;
  const {output}=api.summarize43(set);
  const table=output.map(row=>'<tr>'+row.map(x=>'<td>'+escape(x)+'</td>').join('')+'</tr>').join('');
  return page('<h1>Deneme oturumları</h1><p>Yalnız bu yerel sunucu çalışırken tutulan deneme yanıtları özetlenir. Katılımcı verisi kullanmayın.</p><a href="'+start+'">Ölçüme dön</a><div><table>'+table+'</table></div>');
}
const app=http.createServer(async(req,res)=>{
  if(req.headers.host!==new URL(origin).host) return res.writeHead(403).end();
  const url=new URL(req.url,origin);
  const send=(text,type='text/html')=>res.writeHead(200,{'Content-Type':type+';charset=utf-8','Cache-Control':'no-store','X-Content-Type-Options':'nosniff'}).end(text);
  if(url.pathname==='/')return res.writeHead(302,{Location:start}).end();
  if(url.pathname==='/rapor')return send(showReport());
  if(url.pathname==='/service-worker.js')return send('/* Prova sunucusunda çevrimdışı önbellek yok. */','application/javascript');
  if(url.pathname==='/saha-v43.json')return send(JSON.stringify(config),'application/json');
  if(url.pathname==='/saha-formlari.json')return res.writeHead(404).end();
  if(url.pathname==='/index.html'){
    const html=read('dist/index.html')
      .replace(/<p>Katılım gönüllüdür\. Formu açtığınızda[^<]+<\/p>/,'<p><strong>Yerel prova</strong> · Yalnız TEST kodları kullanılır. Seçimler bu bilgisayardaki geçici bellekte kalır. Google’a hiçbir yanıt gönderilmez. <a target="_blank" rel="noopener" href="/rapor">Deneme raporunu aç</a></p>')
      .replaceAll('Google Forms’un','yerel provanın').replaceAll('Google Forms onay','yerel prova onay');
    return send(html);
  }
  if(url.pathname==='/saha-oturumu.js'){
    // Test çiftinin çıkış noktası daima bu yerel sunucudur.
    return send(read('dist/saha-oturumu.js').replace('https://docs.google.com',origin).replace(' · Google Forms',' · Yerel prova'),'application/javascript');
  }
  if(!url.pathname.startsWith('/forms/'))return serveStatic(req,res);
  const role=url.pathname.split('/')[4];
  const code=url.searchParams.get('entry.1');
  if(!api.ROLES43.includes(role)||!/^TEST-[A-Z2-7]{12}$/.test(code)||url.searchParams.get('entry.2')!=='v43') return res.writeHead(400).end();
  const questions=role==='feedback'?api.FEEDBACK.map(([title,choices])=>({title,choices})):api.bank43(role.slice(-1));
  if(req.method==='POST'){
    if(req.headers.origin!==origin || Number(req.headers['content-length'])>2048)return res.writeHead(403).end();
    let body='';
    for await(const part of req){body+=part;if(body.length>2048)return res.writeHead(413).end();}
    const data=new URLSearchParams(body);
    const values=questions.map((q,i)=>q.choices[data.get('q'+i)]);
    if(data.get('demo')!=='yes'||values.some(x=>typeof x!=='string'))return res.writeHead(400).end();
    entries.push({code,role,time:Date.now(),version:'v43',consent:api.AGREEMENT,values});
    res.writeHead(303,{Location:req.url+'&done=1'}).end();
    return;
  }
  if(url.searchParams.has('done'))return send(page('<h1>Prova yanıtı alındı</h1><p>Bu deneme için Google Forms veya Sheets kullanılmadı. Eğitim sayfasından aynı kodla devam edin.</p><a href="/rapor" target="_blank" rel="noopener">Deneme raporuna bakın</a>'));
  const feedback=role==='feedback';
  const ordered=feedback?questions:api.display43(role.slice(-1));
  const fields=ordered.map((q,i)=>{
    const key=feedback?i:questions.findIndex(item=>item.id===q.id);
    const options=q.choices.map((c,j)=>'<label><input type="radio" required name="q'+key+'" value="'+j+'"> '+escape(c)+'</label>').join('');
    return '<fieldset><legend><span>'+(i+1)+' / '+ordered.length+'</span> '+escape(q.title)+'</legend>'+options+'</fieldset>';
  });
  const consent='<label><input type="checkbox" name="demo" required value="yes"> Örnek verilerle deniyorum.</label>';
  const halfway=fields.length/2;
  const pages=feedback?consent+fields.join(''):
    '<section>'+consent+fields.slice(0,halfway).join('')+'<button type="button" id="forward">İkinci bölüme geç →</button></section>'+
    '<section hidden>'+fields.slice(halfway).join('')+'<button class="prev" type="button" id="back">← Önceki bölüm</button></section>';
  return send(page(`<style>
    body{margin:0 auto;padding:8px 14px 30px;font-size:1.05rem;background:#f6f9fa}
    body>b{font-size:.87rem;color:#476070}
    h1{font-size:1.15rem;margin:0 0 4px}
    header{position:sticky;top:0;z-index:1;padding:10px 0 6px;background:#f6f9fa}
    progress{display:block;width:100%;height:12px;accent-color:#07675e;margin:7px 0}
    output{font-weight:700;color:#056255;font-size:.92rem}
    fieldset{padding:12px;margin:18px 0;border-color:#cadeda;scroll-margin-top:125px}
    legend{line-height:1.5;font-size:1.07em}legend span{display:block;color:#09665d;font-size:.9em}
    label{border:1px solid #d5e3e3;margin:6px 0;border-radius:10px;background:#fff;display:flex;gap:.65rem;align-items:center}
    label:has(:checked){border-color:#06665a}input{flex-shrink:0;accent-color:#05685e;width:1.15rem;height:1.15rem;margin:0;scroll-margin-top:120px}
    button{width:100%;font-weight:700;margin-top:10px}button.prev{background:white;border:1px solid #126353;color:#126353}
    [hidden]{display:none}button:focus-visible,label:has(:focus-visible){outline:3px solid #216392}
    @media(max-width:460px){body{padding-inline:8px;font-size:1rem}fieldset{padding:9px}h1{font-size:1.05rem}}
  </style>
  <form method="post">
    <header><h1 tabindex="-1">${escape(api.NAMES43[role])}</h1>
      <output aria-live="polite"></output>
      <progress aria-label="Yanıtlanan sorular" max="${fields.length}" value="0"></progress>
    </header>
    ${pages}
    <button type="submit" ${feedback?'':'hidden'}>Prova yanıtını gönder</button>
  </form>
  <script>
    const form=document.querySelector('form');
    const parts=[...form.querySelectorAll('section')];
    const meter=form.querySelector('progress');
    let current=0;
    function update(){
      meter.value=form.querySelectorAll('input[type=radio]:checked').length;
      const label=parts.length?'Bölüm '+(current+1)+' / 2 · ':'';
      form.querySelector('output').textContent=label+meter.value+' / '+meter.max+' yanıtlandı';
    }
    function show(i){
      current=i;
      parts.forEach((part,n)=>part.hidden=i!==n);
      form.querySelector('button[type=submit]').hidden=i!==1;
      window.scrollTo(0,0);
      form.querySelector('h1').focus({preventScroll:true});
      update();
    }
    form.addEventListener('change',update);
    window.addEventListener('pageshow',update);
    if(parts.length){
      document.getElementById('forward').onclick=()=>{
        const missing=parts[0].querySelector('input:invalid');
        if(missing){missing.closest('fieldset, label').scrollIntoView({block:'start'});missing.reportValidity();return;}
        show(1);
      };
      document.getElementById('back').onclick=()=>show(0);
    }
    update();
  </script>`));
});
app.listen(8794,'127.0.0.1',()=>console.log(origin+start));
