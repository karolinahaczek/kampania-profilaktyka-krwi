// Downloads the demo fonts from dafont into public/fonts. They are licensed for personal, non-commercial use only
// (this is a private study project), and the licence does not allow keeping them in the repo.
// Runs before `npm run dev` and `npm run build`; fonts that are already there are skipped.
import { existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { inflateRawSync } from 'node:zlib';

const FONTS = [
  { file: 'kampione.otf', url: 'https://dl.dafont.com/dl/?f=kampione', entry: 'Kampione-DEMO.otf' },
  { file: 'pask.otf', url: 'https://dl.dafont.com/dl/?f=pask', entry: 'Pask-Personal Use.otf' },
];
const DIR = new URL('../public/fonts/', import.meta.url);

// Reads one file out of a zip archive using its central directory
function unzipEntry(zip, name) {
  const end = zip.lastIndexOf(Buffer.from([0x50, 0x4b, 0x05, 0x06]));
  let p = zip.readUInt32LE(end + 16);
  for (let i = 0; i < zip.readUInt16LE(end + 10); i += 1) {
    const method = zip.readUInt16LE(p + 10);
    const size = zip.readUInt32LE(p + 20);
    const nameLen = zip.readUInt16LE(p + 28);
    const extraLen = zip.readUInt16LE(p + 30);
    const commentLen = zip.readUInt16LE(p + 32);
    const local = zip.readUInt32LE(p + 42);
    if (zip.toString('utf8', p + 46, p + 46 + nameLen) === name) {
      const start = local + 30 + zip.readUInt16LE(local + 26) + zip.readUInt16LE(local + 28);
      const data = zip.subarray(start, start + size);
      return method === 0 ? data : inflateRawSync(data);
    }
    p += 46 + nameLen + extraLen + commentLen;
  }
  throw new Error(`${name} not found in archive`);
}

mkdirSync(DIR, { recursive: true });
for (const font of FONTS) {
  const target = new URL(font.file, DIR);
  if (existsSync(target)) continue;
  try {
    const res = await fetch(font.url, { headers: { 'User-Agent': 'Mozilla/5.0' } });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    writeFileSync(target, unzipEntry(Buffer.from(await res.arrayBuffer()), font.entry));
    console.log(`fonts: downloaded ${font.file}`);
  } catch (err) {
    // The site still works with the fallback fonts, so a failed download must not stop dev or build
    console.warn(`fonts: could not download ${font.file} (${err.message}); fallback font will be used`);
  }
}
