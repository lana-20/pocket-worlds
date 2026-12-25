// Bakes the painted hills behind the page footer into assets/hills.webp
import {createCanvas} from '@napi-rs/canvas';
import {writeFileSync} from 'fs';
import path from 'path';

const S = +(process.argv[2] || 1), W = 2400 * S | 0, H = 1000 * S | 0, F = 900 * S, HOR = 285 * S, CAM = 1.22, STEPS = 1500 * Math.sqrt(S) | 0;
const rnd = k => { const v = Math.sin(k * 127.1 + 17.3) * 43758.5453; return v - Math.floor(v); };
const N = Float32Array.from({length: 65536}, (_, i) => rnd(i + .37));
const cl = (v, a = 0, b = 1) => v < a ? a : v > b ? b : v, ss = (a, b, v) => { v = cl((v - a) / (b - a)); return v * v * (3 - 2 * v); };
const lerp3 = (a, b, k) => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, a[2] + (b[2] - a[2]) * k];
const vn = (a, b) => { const i = Math.floor(a), j = Math.floor(b); let p = a - i, q = b - j; p *= p * (3 - 2 * p); q *= q * (3 - 2 * q); const n = (u, v) => N[((v & 255) << 8) + (u & 255)], m = n(i, j) + (n(i + 1, j) - n(i, j)) * p; return m + (n(i, j + 1) + (n(i + 1, j + 1) - n(i, j + 1)) * p - m) * q; };
const rg = (a, b) => 1 - Math.abs(vn(a, b) * 2 - 1);
const C = {mint: [98, 206, 186], foam: [158, 226, 204], teal: [70, 168, 170], lav: [178, 146, 214], plum: [138, 92, 150], pink: [226, 142, 158], coral: [210, 112, 88], ochre: [212, 160, 96], sand: [226, 190, 146], rust: [126, 68, 48], umber: [98, 56, 48], cream: [238, 214, 196]};
// x, z, radius, height, sharpness, main colour, streak colour, patch colour
const HILLS = [
  [-.75, 4.3, 1.45, .98, 0, 'pink', 'lav', 'coral'], [.62, 4.7, 1.35, 1.08, 0, 'mint', 'foam', 'pink'], [-1.02, 2.95, .98, .60, 0, 'lav', 'plum', 'pink'], [.98, 3.45, .92, .62, 0, 'coral', 'ochre', 'cream'],
  [1.72, 2.55, .98, .74, 0, 'ochre', 'sand', 'mint'], [-1.62, 2.02, .86, .62, 0, 'sand', 'mint', 'ochre'], [1.28, 1.72, .60, .42, 0, 'mint', 'lav', 'plum'], [-.98, 1.42, .52, .30, 0, 'ochre', 'rust', 'mint'],
  [2.75, 3.6, 1.25, .92, 0, 'lav', 'mint', 'pink'], [-2.75, 3.55, 1.2, .95, 0, 'mint', 'teal', 'coral'], [-2.45, 2.55, .8, .6, 0, 'coral', 'pink', 'lav'], [2.35, 1.98, .7, .50, 0, 'pink', 'coral', 'foam'],
  [2.7, 6.1, 1.9, 1.50, 1, 'rust', 'umber', 'ochre'], [-2.5, 6.2, 1.8, 1.45, 1, 'umber', 'rust', 'coral'], [.35, 7.0, 1.6, 1.08, 1, 'rust', 'ochre', 'umber'], [5.0, 6.6, 2, 1.45, 1, 'ochre', 'rust', 'pink'], [-5.0, 6.4, 2, 1.40, 1, 'rust', 'plum', 'ochre'], [-1.0, 6.4, 1.1, .86, 0, 'ochre', 'sand', 'pink'], [1.75, 5.7, 1.0, .80, 0, 'coral', 'pink', 'ochre'], [4.3, 4.6, 1.3, 1.0, 0, 'ochre', 'mint', 'rust'], [-4.2, 4.6, 1.3, 1.0, 0, 'lav', 'pink', 'mint']
];
const trail = z => .06 + .20 * Math.sin(z * 1.75 - 1.6) + .07 * Math.sin(z * 3.9) + .05 * (z - 2);
// The road: black fire opal bricks set in pearl grout, laid along the trail
const ROAD = .098, SLOPE = z => (trail(z + .001) - trail(z - .001)) / .002, ARC = [0]; for (let i = 1; i < 2400; i++) ARC.push(ARC[i - 1] + .005 * Math.hypot(1, SLOPE(i * .005)));
const FIRE = [[255, 64, 44], [255, 132, 34], [255, 204, 60], [70, 245, 130], [30, 230, 205], [50, 140, 255], [130, 80, 255], [255, 70, 150]], fh = (a, b) => rnd(((a * 73 + b * 179) % 9973 + 9973) % 9973 + .5);
function fire(u, v) {
  u += Math.sin(u * 1.7 + v * 2.3) * .28; v += Math.sin(u * 2.1 - v * 1.3) * .26; let a = 9, b = 9, p = 0, q = 0;
  for (let j = -1; j < 2; j++) for (let i = -1; i < 2; i++) { const A = Math.floor(u) + i, B = Math.floor(v) + j, e = Math.hypot(A + fh(A, B + 61) - u, B + fh(A + 33, B) - v); if (e < a) { b = a; a = e; p = A; q = B; } else if (e < b) b = e; }
  const h = fh(p + 5, q * 3) * 8 + (u + v) * .5 + 80, i = h | 0, w = fh(p + 8, q + 4), m = ss(-.02, .5, b - a) * (w < .25 ? .15 : .8 + .9 * (w - .25)) * (1 + .3 * Math.sin(u * 9.1 + v * 4.3) * Math.sin(v * 10.3 - u * 3.1));
  return lerp3(FIRE[i % 8], FIRE[(i + 1) % 8], h - i).map(k => k * m);
}
function paving(X, Z) {
  const i = Z / .005, a = ARC[i | 0] + (ARC[(i | 0) + 1] - ARC[i | 0]) * (i % 1), x = (X - trail(Z)) / Math.hypot(1, SLOPE(Z)), edge = ROAD - Math.abs(x); if (edge < -.004) return null;
  const cv = a / .062, row = Math.floor(cv), cu = x / .0653 + (row % 2 ? .5 : 0) + 20, col = Math.floor(cu), fu = cu - col, fv = cv - row, d = Math.min(fu * .0653, (1 - fu) * .0653, fv * .062, (1 - fv) * .062, edge - .006), px = Z / F * 1.1;
  const brick = ss(.0030 - px * .4, .0030 + px * .6 + .001, d), bev = 1 - ss(.003, .013, d), up = bev * (fv > .5 ? 1 : -.4) + bev * (fu < .5 ? .5 : -.3), f = fire(x * 21 + col * 3.7 + 40, a * 17 + row * 1.9 + 9), gl = fh(col, row + 7) * .6 + .7;
  const st = [22 + 60 * up, 16 + 58 * up, 44 + 80 * up].map((v, j) => Math.max(6, v) + f[j] * gl * (1 - bev * .45));
  return lerp3([226, 208, 232], st, brick);
}
const WT = new Float32Array(HILLS.length);
function height(X, Z, fine = 1) {
  let h = 0, sum = 0; if (fine === 2) WT.fill(0); const wx = X + .62 * (vn(X * 1.05 + 9, Z * 1.05) - .5) + .20 * (vn(X * 3 + 2, Z * 3) - .5), wz = Z + .62 * (vn(X * 1.05, Z * 1.05 + 30) - .5) + .20 * (vn(X * 3, Z * 3 + 7) - .5);
  for (let i = 0; i < HILLS.length; i++) {
    const L = HILLS[i], dx = (wx - L[0]) / L[2], dz = (wz - L[1]) / L[2] * .92; let d = dx * dx + dz * dz; if (d > 1.7) continue; d = Math.sqrt(d);
    if (fine) { const a = Math.atan2(dz, dx), k = d * Math.min(1, d * 1.8); d += k * (.15 * (rg(a * 2.3 + i * 7, d * 1.1 + i) - .5) + .085 * (rg(a * 5.5 + i * 3 + d, d * 2 + i) - .5) + .035 * (rg(a * 13 + i + 2 * d, d * 4) - .5)); }
    const q = cl(1 - d / 1.18), v = L[3] * (L[4] ? q ** 1.12 : Math.sin(Math.min(1, q * 1.12) * Math.PI / 2) ** 1.7); const p = v ** 5; sum += p; if (fine === 2) WT[i] = v ** 7;
  }
  h = sum ** .2; h *= .80 + .40 * vn(X * 1.6 + 3, Z * 1.6 + 60) ;
  const c = Math.abs(X - trail(Z)), valley = ss(.05, .62, c); h *= valley;
  if (fine) h += (.010 * vn(X * 9, Z * 9) + .005 * vn(X * 26, Z * 26) + .0025 * vn(X * 70, Z * 70)) * (.35 + valley) * ss(ROAD, ROAD + .08, c);
  if (Z > 9) { const far = ss(9.5, 13, Z); let r = 0, a = 1, f = .42; for (let o = 0; o < 5; o++) { r += a * rg(X * f + o * 9 + 4, Z * f * 1.2 + o * 5) ** 2; a *= .40; f *= 2.1; } h += far * (.7 + 1.45 * r) * (.75 + .5 * vn(X * .22, 3)); }
  return h;
}
const LX = -.62, LY = .60, LZ = -.50, FAR = 17, NEAR = 1.18;
const cv = createCanvas(W, H), g = cv.getContext('2d'), im = g.createImageData(W, H), D = im.data;
for (let i = 0; i < W; i++) {
  const u = (i - W / 2) / F; let top = H, prev = null;
  for (let k = 0; k < STEPS && top > 0; k++) {
    const Z = NEAR * (FAR / NEAR) ** (k / STEPS) ** 1.18, X = u * Z, h = height(X, Z, 2), y = Math.round(HOR + F * (CAM - h) / Z);
    if (y >= top) continue;
    const e = .0045 * Z, nx = -(height(X + e, Z) - h) / e, nz = -(height(X, Z + e) - h) / e, l = 1 / Math.hypot(nx, 1, nz); let df = cl((nx * LX + LY + nz * LZ) * l), sh = 1;
    if (Z < 9) for (let s = 1; s <= 9; s++) { const q = .03 * s * s ** .5; const o = height(X + LX * q, Z + LZ * q, 0) - h - LY * q * .92; if (o > 0) { sh = Math.min(sh, 1 - cl(o / (.02 + .03 * s))); if (sh <= 0) break; } }
    const steep = 1 - l, c = Math.abs(X - trail(Z)); let b;
    if (Z > 10.5) b = [92, 84, 132];
    else {
      height(X, Z, 2); b = [.0416, .0330, .0318]; let ws = 2e-4; const fr = .16 * (vn(X * 22, Z * 22) - .5) + .10 * (vn(X * 60, Z * 60) - .5);
      for (let I = 0; I < HILLS.length; I++) { const w = WT[I]; if (w < 1e-7) continue; const L = HILLS[I], m = vn(X * 1.9 + I * 5, Z * 1.9 + I), st = vn(X * 3.4 + I * 3 + 2 * m, Z * 2.2 + h * 6), pa = vn(X * 1.5 + 40 + m, Z * 1.5 + I * 9); let q = lerp3(C[L[5]], C[L[6]], ss(.36, .70, st * .55 + m * .45 + fr)); q = lerp3(q, C[L[7]], ss(.50, .76, pa + fr) * .85); for (let j = 0; j < 3; j++) b[j] += q[j] * w; ws += w; }
      b = b.map(v => v / ws); const gr = (b[0] + b[1] + b[2]) / 3; b = lerp3(b, [gr * 1.03, gr * .97, gr], .16); b = lerp3(b, C.cream, .22 * ss(.55, .9, vn(X * 12, Z * 12 + h * 20)));
      b = lerp3(b, [b[0] * .62, b[1] * .52, b[2] * .60], cl(steep * .8 - .18));
      const floor = 1 - ss(.02, .16, h); b = lerp3(b, [206, 176, 186], floor * .8);
    }
    const ao = .72 + .28 * cl((h + .1) * 2.4), grain = .93 + .14 * vn(X * 120 / Math.sqrt(Z), Z * 90), d = df * (.25 + .75 * sh); const pave = Z < 9 && c < ROAD * 1.6 ? paving(X, Z) : null; let r = [0, 1, 2].map(j => b[j] * grain * ao * ([.44, .40, .56][j] + [.86, .78, .66][j] * d)); if (pave) r = pave.map((v, j) => v * ([.62, .60, .70][j] + [.42, .38, .32][j] * d));
    const hz = Z > 9 ? .52 + .24 * ss(10, 16, Z) : .30 * ss(3.2, 9, Z); r = lerp3(r, Z > 9 ? lerp3([64, 74, 142], [150, 128, 178], ss(.9, .1, h) * .8) : [166, 122, 164], pave ? hz * .45 : hz);
    const y1 = Math.max(0, y), p = prev && top - y1 < 60 ? prev : r; for (let Y = y1; Y < top; Y++) { const f = (Y - y1) / (top - y1), o = (Y * W + i) * 4; for (let j = 0; j < 3; j++) D[o + j] = r[j] + (p[j] - r[j]) * f; D[o + 3] = 255; }
    top = y1; prev = r;
  }
}
g.putImageData(im, 0, 0);
const out = createCanvas(2400, 1000), o = out.getContext('2d'); o.imageSmoothingQuality = 'high'; o.drawImage(cv, 0, 0, 2400, 1000);
writeFileSync(process.argv[3] || path.join(import.meta.dirname, '../assets/hills.webp'), out.toBuffer('image/webp', 82));
