import fs from 'node:fs';
import path from 'node:path';

const IMAGE = /\.(jpe?g|png|webp|avif)$/i;

/** Every image in public/<folder>, sorted by filename. Read at build time. */
export function getPhotos(folder: string): string[] {
  const dir = path.join(process.cwd(), 'public', folder);
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir)
    .filter((file) => IMAGE.test(file))
    .sort((a, b) => a.localeCompare(b, undefined, { numeric: true }))
    .map((file) => `/${folder}/${encodeURIComponent(file)}`);
}
