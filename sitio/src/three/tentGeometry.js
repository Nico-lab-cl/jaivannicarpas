/* The tent, as numbers.

   Kept free of React and of three.js so the structure can be reasoned about and
   tested on its own: these functions take two metre dimensions and return flat
   vertex arrays. TentScene wraps them in BufferGeometry; nothing else here knows
   that a renderer exists. */

export const BAY = 5;      // structural bay spacing, metres
export const EAVE = 2.5;   // height at the eave (leg top), metres
export const RIDGE = 4.4;  // height at the ridge, metres

/** Number of structural bays for a given span — never fewer than two. */
export const bayCount = (width) => Math.max(2, Math.round(width / BAY));

/**
 * Frame members as line-segment pairs: portal frames (two legs + two rafters
 * meeting at the ridge), the eave and ridge beams that tie them together, and
 * two purlins per roof slope.
 * @returns {number[]} flat [x,y,z, x,y,z, …], two vertices per segment
 */
export function frameSegments(width, depth) {
  const bays = bayCount(width);
  const step = width / bays;
  const hw = width / 2;
  const hd = depth / 2;
  const out = [];
  const seg = (a, b) => out.push(a[0], a[1], a[2], b[0], b[1], b[2]);

  for (let i = 0; i <= bays; i++) {
    const x = -hw + i * step;
    seg([x, 0, -hd], [x, EAVE, -hd]);          // leg, near side
    seg([x, 0, hd], [x, EAVE, hd]);            // leg, far side
    seg([x, EAVE, -hd], [x, RIDGE, 0]);        // rafter, near slope
    seg([x, EAVE, hd], [x, RIDGE, 0]);         // rafter, far slope

    if (i > 0) {
      const px = -hw + (i - 1) * step;
      seg([px, EAVE, -hd], [x, EAVE, -hd]);    // eave beam, near
      seg([px, EAVE, hd], [x, EAVE, hd]);      // eave beam, far
      seg([px, RIDGE, 0], [x, RIDGE, 0]);      // ridge beam
    }
  }

  for (const t of [0.36, 0.72]) {
    const y = EAVE + (RIDGE - EAVE) * t;
    const z = hd * (1 - t);
    seg([-hw, y, -z], [hw, y, -z]);
    seg([-hw, y, z], [hw, y, z]);
  }

  return out;
}

/**
 * The fabric: two roof slopes as quads plus two triangular gable ends.
 * @returns {number[]} flat triangle vertices
 */
export function fabricTriangles(width, depth) {
  const hw = width / 2;
  const hd = depth / 2;
  const v = [];
  const quad = (a, b, c, d) => v.push(...a, ...b, ...c, ...a, ...c, ...d);

  quad([-hw, EAVE, -hd], [hw, EAVE, -hd], [hw, RIDGE, 0], [-hw, RIDGE, 0]);
  quad([-hw, RIDGE, 0], [hw, RIDGE, 0], [hw, EAVE, hd], [-hw, EAVE, hd]);
  v.push(-hw, EAVE, -hd, -hw, EAVE, hd, -hw, RIDGE, 0);
  v.push(hw, EAVE, -hd, hw, RIDGE, 0, hw, EAVE, hd);

  return v;
}

/**
 * UVs for fabricTriangles, measured in METRES rather than normalised 0–1.
 *
 * That is deliberate: the weave of a real membrane is the same size on a 6 m
 * pavilion and on a 30 m hall. Normalising would stretch the weave with the
 * tent, so a big structure would read as a small one photographed close up. The
 * material divides these by its tile size to get repeats.
 *
 * @returns {number[]} flat [u,v, u,v, …], one pair per vertex of fabricTriangles
 */
