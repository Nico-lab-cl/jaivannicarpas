/* Checks the tent structure without a browser.

   The 3D model is generated, not drawn by hand, so the thing that can silently
   go wrong is arithmetic: a bay count that stops matching the span, a vertex
   escaping the envelope, a perimeter that no longer closes. None of that is
   visible in a screenshot at a glance, and all of it is checkable here.

   Usage: node scripts/check-geometry.mjs */
import { frameSegments, fabricTriangles, rectangle, bayCount, EAVE, RIDGE, BAY }
  from '../src/three/tentGeometry.js';

let failures = 0;
const check = (name, cond, extra = '') => {
  console.log(`${cond ? '  ok  ' : 'FAIL  '}${name}${extra ? `  (${extra})` : ''}`);
  if (!cond) failures++;
};

/* Every size in the catalogue, so a new entry gets covered by adding it there. */
const SIZES = [[12, 6], [15, 10], [20, 10], [30, 10]];

for (const [w, d] of SIZES) {
  const bays = bayCount(w);
  const frame = frameSegments(w, d);
  const segments = frame.length / 6;

  /* (bays+1) portal frames of 4 members each, bays × 3 longitudinal ties
     (two eave beams and a ridge beam), plus 4 purlins running the full length. */
  const expected = (bays + 1) * 4 + bays * 3 + 4;
  check(`${w}×${d} m — ${bays} bays, ${segments} members`, segments === expected, `expected ${expected}`);

  const step = w / bays;
  check(`${w}×${d} m — bay spacing ${step.toFixed(2)} m`, step >= BAY - 2 && step <= BAY + 2);

  let escaped = null;
  for (let i = 0; i < frame.length; i += 3) {
    const [x, y, z] = [frame[i], frame[i + 1], frame[i + 2]];
    const out =
      Math.abs(x) > w / 2 + 1e-9 ||
      Math.abs(z) > d / 2 + 1e-9 ||
      y < -1e-9 || y > RIDGE + 1e-9;
    if (out) { escaped = [x, y, z]; break; }
  }
  check(`${w}×${d} m — every member inside the envelope`, !escaped, escaped ? `at ${escaped}` : '');

  const fabric = fabricTriangles(w, d);
  check(`${w}×${d} m — fabric is 6 triangles`, fabric.length / 9 === 6, `got ${fabric.length / 9}`);

  const ring = rectangle(w, d, 1.5);
  const closed = ring[0].join() === ring[ring.length - 1].join();
  const offset = Math.abs(ring[1][0]) === w / 2 + 1.5;
  check(`${w}×${d} m — safety perimeter closes at 1,5 m`, closed && offset);
}

check('ridge sits above the eave', RIDGE > EAVE, `${RIDGE} > ${EAVE}`);
check('a 30 m span gets more bays than a 12 m span', bayCount(30) > bayCount(12));

console.log(failures ? `\n${failures} check(s) failed` : '\nall geometry checks passed');
process.exit(failures ? 1 : 0);
