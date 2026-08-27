/* Normaliza los logos de clientes para el carrusel.

   Llegan como los entregó cada institución: ocho archivos de ocho procedencias,
   entre 320 y 783 px, en JPEG, PNG y WebP, con fondos blancos, opacos o —en el
   de la Armada— con el damero de transparencia quemado dentro del JPEG. Puestos
   tal cual, un escudo alto se ve enorme al lado de un logotipo horizontal y el
   damero aparece como cuadros grises.

   Lo que hace este script:
     1. limpia el damero (sólo donde se declara: `damero: true`);
     2. recorta el margen sobrante para que la marca llegue a sus bordes reales;
     3. la encaja en una caja común preservando proporción — que es lo que iguala
        ópticamente un escudo vertical con un logotipo apaisado, cosa que igualar
        la altura NO hace;
     4. exporta WebP con transparencia.

   Uso: node scripts/build-logos.mjs */
import sharp from 'sharp';
import { mkdirSync, statSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = dirname(fileURLToPath(import.meta.url));
const SRC = 'C:/Users/pc/Downloads';
const OUT = join(HERE, '..', 'public', 'assets', 'clientes');

/* Normalización por ÁREA, no por altura.

   Encajar todo en una caja de alto fijo parece lo correcto y no lo es: deja el
   escudo de la Armada a 60×96 y el logotipo de Puerto San Antonio a 190×96 —
   misma altura, el triple de superficie. En una cinta, el ojo compara manchas,
   no alturas, y el apaisado aplasta al escudo.

   Así que se iguala el área: cada marca se escala hasta ocupar la misma
   superficie aproximada, con topes para que ninguna se dispare. Es lo que hace
   a mano cualquier diseñador armando una fila de logos. */
const AREA = 7600;      // px² de mancha por logo
const MAX_H = 108;
const MAX_W = 230;

const LOGOS = [
  { id: 'dpworld', file: 'images (2).jpg' },
  { id: 'epsa', file: 'images (6).png' },
  { id: 'armada', file: 'images (1).jpg', damero: true },
  { id: 'municipalidad-san-antonio', file: 'images (3).jpg' },
  { id: 'dideco-cartagena', file: 'images (7).png' },
  { id: 'vina-leyda', file: '8osD8cr0_400x400.jpg' },
  { id: 'cft', file: 'LOGO-CFT-ESTATAL-2023-sin-borde-768x394-1.webp' },
  { id: 'huertos-chile', file: 'images (5).png' },
];

/**
 * Quita el damero de transparencia que quedó rasterizado dentro de un JPEG.
 *
 * El damero son grises neutros claros alternados con blanco. Ninguno de estos
 * escudos usa gris neutro claro —son azul marino, oro, rojo—, así que llevar a
 * blanco todo píxel casi acromático y claro borra el damero sin tocar la marca.
 * Se limita a `damero: true` justamente porque en otro logo sí podría comerse
 * un gris legítimo.
 */
async function limpiarDamero(input) {
  const { data, info } = await sharp(input).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  const px = info.width * info.height;
  for (let i = 0; i < px; i++) {
    const o = i * 4;
    const r = data[o], g = data[o + 1], b = data[o + 2];
    const max = Math.max(r, g, b);
    const min = Math.min(r, g, b);
    const acromatico = max - min <= 14;      // sin color propio
    const claro = min >= 170;                 // gris claro o blanco
    if (acromatico && claro) {
      data[o] = 255; data[o + 1] = 255; data[o + 2] = 255;
    }
  }
  return sharp(data, { raw: { width: info.width, height: info.height, channels: 4 } }).png().toBuffer();
}

mkdirSync(OUT, { recursive: true });

let total = 0;
for (const l of LOGOS) {
  const src = join(SRC, l.file);
  let buf = l.damero ? await limpiarDamero(src) : await sharp(src).ensureAlpha().png().toBuffer();

  /* El recorte va contra blanco porque, tras limpiar, todos estos llegan con
     fondo blanco. El umbral es holgado: un JPEG comprimido no tiene un blanco
     exactamente 255 en los bordes. */
  buf = await sharp(buf).trim({ background: '#ffffff', threshold: 12 }).toBuffer();

  /* Área constante: se despeja el alto desde la proporción recortada y después
     se aplican los topes, manteniendo la proporción. */
  const t = await sharp(buf).metadata();
  const aspect = t.width / t.height;
  let h = Math.round(Math.sqrt(AREA / aspect));
  let w = Math.round(h * aspect);
  if (h > MAX_H) { h = MAX_H; w = Math.round(h * aspect); }
  if (w > MAX_W) { w = MAX_W; h = Math.round(w / aspect); }

  const out = join(OUT, `${l.id}.webp`);
  await sharp(buf)
    .resize({ width: w, height: h, fit: 'inside', background: { r: 255, g: 255, b: 255, alpha: 0 } })
    .webp({ quality: 92, effort: 6, alphaQuality: 100 })
    .toFile(out);

  const meta = await sharp(out).metadata();
  const kb = (statSync(out).size / 1024).toFixed(0);
  total += statSync(out).size;
  console.log(`${l.id.padEnd(26)} ${String(meta.width).padStart(3)}×${String(meta.height).padStart(3)}  ${kb} KB`);
}

console.log(`\n${LOGOS.length} logos · ${(total / 1024).toFixed(0)} KB en total`);