export function fabricUVs(width, depth) {
  const hw = width / 2;
  const hd = depth / 2;
  /* True slope length, so the weave does not compress towards the ridge. */
  const slope = Math.hypot(hd, RIDGE - EAVE);
  const uv = [];
  const quad = (a, b, c, d) => uv.push(...a, ...b, ...c, ...a, ...c, ...d);

  /* Both slopes run 0→width along u and 0→slope along v. */
  quad([0, 0], [width, 0], [width, slope], [0, slope]);
  quad([0, slope], [width, slope], [width, 0], [0, 0]);
  /* Gables are flat triangles in their own plane. */
  uv.push(0, 0, depth, 0, depth / 2, RIDGE - EAVE);
  uv.push(0, 0, depth / 2, RIDGE - EAVE, depth, 0);

  return uv;
}

/**
 * The dance floor: a checkerboard deck, which is how Jaivanni actually finishes
 * one (there is a whole 2023 folder of them). Not a tent — no frame, no fabric —
 * so it gets its own geometry rather than being forced through the tent path.
 *
 * @returns {{light: number[], dark: number[]}} triangle vertices per colour
 */
export function deckSquares(width, depth, tile = 1) {
  const cols = Math.max(1, Math.round(width / tile));
  const rows = Math.max(1, Math.round(depth / tile));
  const tw = width / cols;
  const td = depth / rows;
  const hw = width / 2;
  const hd = depth / 2;
  const light = [];
  const dark = [];

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const x0 = -hw + c * tw;
      const z0 = -hd + r * td;
      const x1 = x0 + tw;
      const z1 = z0 + td;
      const t = (r + c) % 2 === 0 ? light : dark;
      /* Wound counter-clockwise seen from above, so the deck faces up. */
      t.push(x0, 0, z0, x0, 0, z1, x1, 0, z1);
      t.push(x0, 0, z0, x1, 0, z1, x1, 0, z0);
    }
  }
  return { light, dark };
}

/** Closed rectangle, used for the footprint and for the safety perimeter. */
export function rectangle(width, depth, inset = 0) {
  const hw = width / 2 + inset;
  const hd = depth / 2 + inset;
  return [
    [-hw, 0, -hd], [hw, 0, -hd], [hw, 0, hd], [-hw, 0, hd], [-hw, 0, -hd],
  ];
}

/**
 * Dimension annotation, drawn the way a plan is dimensioned rather than as two
 * floating numbers: witness lines running out from the corners, a dimension line
 * between them, and a 45° tick at each end where it meets the witness.
 *
 * It is what turns the model from a picture of a tent into a drawing of one, and
 * it is the same convention as the 2D PlanFigure so the printed sheet and the
 * screen agree.
 *
 * @returns {number[]} flat line-segment pairs, on the ground plane
 */
export function dimensionSegments(width, depth, offset = 2.4) {
  const hw = width / 2;
  const hd = depth / 2;
  const tick = 0.45;
  const over = 0.5;   // how far the witness line runs past the dimension line
  const out = [];
  const seg = (a, b) => out.push(a[0], a[1], a[2], b[0], b[1], b[2]);

  /* Width, dimensioned off the far side. */
  const wz = hd + offset;
  seg([-hw, 0, hd], [-hw, 0, wz + over]);
  seg([hw, 0, hd], [hw, 0, wz + over]);
  seg([-hw, 0, wz], [hw, 0, wz]);
  seg([-hw - tick, 0, wz + tick], [-hw + tick, 0, wz - tick]);
  seg([hw - tick, 0, wz + tick], [hw + tick, 0, wz - tick]);

  /* Depth, dimensioned off the right-hand side. */
  const dx = hw + offset;
  seg([hw, 0, -hd], [dx + over, 0, -hd]);
  seg([hw, 0, hd], [dx + over, 0, hd]);
  seg([dx, 0, -hd], [dx, 0, hd]);
  seg([dx - tick, 0, -hd - tick], [dx + tick, 0, -hd + tick]);
  seg([dx - tick, 0, hd - tick], [dx + tick, 0, hd + tick]);

  return out;
}
