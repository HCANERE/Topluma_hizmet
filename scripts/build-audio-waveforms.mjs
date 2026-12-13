// Yeni dinleme örnekleri eklendiğinde: node scripts/build-audio-waveforms.mjs
// FFmpeg yalnızca hazırlıkta kullanılır. Ziyaretçinin tarayıcısında çalışmaz.
import { execFileSync } from 'node:child_process';
import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import vm from 'node:vm';

const root = new URL('../dist/', import.meta.url);
const context = { window: {} };
vm.runInNewContext(readFileSync(new URL('ses-verileri.js', root), 'utf8'), context);
const ids = context.window.TOD_LISTENING.flatMap(pair => [pair.human, pair.synthetic]);
const rate = 22050;
const bars = 42;
const waves = [];

for (const id of ids.sort()) {
  if (!/^[a-z0-9]+$/.test(id)) throw new Error('Geçersiz ses kimliği');
  const file = fileURLToPath(new URL('media/duy-' + id + '.mp3', root));
  const data = execFileSync('ffmpeg', ['-v','error','-nostdin','-i',file,'-ac','1','-ar',String(rate),'-f','s16le','-'], { windowsHide: true });
  const n = data.length / 2;
  const rms = Array.from({length: bars}, (_,i) => {
    const begin = Math.floor(n * i / bars);
    const end = Math.floor(n * (i+1) / bars);
    let total = 0;
    for (let j=begin; j<end; j++) total += data.readInt16LE(2*j) ** 2;
    return Math.sqrt(total / (end-begin));
  });
  const peak = Math.max(...rms);
  if (!(peak > 0)) throw new Error('Ses dosyasını kontrol edin ' + id);
  const values = rms.map(x => Math.max(6, Math.round((x/peak) ** .55 * 100)));
  const details = { seconds: Math.round(n * 10 / rate) / 10, bars: values };
  waves.push(`  ${JSON.stringify(id)}: ${JSON.stringify(details)}`);
}

const content = '// Her MP3 için 42 eşit zaman aralığındaki ses düzeyinden hesaplandı.\n' +
  'window.TOD_WAVEFORMS = {\n' + waves.join(',\n') + '\n};\n';
writeFileSync(new URL('ses-dalgalari.js', root), content);
console.log(waves.length, 'ses dalgası hazırlandı.');
