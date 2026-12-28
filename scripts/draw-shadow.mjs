#!/usr/bin/env node
// Draws the soft shadow the land casts on the flat map's sea: a tight one at the coast and a wide, faint one.
// Only the part outside the land is ever seen, so a small picture is enough.
//
//   npm run shadow
import { readFileSync, writeFileSync } from 'node:fs';
import { deflateSync } from 'node:zlib';
import { geoNaturalEarth1, geoPath } from 'd3-geo';
import { feature } from 'topojson-client';

const OUT = new URL('../public/shadow.png', import.meta.url);
// Must match WorldMap.tsx (viewBox 1000 x 520, sphere fitted with an 8-unit margin)
const projection = geoNaturalEarth1().rotate([-11, 0]).fitExtent([[8, 8], [992, 512]], { type: 'Sphere' });
const PX = 2; // pixels per map unit
const W = 1000 * PX;
const H = 520 * PX;
const FINE = 4; // rows sampled per pixel, for smooth coasts
/** Antarctica fades into the sea at the foot of the map (`ice` in WorldMap.tsx), so its shadow does too */
const FADE = [482, 498];
/** How far the shadow falls and how soft it is, in map units, and how dark */
const SHADOWS = [{ fall: 0.63, soft: 0.5, dark: 0.34 }, { fall: 2, soft: 2, dark: 0.3 }];
const COLOUR = [6, 14, 24];
const LEVELS = 64;

// 1. The land, as the share of each pixel it covers
const topo = JSON.parse(readFileSync(new URL('../node_modules/world-atlas/land-50m.json', import.meta.url)));
const rows = Array.from({ length: H * FINE }, () => []);
let last = null;
let start = null;
const line = (x0, y0, x1, y1) => {
  if (y0 === y1) return;
  const [ax, ay, bx, by] = y0 < y1 ? [x0, y0, x1, y1] : [x1, y1, x0, y0];
  for (let r = Math.max(0, Math.ceil(ay - 0.5)); r < Math.min(rows.length, by - 0.5); r++) rows[r].push(ax + ((r + 0.5 - ay) / (by - ay)) * (bx - ax));
};
const pen = {
  moveTo(x, y) { last = start = [x * PX, y * PX * FINE]; },
  lineTo(x, y) { const to = [x * PX, y * PX * FINE]; line(...last, ...to); last = to; },
  closePath() { line(...last, ...start); last = start; },
  beginPath() {}, arc() {},
};
geoPath(projection, pen)(feature(topo, topo.objects.land));
const land = new Float32Array(W * H);
rows.forEach((xs, r) => {
  xs.sort((a, b) => a - b);
  const at = Math.floor(r / FINE) * W;
  for (let i = 0; i + 1 < xs.length; i += 2) {
    const from = Math.max(0, xs[i]);
    const to = Math.min(W, xs[i + 1]);
    for (let x = Math.floor(from); x < to; x++) land[at + x] += (Math.min(to, x + 1) - Math.max(from, x)) / FINE;
  }
});

// 2. Moved down and to the right, and blurred
function blur(src, sigma) {
  const n = Math.ceil(sigma * 3);
  const weights = Array.from({ length: 2 * n + 1 }, (_, i) => Math.exp(-((i - n) ** 2) / (2 * sigma ** 2)));
  const sum = weights.reduce((a, b) => a + b);
  const pass = (from, step, size, others, across) => {
    const to = new Float32Array(from.length);
    for (let o = 0; o < others; o++) for (let i = 0; i < size; i++) {
      let v = 0;
      for (let k = -n; k <= n; k++) v += from[o * across + Math.max(0, Math.min(size - 1, i + k)) * step] * weights[k + n];
      to[o * across + i * step] = v / sum;
    }
    return to;
  };
  return pass(pass(src, 1, W, H, W), W, H, W, 1);
}
const clear = new Float32Array(W * H).fill(1);
for (const { fall, soft, dark } of SHADOWS) {
  const down = Math.round(fall * PX);
  const right = Math.round(fall * PX * 0.7);
  const moved = new Float32Array(W * H);
  for (let y = down; y < H; y++) for (let x = right; x < W; x++) moved[y * W + x] = land[(y - down) * W + x - right];
  blur(moved, soft * PX).forEach((v, i) => { clear[i] *= 1 - dark * v; });
}

// 3. One dark colour in 64 strengths, as a PNG with a palette
const top = 1 - SHADOWS.reduce((c, s) => c * (1 - s.dark), 1);
const raw = Buffer.alloc((W + 1) * H);
for (let y = 0; y < H; y++) {
  const fade = Math.max(0, Math.min(1, (FADE[1] - y / PX) / (FADE[1] - FADE[0])));
  for (let x = 0; x < W; x++) raw[y * (W + 1) + 1 + x] = Math.round(((1 - clear[y * W + x]) / top) * fade * (LEVELS - 1));
}
const crcTable = Array.from({ length: 256 }, (_, n) => { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1; return c >>> 0; });
const chunk = (type, data) => {
  const body = Buffer.concat([Buffer.from(type), data]);
  let c = 0xffffffff;
  for (const b of body) c = crcTable[(c ^ b) & 255] ^ (c >>> 8);
  const size = Buffer.alloc(4); size.writeUInt32BE(data.length);
  const crc = Buffer.alloc(4); crc.writeUInt32BE((c ^ 0xffffffff) >>> 0);
  return Buffer.concat([size, body, crc]);
};
const head = Buffer.alloc(13);
head.writeUInt32BE(W, 0); head.writeUInt32BE(H, 4); head[8] = 8; head[9] = 3;
const steps = Array.from({ length: LEVELS }, (_, i) => i);
const file = Buffer.concat([
  Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]), chunk('IHDR', head),
  chunk('PLTE', Buffer.from(steps.flatMap(() => COLOUR))),
  chunk('tRNS', Buffer.from(steps.map((i) => Math.round((i / (LEVELS - 1)) * top * 255)))),
  chunk('IDAT', deflateSync(raw, { level: 9 })), chunk('IEND', Buffer.alloc(0)),
]);
writeFileSync(OUT, file);
console.log(`public/shadow.png ${W}x${H}, ${Math.round(file.length / 1024)} KB`);
