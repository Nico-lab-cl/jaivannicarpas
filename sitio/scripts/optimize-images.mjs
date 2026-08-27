/* Turns the raw phone archive into web assets.

   The source photos are full-resolution phone stills — ~2 MB each, 4032px on the
   long edge, and several carry EXIF orientation flags that browsers apply but
   naive resizers ignore (the design system's caveat 4). sharp's .rotate() with no
   argument bakes the EXIF orientation into the pixels and then strips the tag, so
   the output is upright everywhere.

   Two widths per photo, because the site uses each photo at two very different
   sizes and shipping one is either blurry in the hero or wasteful in a card:
     -1600.webp  heroes, PhotoBand strips, lightbox
     -800.webp   case cards, service cards, thumbnails
   Both are served through <img srcset>, so the browser picks.

   Usage: node scripts/optimize-images.mjs */
import sharp from 'sharp';
import { readdirSync, mkdirSync, statSync, copyFileSync } from 'node:fs';
import { dirname, join, parse } from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = dirname(fileURLToPath(import.meta.url));
const SRC = join(HERE, '..', '..', 'design-system', 'assets');
const OUT = join(HERE, '..', 'public', 'assets');

const WIDTHS = [1600, 800];
const QUALITY = 76;

mkdirSync(join(OUT, 'photos'), { recursive: true });
mkdirSync(join(OUT, 'logo'), { recursive: true });

let inBytes = 0;
let outBytes = 0;
let count = 0;

const photos = readdirSync(join(SRC, 'photos')).filter((f) => /\.jpe?g$/i.test(f));
for (const file of photos) {
  const src = join(SRC, 'photos', file);
  inBytes += statSync(src).size;
  const base = parse(file).name;

  for (const w of WIDTHS) {
    const dest = join(OUT, 'photos', `${base}-${w}.webp`);
    await sharp(src)
      .rotate()                                   // bake EXIF orientation, then drop the tag
      .resize({ width: w, withoutEnlargement: true })
      .webp({ quality: QUALITY, effort: 5 })
      .toFile(dest);
    outBytes += statSync(dest).size;
  }
  count++;
}

/* Logos stay PNG: they are flat-colour marks with hard edges and transparency,
   where WebP's lossy path would fringe the wordmark. They are small already. */
for (const file of readdirSync(join(SRC, 'logo'))) {
  copyFileSync(join(SRC, 'logo', file), join(OUT, 'logo', file));
}

/* The social card. JPEG rather than WebP because several crawlers and chat
   clients still refuse WebP for og:image, and 1200×630 because that is the size
   every one of them crops to. It is a real photograph from the archive — the
   same rule as everywhere else on the site, no generated imagery. */
const OG_SOURCE = 'evento-3.jpg';
await sharp(join(SRC, 'photos', OG_SOURCE))
  .rotate()
  .resize(1200, 630, { fit: 'cover', position: 'attention' })
  .jpeg({ quality: 82, mozjpeg: true })
  .toFile(join(OUT, 'og.jpg'));
console.log(`og.jpg from ${OG_SOURCE}`);

const mb = (b) => (b / 1024 / 1024).toFixed(1);
console.log(`${count} photos → ${count * WIDTHS.length} webp files`);
console.log(`${mb(inBytes)} MB → ${mb(outBytes)} MB  (${(100 - (outBytes / inBytes) * 100).toFixed(0)}% smaller)`);
