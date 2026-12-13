// Yalnızca yerel prova. Üretim dosyalarına veya Google hesaplarına yazmaz.
import http from 'node:http';
import vm from 'node:vm';
import {readFileSync} from 'node:fs';
import {serveStatic} from './serve.mjs';
import {fieldworkSource} from './fieldwork-source.mjs';
const read=path=>readFileSync(new URL('../'+path,import.meta.url),'utf8');
const api=vm.runInNewContext(fieldworkSource('v43')+'\n({ROLES43, NAMES43, AGREEMENT, FEEDBACK, bank43, analyze43, summarize43})');
const origin='http://127.0.0.1:8794';
const start='/index.html?olcum=v43&oturum=test#olcme';
const entries=[];
const config={version:'v43'};
for(const role of api.ROLES43) config[role]=origin+'/forms/d/e/'+role+'/viewform?entry.1=TODCODEPLACE&entry.2=TODVERSIONPLACE';
const escape=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const page=html=>'<!doctype html><html lang="tr"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Yerel prova · v43</title><style>body{max-width:980px;margin:24px auto;padding:0 14px;color:#102f3d;font:1.2rem/1.55 system-ui;background:#f6f9f9}h1{font-size:1.6rem}fieldset{padding:16px;margin:24px 0;background:white;border:1px solid #afc9c7;border-radius:12px;min-width:0}legend{font-weight:bold}label,button{display:block;padding:10px;cursor:pointer}label:has(:checked){background:#e1f5f2}button{background:#075550;color:white;border:0;border-radius:12px;font:inherit;min-height:48px}a{color:#00605a}td{border-bottom:1px solid #e1e7ed;padding:8px}tr:nth-child(-n+3),tr:nth-child(7),tr:nth-child(12){background:#113644;color:white}div{overflow:auto}</style><body><b>Yerel prova · Google’a gönderilmez</b>'+html+'</body></html>';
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
  const content=questions.map((q,i)=>'<fieldset><legend>'+(i+1)+'. '+escape(q.title)+'</legend>'+q.choices.map((c,j)=>'<label><input type="radio" required name="q'+i+'" value="'+j+'"> '+escape(c)+'</label>').join('')+'</fieldset>').join('');
  return send(page('<h1>'+api.NAMES43[role]+' · '+code+'</h1><form method="post"><label><input type="checkbox" name="demo" required value="yes"> Örnek verilerle deniyorum.</label>'+content+'<button>Prova yanıtını gönder</button></form>'));
});
app.listen(8794,'127.0.0.1',()=>console.log(origin+start));
