<?php
declare(strict_types=1);
header('Cache-Control: no-store, private, max-age=0');
header('Referrer-Policy: no-referrer');
header('X-Robots-Tag: noindex, nofollow, noarchive');
header('X-Frame-Options: DENY');
header('X-Content-Type-Options: nosniff');
header("Content-Security-Policy: default-src 'none'; base-uri 'none'; frame-ancestors 'none'; frame-src 'self'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; font-src 'self' data:; img-src 'self' data:; media-src 'self'; connect-src 'self'; form-action 'none'; object-src 'none'");
$method = $_SERVER['REQUEST_METHOD'] ?? 'GET';
if ($method === 'POST') {
    $origin = $_SERVER['HTTP_ORIGIN'] ?? '';
    $host = $_SERVER['HTTP_HOST'] ?? '';
    $local = preg_match('/^127\.0\.0\.1:\d+$/D', $host) === 1;
    if ($origin !== ($local ? 'http://' : 'https://') . $host ||
        ($_SERVER['HTTP_X_TOD_PANEL'] ?? '') !== 'v1' ||
        (int)($_SERVER['CONTENT_LENGTH'] ?? 0) !== 32) {
        http_response_code(403);
        exit;
    }
    $file = (getenv('TOD_PRIVATE_DIR') ?: dirname(__DIR__) . '/sibertoplum-private') . '/olcum-site.bin';
    $stream = @fopen($file, 'rb');
    if (!$stream) {http_response_code(503); exit;}
    $expected = fread($stream, 32);
    $proof = file_get_contents('php://input', false, null, 0, 33);
    if (!is_string($proof) || strlen($proof) !== 32 || !hash_equals($expected, hash('sha256', $proof, true))) {
        fclose($stream);
        http_response_code(403);
        exit;
    }
    header('Content-Type: application/octet-stream');
    fpassthru($stream);
    fclose($stream);
    exit;
}
if (!in_array($method, ['HEAD', 'GET'], true)) {
    header('Allow: GET, HEAD, POST');
    http_response_code(405);
    exit;
}
header('Content-Type: text/html; charset=utf-8');
?>
<!doctype html>
<html lang="tr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Ölçüm paneli · Tıklamadan Önce Düşün</title>
<style>
@font-face{font-family:Jakarta;src:url('fonts/plus-jakarta-sans-latin.woff2');font-weight:200 800}
@font-face{font-family:Jakarta;src:url('fonts/plus-jakarta-sans-latin-ext.woff2');font-weight:200 800;unicode-range:U+0100-024F,U+1E00-1EFF}
*{box-sizing:border-box}body{margin:0;background:#f1f5fa;color:#152e48;font:500 15px/1.55 Jakarta,system-ui,sans-serif}
main{min-height:100dvh;padding:22px;display:grid;place-items:center}form{width:min(448px,100%);background:#fff;padding:clamp(22px,5vw,38px);border:1px solid #dfe7f0;border-radius:20px;box-shadow:0 20px 65px #152e480c}
b,header{display:flex;align-items:center;gap:10px;font-weight:800}b{color:#2054a3;font-size:14px}
svg{width:27px}h1{font-size:30px;letter-spacing:-1px;margin:25px 0 6px}p{margin:0 0 19px;color:#506982}
input,button,label{font:inherit;display:block;max-width:100%;width:100%;min-width:0;font-weight:700}
input,button{padding:12px 14px;border-radius:10px;border:1px solid #becde0}
input{margin:7px 0 16px}button{cursor:pointer;color:#fff;background:#174f9f;border:0}
input[type=file]{font-size:13px;color:#344c67}button:hover{background:#123f81}
:focus-visible{outline:3px solid #e4a520;outline-offset:3px}
small{font-size:12px;display:block;color:#53667b;margin-top:14px}
#notice{color:#ac3427;margin:12px 0 0}#notice:empty{display:none}
header{height:49px;justify-content:space-between;background:#10253d;padding:0 16px;color:#fff;font-size:13px}
header button{width:auto;padding:7px 14px;background:#234768}
iframe{display:block;width:100%;height:calc(100dvh - 49px);border:none}
[hidden]{display:none!important}
</style>
</head>
<body>
<main id="gate">
<form id="access" autocomplete="off">
<b><svg aria-hidden="true" viewBox="0 0 24 24"><path d="M12 2 3 5v6c0 5 4 9 9 11 5-2 9-6 9-11V5L12 2ZM8 11l3 3 5-6" stroke="currentColor" fill="none" stroke-width="2"/></svg>Tıklamadan Önce Düşün</b>
<h1>Ölçüm paneli</h1>
<p>Proje ekibine ait erişim dosyasını seçin veya anahtarı girin.</p>
<label>Erişim dosyası<input type="file" id="file" accept=".txt,text/plain"></label>
<label>Erişim anahtarı<input id="key" type="password" autocomplete="off" maxlength="43" spellcheck="false"></label>
<button id="open" type="submit">Paneli aç</button>
<p id="notice" role="alert"></p>
<small>Anahtar yalnızca bu tarayıcıda kullanılır. Panel 30 dakika sonra veya sayfa yenilendiğinde kilitlenir.</small>
</form></main>
<section id="report" hidden><header>Ölçüm paneli<button id="lock">Paneli kilitle</button></header>
<iframe id="view" title="Eğitim sonuçları ve analizler" sandbox="allow-scripts allow-forms allow-modals allow-downloads allow-popups allow-popups-to-escape-sandbox" referrerpolicy="no-referrer"></iframe>
</section>
<script>
'use strict';
const el=id=>document.getElementById(id);
let timeout,accessProof,epoch=0;
window.addEventListener('message',async event=>{
  if(!accessProof||event.source!==el('view').contentWindow||event.data?.type!=='native-request')return;
  const current=epoch;
  let value;
  try{
    const res=await fetch('api/olcum.php',{method:'POST',cache:'no-store',redirect:'error',headers:{
      'Content-Type':'application/json','X-TOD':'site','X-TOD-Proof':accessProof
    },body:JSON.stringify(event.data.input)});
    value=await res.json();
  }catch{value={error:'Sunucuya ulaşılamadı.'}}
  if(current===epoch&&accessProof)event.source.postMessage({type:'native-result',value,base:new URL('index.html',location.href).href},'*');
});
function lock(){
  clearTimeout(timeout);epoch++;accessProof=null;
  el('view').removeAttribute('srcdoc');
  el('report').hidden=true;
  el('gate').hidden=false;
  el('access').reset();
  el('notice').textContent='';
}
el('lock').onclick=lock;
window.addEventListener('pagehide',lock);
window.addEventListener('pageshow',e=>{if(e.persisted)lock()});
el('key').oninput=()=>el('file').value='';
el('file').onchange=()=>el('key').value='';
el('access').onsubmit=async e=>{
  e.preventDefault();
  el('open').disabled=true;
  el('notice').textContent='';
  try{
    const file=el('file').files[0];
    if(file&&file.size>128)throw Error();
    const value=(file?await file.text():el('key').value).trim();
    el('access').reset();
    if(!/^[0-9a-zA-Z_-]{43}$/.test(value))throw Error();
    const bytes=Uint8Array.from(atob(value.replace(/-/g,'+').replace(/_/g,'/')+'='),c=>c.charCodeAt(0));
    const key=await crypto.subtle.importKey('raw',bytes,'AES-GCM',false,['decrypt']);
    const proof=await crypto.subtle.digest('SHA-256',new Uint8Array([...new TextEncoder().encode('tod-panel-v1:'),...bytes]));
    const res=await fetch('panel.php',{method:'POST',headers:{'X-TOD-Panel':'v1'},cache:'no-store',credentials:'omit',redirect:'error',body:proof});
    if(res.status===503){el('notice').textContent='Panel yapılandırması henüz hazır değil.';return}
    if(!res.ok)throw Error();
    const buf=await res.arrayBuffer();
    const page=await crypto.subtle.decrypt({name:'AES-GCM',iv:buf.slice(0,12)},key,buf.slice(12));
    accessProof=Array.from(new Uint8Array(proof),b=>b.toString(16).padStart(2,'0')).join('');
    el('view').srcdoc=new TextDecoder().decode(page);
    el('gate').hidden=true;
    el('report').hidden=false;
    timeout=setTimeout(lock,30*60*1000);
  }catch{
    el('notice').textContent='Panel açılamadı. Erişim dosyasını ve bağlantınızı kontrol edin.';
  }finally{el('access').reset();el('open').disabled=false}
};
</script></body></html>
