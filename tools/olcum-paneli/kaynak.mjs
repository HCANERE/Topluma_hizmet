import fs from 'node:fs';
import vm from 'node:vm';
import { spawnSync } from 'node:child_process';
import { homedir } from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
export const base = fileURLToPath(new URL('../../', import.meta.url));
export const dir = path.join(base, 'outputs', 'panel');
const get = (name) => fs.readFileSync(new URL(name, import.meta.url), 'utf8').replaceAll('\r', '');
const readBank = (name) => get('../../deployment/' + name + '.gs');
export function logic(demo = false) {
  const suffix = demo ? '.example' : '';
  const ten = readBank('saha-v43' + suffix),
    five = readBank('saha-formlari' + suffix);
  const oldItems = five.slice(five.indexOf('const sahaSorular'), five.indexOf('const sahaBasliklar'));
  if (!oldItems || !ten.includes('function analyze43(')) throw Error('Özel soru kaynağı bulunamadı.');
  return oldItems + '\n' + ten.slice(0, ten.indexOf('function summarize43(')) + '\n' + get('./model.js');
}
export function readTables(bytes) {
  const bundled = path.join(
    homedir(),
    '.cache',
    'codex-runtimes',
    'codex-primary-runtime',
    'dependencies',
    'python',
    process.platform === 'win32' ? 'python.exe' : 'bin/python3',
  );
  const py = process.env.PANEL_PYTHON || (fs.existsSync(bundled) ? bundled : 'python3');
  const p = spawnSync(py, ['-X', 'utf8', fileURLToPath(new URL('oku.py', import.meta.url))], {
    input: bytes,
    maxBuffer: 36 * 1024 ** 2,
    windowsHide: true,
    timeout: 30000,
  });
  if (p.status !== 0)
    throw Error('Excel dosyası okunamadı. Açık ve aynı düzende bir Sheets dışa aktarımı seçin.');
  return JSON.parse(p.stdout.toString());
}
export function model(tables, book) {
  return vm.runInNewContext(
    logic() + '\npanelModel_(input,book)',
    { input: tables, book },
    { timeout: 15000 },
  );
}
export function load(bytes, links) {
  const tables = readTables(bytes);
  const v = tables['on-test'] ? 'v42' : 'v43';
  return model(tables, links[v]);
}
export function safe(data) {
  return JSON.stringify(data)
    .replaceAll('<', '\\u003c')
    .replaceAll('>', '\\u003e')
    .replaceAll('&', '\\u0026');
}
export function html(mode, snapshot = null) {
  const fonts = ['latin-ext', 'latin']
    .map((name) => {
      const data = fs
        .readFileSync(path.join(base, 'dist/fonts/plus-jakarta-sans-' + name + '.woff2'))
        .toString('base64');
      return (
        '@font-face{font-family:Jakarta;src:url(data:font/woff2;base64,' +
        data +
        ") format('woff2');font-weight:200 800;font-display:swap;" +
        (name === 'latin-ext' ? 'unicode-range:U+0100-024F,U+1E00-1EFF;' : '') +
        '}'
      );
    })
    .join('');
  return get('./index.html')
    .replace('/* STYLES */', () => fonts + get('./panel.css') + '\n' + get('./analiz.css')+(mode==='native'?get('./native.css'):''))
    .replace('/* INIT */', () => 'const MODE=' + safe(mode) + ', INITIAL=' + safe(snapshot) + ';')
    .replace('/* LOGIC */', () => get('./analiz.js') + '\n' + get('./panel.js')+(mode==='native'?'\n'+get('./qr.js')+'\n'+get('./ders-katilimi.js')+'\n'+get('./native.js'):''));
}
export function persist(value) {
  fs.mkdirSync(dir, { recursive: true });
  for (const [name, body] of [
    ['pano.json', safe(value)],
    ['Olcum-Paneli.html', html('offline', value)],
  ]) {
    const dest = path.join(dir, name);
    fs.writeFileSync(dest + '.next', body, { mode: 0o600 });
    fs.renameSync(dest + '.next', dest);
  }
}
export function links() {
  const value = JSON.parse(fs.readFileSync(path.join(dir, 'links.json'), 'utf8'));
  for (const k of ['v42', 'v43'])
    if (!/^https:\/\/docs\.google\.com\/spreadsheets\/d\/[a-zA-Z0-9_-]+\/edit$/.test(value[k]))
      throw Error('Tablo adresi hatalı');
  return value;
}
