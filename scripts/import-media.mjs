// Lädt die Projektbilder einmalig von der alten WordPress-Seite und speichert sie als WebP
// in den Projektordnern (src/content/projekte/<slug>/images/).
// Aufruf: npm run import-media   (bereits vorhandene Dateien werden übersprungen)
import { readFile, mkdir, access } from 'node:fs/promises';
import { dirname } from 'node:path';
import sharp from 'sharp';

const MAX_WIDTH = 2000;
const manifest = JSON.parse(await readFile(new URL('./media-manifest.json', import.meta.url), 'utf8'));

let ok = 0, skipped = 0, failed = 0;
for (const { url, dest } of manifest) {
  try {
    await access(dest);
    skipped++;
    continue;
  } catch {}
  try {
    const res = await fetch(url);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const buf = Buffer.from(await res.arrayBuffer());
    await mkdir(dirname(dest), { recursive: true });
    if (dest.endsWith('.png')) { const { writeFile } = await import('node:fs/promises'); await writeFile(dest, buf); ok++; console.log('✓', dest); continue; }
    await sharp(buf).rotate().resize({ width: MAX_WIDTH, withoutEnlargement: true }).webp({ quality: 82 }).toFile(dest);
    ok++;
    console.log('✓', dest);
  } catch (err) {
    failed++;
    console.error('✗', url, '-', err.message);
  }
}
console.log(`\nFertig: ${ok} geladen, ${skipped} schon vorhanden, ${failed} fehlgeschlagen.`);
if (failed) process.exit(1);
