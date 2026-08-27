/* Builds the full photo gallery from the raw archive.

   The first pass through this project shipped 46 photos. The archive holds 2,243,
   organised one folder per client for 2023 plus the client's own "Mejores Fotos"
   selection — and that archive is the single strongest asset the company has, so
   the site should spend it rather than sample it.

   Two renditions per photo, because the gallery and the lightbox are two very
   different sizes and shipping one file for both is either blurry or wasteful:
     -400.webp   grid thumbnails
     -1400.webp  lightbox
   Everything is lazy-loaded, so a visitor downloads the handful they actually
   look at, not the set.

   EXIF orientation is baked in (.rotate()) — a good part of the archive is phone
   stills carrying rotation flags that naive resizers drop.

   Output: public/assets/gallery/ plus src/data/gallery.json

   Usage: node scripts/build-gallery.mjs */
import sharp from 'sharp';
import { readdirSync, mkdirSync, statSync, writeFileSync, existsSync } from 'node:fs';
import { dirname, join, parse } from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = dirname(fileURLToPath(import.meta.url));
const ROOT = join(HERE, '..', '..');
const OUT = join(HERE, '..', 'public', 'assets', 'gallery');
const DATA = join(HERE, '..', 'src', 'data', 'gallery.json');

const THUMB = 360;
const FULL = 1200;

/* Folder name → what the site can honestly say about it.
   `comuna` and `segment` are only set where the folder name states it or the
   design brief already established it; anything else stays null rather than
   being guessed, because a wrong comuna on a case is worse than no comuna. */
const CLIENTS = {
  'Carpa DP World':                    { name: 'DP World',                        comuna: 'San Antonio',   segment: 'Portuario' },
  'Carpa Cementos San Juan':           { name: 'Cementos San Juan',               comuna: 'San Antonio',   segment: 'Portuario' },
  'Carpa Capitanía Armada de chile Algarrobo_': { name: 'Capitanía de la Armada',  comuna: 'Algarrobo',     segment: 'Institucional' },
  'Carpa Sede Municipalidad San Antonio_':      { name: 'Municipalidad de San Antonio', comuna: 'San Antonio', segment: 'Institucional' },
  'Carpa DIDECO Cartagena_':           { name: 'DIDECO Cartagena',                comuna: 'Cartagena',     segment: 'Institucional' },
  'Carpa Inauguración Paseo Borde Costero Norte': { name: 'Paseo Borde Costero Norte', comuna: 'San Antonio', segment: 'Institucional' },
  'Carpa Instituto CFT':               { name: 'Instituto CFT',                   comuna: 'San Antonio',   segment: 'Educación' },
  'Carpa Viña Leyda En San Juan (desde el 2015 que instalamos ahí)': { name: 'Viña Leyda', comuna: 'Leyda', segment: 'Viñas', since: 2015 },
  'Carpa Fundo Leyda_':                { name: 'Fundo Leyda',                     comuna: 'Leyda',         segment: 'Viñas' },
  'Carpa Huertos de Chile':            { name: 'Huertos de Chile',                comuna: 'Leyda',         segment: 'Viñas' },
  'Carpa Tunquen Matrimonio':          { name: 'Matrimonio en Tunquén',           comuna: 'Tunquén',       segment: 'Matrimonios' },
  'Carpa Santa María Del Mar':         { name: 'Santa María del Mar',             comuna: 'Santo Domingo', segment: 'Matrimonios' },
  'Carpa Cata De Vinos Plaza de las Flores': { name: 'Cata de vinos, Plaza de las Flores', comuna: 'San Antonio', segment: 'Social' },
  'Pista de Baile Algarrobo_':         { name: 'Pista de baile',                  comuna: 'Algarrobo',     segment: 'Social' },
  'Carpa Altos de San Juan_':          { name: 'Altos de San Juan',               comuna: null,            segment: 'Social' },
  'Carpa El Tabo':                     { name: 'El Tabo',                         comuna: 'El Tabo',       segment: 'Social' },
  'Carpa El Tranque':                  { name: 'El Tranque',                      comuna: null,            segment: 'Social' },
  'Carpa Las Vertientes':              { name: 'Las Vertientes',                  comuna: 'Las Vertientes', segment: 'Social' },
  'Carpa Las Vertientes (Santo Domingo)': { name: 'Las Vertientes',               comuna: 'Santo Domingo', segment: 'Social' },
  'Carpa Marchihue_':                  { name: 'Marchihue',                       comuna: 'Marchihue',     segment: 'Social' },
  'Carpa Placilla (Inauguración de Local)': { name: 'Inauguración de local, Placilla', comuna: 'Placilla', segment: 'Institucional' },
  'Carpa Quisco Norte':                { name: 'El Quisco Norte',                 comuna: 'El Quisco',     segment: 'Social' },
  'Carpa Santo Domingo':               { name: 'Santo Domingo',                   comuna: 'Santo Domingo', segment: 'Matrimonios' },
};

