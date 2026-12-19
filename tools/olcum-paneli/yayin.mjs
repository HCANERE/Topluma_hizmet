import {randomBytes,createCipheriv,createHash} from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import {dir,html} from './kaynak.mjs';

// Only the encrypted file goes into the Plesk private folder. Never package this directory.
const secret = path.join(dir,'Panel-Erisim.txt');
const snapshot=JSON.parse(fs.readFileSync(path.join(dir,'pano.json'),'utf8'));
if(!fs.existsSync(secret)) {
  fs.writeFileSync(secret,randomBytes(32).toString('base64url')+'\n',{flag:'wx',mode:0o600});
}
const text=fs.readFileSync(secret,'utf8').trim();
const key=Buffer.from(text,'base64url');
if(key.length!==32||key.toString('base64url')!==text)throw Error('Erişim dosyası geçersiz.');
const sha = data => createHash('sha256').update(data).digest();
const proof=sha(Buffer.concat([Buffer.from('tod-panel-v1:'),key]));
const iv=randomBytes(12);
const cipher=createCipheriv('aes-256-gcm',key,iv);
const data=Buffer.concat([sha(proof),iv,cipher.update(html('hosted',snapshot),'utf8'),cipher.final(),cipher.getAuthTag()]);
fs.writeFileSync(path.join(dir,'olcum-v1.bin'),data,{mode:0o600});
console.log('Sadece olcum-v1.bin dosyasını sibertoplum-private dizinine aktarın. Panel-Erisim.txt yerelde kalır.');
