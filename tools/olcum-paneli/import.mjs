import fs from 'node:fs';
import { load, links, persist } from './kaynak.mjs';
const files = process.argv.slice(2);
if (files.length !== 2) throw Error('İki ayrı Excel dışa aktarımı gerekli.');
const addresses = links();
const books = files.map((file) => ({
  ...load(fs.readFileSync(file), addresses),
  at: fs.statSync(file).mtime.toISOString(),
}));
if (new Set(books.map((b) => b.version)).size !== 2) throw Error('Aynı sürüm iki kez seçildi.');
books.sort((a, b) => b.count - a.count);
persist({ books, at: books[0].at });
console.log('İki tablo okundu. outputs/panel/Olcum-Paneli.html hazır.');
