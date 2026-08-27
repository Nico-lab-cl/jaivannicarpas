/* Derives a tangent-space normal map from the lona texture.

   Generated normal maps are one of the things image models are genuinely bad at
   — they produce something that looks blue and plausible but whose channels do
   not encode real surface gradients, so lighting reads wrong. So this is
   computed instead: read the albedo as a height field, take the Sobel gradient
   at each pixel, and pack (-dx, -dy, strength) into RGB.

   The result is what makes the membrane behave like tensioned fabric under the
   scene lights — the weave and the weld seams catch highlights instead of the
   roof being a flat translucent sheet.

   Usage: node scripts/build-normalmap.mjs */
import sharp from 'sharp';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = dirname(fileURLToPath(import.meta.url));
const DIR = join(HERE, '..', 'public', 'assets', 'texture');

const SRC = join(DIR, 'lona.webp');
const OUT = join(DIR, 'lona-normal.webp');

/* How pronounced the relief is. The weave is shallow — a couple of tenths of a
   millimetre on a real membrane — so this stays low; pushing it turns the fabric
   into stucco. */
const STRENGTH = 2.6;

const { data, info } = await sharp(SRC)
  .greyscale()
  .raw()
  .toBuffer({ resolveWithObject: true });

const { width: w, height: h } = info;
const at = (x, y) => {
  /* Wrap rather than clamp: the texture tiles, so the gradient has to tile too —
     clamping would draw a visible seam of flat normals around every tile edge. */
  const xi = ((x % w) + w) % w;
  const yi = ((y % h) + h) % h;
  return data[yi * w + xi] / 255;
};

const out = Buffer.alloc(w * h * 3);
for (let y = 0; y < h; y++) {
  for (let x = 0; x < w; x++) {
    /* Sobel */
    const dx =
      (at(x + 1, y - 1) + 2 * at(x + 1, y) + at(x + 1, y + 1)) -
      (at(x - 1, y - 1) + 2 * at(x - 1, y) + at(x - 1, y + 1));
    const dy =
      (at(x - 1, y + 1) + 2 * at(x, y + 1) + at(x + 1, y + 1)) -
      (at(x - 1, y - 1) + 2 * at(x, y - 1) + at(x + 1, y - 1));

    let nx = -dx * STRENGTH;
    let ny = -dy * STRENGTH;
    let nz = 1;
    const len = Math.hypot(nx, ny, nz);
    nx /= len; ny /= len; nz /= len;

    const i = (y * w + x) * 3;
    out[i] = Math.round((nx * 0.5 + 0.5) * 255);
    out[i + 1] = Math.round((ny * 0.5 + 0.5) * 255);
    out[i + 2] = Math.round((nz * 0.5 + 0.5) * 255);
  }
}

await sharp(out, { raw: { width: w, height: h, channels: 3 } })
  .webp({ quality: 88, effort: 6 })
  .toFile(OUT);

console.log(`lona-normal.webp ${w}×${h} · fuerza ${STRENGTH}`);
