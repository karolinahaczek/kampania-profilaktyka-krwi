// Downloads the demo fonts from dafont into public/fonts. They are licensed for personal, non-commercial use only
// (this is a private study project), and the licence does not allow keeping them in the repo.
// Runs before `npm run dev` and `npm run build`; fonts that are already there are skipped.
import { createHash } from 'node:crypto';
import { existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { inflateRawSync } from 'node:zlib';

const FONTS = [
  {
    file: 'kampione.otf',
    url: 'https://dl.dafont.com/dl/?f=kampione',
    entry: 'Kampione-DEMO.otf',
    sha256: 'b1e941e2dbbbd5f145813dab4b4cf6817d543070ae9d34a9c3fa33aafbab4796',
  },
  {
    file: 'pask.otf',
    url: 'https://dl.dafont.com/dl/?f=pask',
    entry: 'Pask-Personal Use.otf',
    sha256: 'e41c892a950280058f0fbc79fadb83829e09de958e88e5b154ae1cfe57a90c60',
  },
];
// Limits for the download, so a slow or oversized response cannot hang or flood the build
const TIMEOUT_MS = 20_000;
const MAX_BYTES = 2 * 1024 * 1024;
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
      return method === 0 ? data : inflateRawSync(data, { maxOutputLength: MAX_BYTES });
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
    const res = await fetch(font.url, { headers: { 'User-Agent': 'Mozilla/5.0' }, signal: AbortSignal.timeout(TIMEOUT_MS) });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const zip = Buffer.from(await res.arrayBuffer());
    if (zip.length > MAX_BYTES) throw new Error('archive too large');
    const data = unzipEntry(zip, font.entry);
    // Only the exact font file that was checked is accepted; anything else is dropped
    const hash = createHash('sha256').update(data).digest('hex');
    if (hash !== font.sha256) throw new Error('checksum mismatch');
    writeFileSync(target, data);
    console.log(`fonts: downloaded ${font.file}`);
  } catch (err) {
    // The site still works with the fallback fonts, so a failed download must not stop dev or build
    console.warn(`fonts: could not download ${font.file} (${err.message}); fallback font will be used`);
  }
}
