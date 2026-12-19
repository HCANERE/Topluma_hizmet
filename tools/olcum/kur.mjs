// The public root is dist/. Private files must never be included in that tree.
import fs from 'node:fs';
import vm from 'node:vm';
import {resolve} from 'node:path';
import {randomBytes,createCipheriv,createHash} from 'node:crypto';
import {base,dir,html} from '../olcum-paneli/kaynak.mjs';
import {fieldworkSource} from '../../scripts/fieldwork-source.mjs';

const dest=resolve(process.env.TOD_PRIVATE_DIR||resolve(base,'sibertoplum-private'));
if(dest.toLowerCase().startsWith(resolve(base,'dist').toLowerCase()))throw Error('Web kökünün dışında bir konum seçin.');
fs.mkdirSync(dest,{recursive:true,mode:0o700});
const src=fieldworkSource('v43');
const bank=vm.runInNewContext(src.slice(0,src.indexOf('function group43('))+
  '\n({skills:SCALE,feedback:FEEDBACK,items:[...bank43("A"),...bank43("B")]})');
bank.items=bank.items.map(({title,choices,id,answerId,skill,reason,level})=>({
  id,title,choices,skill:bank.skills.indexOf(skill),correct:'abc'.indexOf(answerId),reason,
  level:level==='işaret'?'Temel':'Orta',audience:'Herkes'
}));
bank.feedback[1][1][3]='Yanıtı kaydetme';
if(bank.items.length!==20||bank.items.some(q=>q.correct<0||q.skill<0))throw Error('Soru bankası hatalı.');
const real=fs.existsSync(resolve(base,'deployment/saha-v43.gs'));
fs.writeFileSync(resolve(dest,'bank.json'),JSON.stringify(bank),{mode:0o600});
const access=process.env.TOD_PRIVATE_DIR?resolve(dest,'Panel-Erisim.txt'):resolve(dir,'Panel-Erisim.txt');
fs.mkdirSync(dir,{recursive:true});
if(!fs.existsSync(access))fs.writeFileSync(access,randomBytes(32).toString('base64url')+'\n',{mode:0o600,flag:'wx'});
const key=Buffer.from(fs.readFileSync(access,'utf8').trim(),'base64url');
if(key.length!==32)throw Error('Geçersiz anahtar');
const sha=b=>createHash('sha256').update(b).digest();
const iv=randomBytes(12),cipher=createCipheriv('aes-256-gcm',key,iv);
const proof=sha(Buffer.concat([Buffer.from('tod-panel-v1:'),key]));
const payload=Buffer.concat([sha(proof),iv,cipher.update(html('native'),'utf8'),cipher.final(),cipher.getAuthTag()]);
fs.writeFileSync(resolve(dest,'olcum-site.bin'),payload,{mode:0o600});
console.log((real?'Yerel':'Örnek')+' soru seti ve şifreli panel hazır. Erişim dosyası web köküne konmaz.');