const slug = (s) => s
  .normalize('NFD').replace(/[̀-ͯ]/g, '')
  .toLowerCase()
  .replace(/[^a-z0-9]+/g, '-')
  .replace(/^-|-$/g, '');

mkdirSync(OUT, { recursive: true });

const isPhoto = (f) => /\.(jpe?g|png)$/i.test(f);
let inBytes = 0;
let outBytes = 0;
const entries = [];

async function emit(srcPath, id) {
  inBytes += statSync(srcPath).size;
  const img = sharp(srcPath).rotate();
  const meta = await img.metadata();
  /* After .rotate() the reported width/height may still be pre-rotation, so the
     real orientation comes from the resized output, not the source metadata. */
  const t = await img.clone().resize({ width: THUMB, withoutEnlargement: true })
    .webp({ quality: 70, effort: 6 }).toBuffer({ resolveWithObject: true });
  const f = await img.clone().resize({ width: FULL, withoutEnlargement: true })
    .webp({ quality: 74, effort: 6 }).toBuffer({ resolveWithObject: true });

  writeFileSync(join(OUT, `${id}-${THUMB}.webp`), t.data);
  writeFileSync(join(OUT, `${id}-${FULL}.webp`), f.data);
  outBytes += t.data.length + f.data.length;

  return { w: f.info.width, h: f.info.height, portrait: f.info.height > f.info.width };
}

/* --- per-client folders: the attributable work --- */
const year2023 = join(ROOT, '2023');
for (const folder of readdirSync(year2023)) {
  const dir = join(year2023, folder);
  if (!statSync(dir).isDirectory()) continue;
  const meta = CLIENTS[folder];
  if (!meta) { console.warn(`sin mapeo, se omite: ${folder}`); continue; }

  const files = readdirSync(dir).filter(isPhoto).sort();
  if (!files.length) continue;

  const base = slug(meta.name);
  let n = 0;
  for (const file of files) {
    n++;
    const id = `${base}-${String(n).padStart(2, '0')}`;
    const dim = await emit(join(dir, file), id);
    entries.push({
      id, client: meta.name, comuna: meta.comuna, segment: meta.segment,
      year: meta.since ? `desde ${meta.since}` : '2023',
      portrait: dim.portrait, w: dim.w, h: dim.h,
    });
  }
  console.log(`${meta.name}: ${files.length}`);
}

/* --- the client's own selection: unattributed, used for heroes and bands --- */
const best = join(ROOT, 'Mejores Fotos');
if (existsSync(best)) {
  const files = readdirSync(best).filter(isPhoto).sort();
  let n = 0;
  for (const file of files) {
    n++;
    const id = `seleccion-${String(n).padStart(3, '0')}`;
    const dim = await emit(join(best, file), id);
    entries.push({
      id, client: null, comuna: null, segment: 'Selección',
      year: null, portrait: dim.portrait, w: dim.w, h: dim.h,
    });
  }
  console.log(`Selección del cliente: ${files.length}`);
}

const mb = (b) => (b / 1024 / 1024).toFixed(1);
writeFileSync(DATA, JSON.stringify({
  generated: new Date().toISOString().slice(0, 10),
  thumb: THUMB, full: FULL,
  count: entries.length,
  photos: entries,
}, null, 0) + '\n');

console.log(`\n${entries.length} fotos · ${entries.filter(e => !e.portrait).length} horizontales`);
console.log(`${mb(inBytes)} MB → ${mb(outBytes)} MB`);
