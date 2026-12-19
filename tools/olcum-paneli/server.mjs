import { createServer } from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { randomBytes } from 'node:crypto';
import { dir, links, load, persist, html } from './kaynak.mjs';

const address = '127.0.0.1',
  port = 8798;
const host = address + ':' + port;
const keyFile = path.join(dir, 'local-key');
const stateFile = path.join(dir, 'pano.json');
if (!fs.existsSync(stateFile))
  throw Error('Önce iki tabloyu içe aktarın. Kurulum için tools/olcum-paneli/README.md belgesine bakın.');
if (!fs.existsSync(keyFile))
  fs.writeFileSync(keyFile, randomBytes(20).toString('hex'), { mode: 0o600, flag: 'wx' });
const endpoint = '/' + fs.readFileSync(keyFile, 'utf8').trim() + '/';
if (!/^\/[a-f0-9]{40}\/$/.test(endpoint)) throw Error('Yerel açılış anahtarı okunamadı.');
const current = () => JSON.parse(fs.readFileSync(stateFile, 'utf8'));
const url = 'http://' + host + endpoint;
const server = createServer(async (req, res) => {
  res.setHeader('Cache-Control', 'private, no-store');
  res.setHeader('Referrer-Policy', 'no-referrer');
  res.setHeader(
    'Content-Security-Policy',
    "default-src 'none'; style-src 'unsafe-inline'; script-src 'unsafe-inline'; font-src data:; img-src data:; connect-src 'self'; frame-ancestors 'none'; base-uri 'none'; form-action 'none'",
  );
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('Cross-Origin-Resource-Policy', 'same-origin');
  const send = (code, value = '', type = 'text/plain') => {
    res.writeHead(code, { 'Content-Type': type + '; charset=utf-8' });
    res.end(value);
  };
  if (req.headers.host !== host) return send(403);
  if (req.method === 'GET' && req.url === endpoint)
    return send(200, html('local', current()), 'text/html');
  if (req.method !== 'POST' || req.url !== endpoint + 'load') return send(404);
  if (req.headers.origin !== 'http://' + host || req.headers['x-panel'] !== 'xlsx') return send(403);
  const limit = 12 * 1024 ** 2;
  if (Number(req.headers['content-length']) > limit) return send(413);
  try {
    const chunks = [];
    let size = 0;
    for await (const chunk of req) {
      if ((size += chunk.length) > limit) return send(413);
      chunks.push(chunk);
    }
    const book = load(Buffer.concat(chunks), links());
    const snap = current();
    const idx = snap.books.findIndex((b) => b.version === book.version);
    if (idx < 0) throw Error('Sürüm bulunamadı.');
    const at = new Date().toISOString();
    snap.books[idx] = { ...book, at };
    snap.at = at;
    persist(snap);
    send(200, JSON.stringify(snap), 'application/json');
  } catch {
    send(400, 'Tablo işlenemedi.');
  }
});
server.listen(port, address, () => console.log('Yerel ölçüm paneli · ' + url));
