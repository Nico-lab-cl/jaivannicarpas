/* Publishes one hero photograph per page.

   The heroes used to come from `assets/photos/`, a 46-image sample re-derived
   from the per-client folders — which are phone stills, mostly portrait, and get
   badly cropped by a 21:9 band. `Mejores Fotos/` is the client's own selection:
   165 landscape frames at 4000×3000, clean skies, tents actually erected. That is
   what a hero should be made of.

   Each page gets a DIFFERENT one, chosen for what that page argues:
   the home page a big pavilion against open sky, Servicios a dressed production,
   Casos an industrial site, and so on. A site that opens every page with the same
   photograph reads as a site with one photograph.

   Two widths because a hero is the largest image on the page and the one thing
   worth spending the connection on — but not at 4000px on a phone.

   Usage: node scripts/build-heroes.mjs */
import sharp from 'sharp';
import { mkdirSync, writeFileSync, statSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = dirname(fileURLToPath(import.meta.url));
const SRC = join(HERE, '..', '..', 'Mejores Fotos');
const OUT = join(HERE, '..', 'public', 'assets', 'hero');
const DATA = join(HERE, '..', 'src', 'data', 'heroes.json');

const WIDTHS = [2000, 1100];

/* `focus` is the vertical centre of interest as a percentage, used by the page
   as object-position — the horizon is rarely at the middle of the frame. */
/* TODAS deben ser horizontales DE VERDAD.

   Cuidado con cómo se comprueba: `sharp(f).rotate().metadata()` devuelve el
   ancho y alto de la CABECERA del archivo, ignorando el `.rotate()`, así que en
   fotos de teléfono con EXIF orientation=6 informa horizontal una imagen que se
   ve vertical. La orientación real sólo se conoce del tamaño de SALIDA después
   de redimensionar. De las 167 de Mejores Fotos, 70 son horizontales — no 165,
   como decía la comprobación ingenua. */
const HEROES = [
  {
    id: 'home', file: '124650.jpeg', focus: 54,
    alt: 'Carpa estructural blanca montada en terreno abierto, con cielo despejado.',
  },
  {
    id: 'servicios', file: '108758.jpeg', focus: 48,
    alt: 'Carpa con cortinajes montada junto a una piscina.',
  },
  {
    id: 'casos', file: '22938.jpeg', focus: 52,
    alt: 'Carpa montada en zona portuaria, con grúas al fondo.',
  },
  {
    id: 'galeria', file: '103308.jpeg', focus: 50,
    alt: 'Interior de una carpa con sillas vestidas y pantalla, lista para una ceremonia.',
  },
  {
    id: 'nosotros', file: '111129.jpeg', focus: 50,
    alt: 'Carpa estructural blanca montada entre árboles.',
  },
  {
    id: 'contacto', file: '95699.jpeg', focus: 50,
    alt: 'Feria montada bajo carpas en la vía pública, con público circulando.',
  },
];

mkdirSync(OUT, { recursive: true });

let inBytes = 0;
let outBytes = 0;

for (const h of HEROES) {
  const src = join(SRC, h.file);
  inBytes += statSync(src).size;
  const img = sharp(src).rotate();
  for (const w of WIDTHS) {
    const dest = join(OUT, `${h.id}-${w}.webp`);
    await img.clone()
      .resize({ width: w, withoutEnlargement: true })
      .webp({ quality: 80, effort: 6 })
      .toFile(dest);
    outBytes += statSync(dest).size;
  }
  console.log(`${h.id.padEnd(10)} ← ${h.file}`);
}

writeFileSync(
  DATA,
  JSON.stringify({ widths: WIDTHS, heroes: HEROES.map(({ id, focus, alt }) => ({ id, focus, alt })) }, null, 2) + '\n'
);

const mb = (b) => (b / 1024 / 1024).toFixed(1);
console.log(`\n${HEROES.length} heroes · ${mb(inBytes)} MB → ${mb(outBytes)} MB`);
