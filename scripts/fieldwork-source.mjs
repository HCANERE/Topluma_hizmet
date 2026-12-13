import { existsSync, readFileSync } from 'node:fs';

// Özel saha betikleri yalnız ekipte bulunur. Genel depoda aynı akışı örnek sorularla sınayın.
export function fieldworkSource(version) {
  const names = { v42: 'saha-formlari', v43: 'saha-v43' };
  if (!Object.hasOwn(names, version)) throw new Error('Bilinmeyen saha sürümü');
  const base = new URL('../deployment/' + names[version], import.meta.url);
  const local = new URL(base.href + '.gs');
  const demo = new URL(base.href + '.example.gs');
  return readFileSync(existsSync(local) ? local : demo, 'utf8');
}
