// Builds the God-mode "Population density" layer: transparent PNGs already drawn in the map's own
// projection, so the app simply lays them over the countries. One half-size base picture for the
// whole world, plus full-size tiles that the map only loads for the part you are zoomed into (one
// 6000 x 3120 picture was too heavy for phones to decode and redraw while panning).
//
// Source: Kontur Population 2023 (CC BY 4.0), people per H3 hexagon (resolution 6, about 36 km²),
// itself made from GHSL, Facebook HRSL, Microsoft Buildings and OpenStreetMap.
//
//   npm run density            (downloads about 185 MB once into .cache/)
//   npm run density -- <file>  (use an already unzipped .gpkg)
//
// Needs Node 22+ (node:sqlite). In the sandbox prefix NODE_USE_ENV_PROXY=1.
import { createWriteStream, existsSync, mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { pipeline } from 'node:stream/promises';
import { Readable } from 'node:stream';
import { createGunzip, deflateSync } from 'node:zlib';
import { DatabaseSync } from 'node:sqlite';
import { readFileSync } from 'node:fs';
import { geoNaturalEarth1, geoPath } from 'd3-geo';
import { feature } from 'topojson-client';

const SOURCE_URL = 'https://geodata-eu-central-1-kontur-public.s3.amazonaws.com/kontur_datasets/kontur_population_20231101_r6.gpkg.gz';
const CACHE = new URL('../.cache/', import.meta.url).pathname;
const OUT = new URL('../public/density/', import.meta.url).pathname;
/** Full-size tiles: columns x rows. Mirrors TILE_COLS / TILE_ROWS in src/components/WorldMap.tsx. */
const COLS = 8;
const ROWS = 4;

// Must match WorldMap.tsx (viewBox 1000 x 520, sphere fitted with an 8-unit margin)
const WIDTH = 1000;
const HEIGHT = 520;
/** Image pixels per map unit. 6 keeps coasts and cities crisp when zoomed in, still well under a megabyte. */
const SCALE = 6;
const W = WIDTH * SCALE;
const H = HEIGHT * SCALE;

/** Class floors in people per km² (below the first stays transparent: empty land). Mirrors DENSITY_CLASSES in src/data/density.ts. */
const BREAKS = [5, 25, 50, 100, 250, 500, 1000];
/** Ink from straw through orange and crimson to deep indigo, so neighbouring classes differ in hue too. Mirrors src/data/density.ts. */
const COLOURS = ['#f3dc8b', '#f2b552', '#ea8238', '#d24b32', '#a9243f', '#72154f', '#2e0b45'];

async function source() {
  if (process.argv[2]) return process.argv[2];
  mkdirSync(CACHE, { recursive: true });
  const file = `${CACHE}kontur_population_r6.gpkg`;
  if (existsSync(file)) return file;
  console.log('Downloading Kontur Population (about 185 MB)…');
  const res = await fetch(SOURCE_URL);
  if (!res.ok) throw new Error(`${res.status} ${res.statusText} for ${SOURCE_URL}`);
  await pipeline(Readable.fromWeb(res.body), createGunzip(), createWriteStream(file));
  return file;
}

const R = 6378137;
const toLonLat = (x, y) => [(x / R) * (180 / Math.PI), (2 * Math.atan(Math.exp(y / R)) - Math.PI / 2) * (180 / Math.PI)];

const projection = geoNaturalEarth1().rotate([-11, 0]).fitExtent([[8 * SCALE, 8 * SCALE], [W - 8 * SCALE, H - 8 * SCALE]], { type: 'Sphere' });

// 1. Add every hexagon's people to the image pixel under its centre.
const file = await source();
const db = new DatabaseSync(file, { readOnly: true });
const pop = new Float32Array(W * H);
let hexes = 0;
let people = 0;
for (const row of db.prepare('SELECT geom, population FROM population').iterate()) {
  // GeoPackage geometry header: "GP", version, flags, srs id, then the envelope [minx, maxx, miny, maxy]
  const g = Buffer.from(row.geom);
  const envelope = (g[3] >> 1) & 7;
  if (envelope < 1) continue;
  const le = g[3] & 1;
  const d = (o) => (le ? g.readDoubleLE(o) : g.readDoubleBE(o));
  const [lon, lat] = toLonLat((d(8) + d(16)) / 2, (d(24) + d(32)) / 2);
  const p = projection([lon, lat]);
  if (!p) continue;
  const x = Math.floor(p[0]);
  const y = Math.floor(p[1]);
  if (x < 0 || y < 0 || x >= W || y >= H) continue;
  pop[y * W + x] += row.population;
  hexes++;
  people += row.population;
}
console.log(`${hexes.toLocaleString()} hexagons, ${Math.round(people / 1e6).toLocaleString()} million people`);

// 2. Ground area of every pixel in km². Natural Earth keeps latitude a function of y alone, so the
//    area is R² · cos(lat) · |dλ/dx| · |dφ/dy|, measured with the inverse projection.
const area = new Float32Array(W * H);
const KM = 6371.0088;
for (let y = 0; y < H; y++) {
  for (let x = 0; x < W; x++) {
    const a = projection.invert([x + 0.5, y + 0.5]);
    const b = projection.invert([x + 1.5, y + 0.5]);
    const c = projection.invert([x + 0.5, y + 1.5]);
    if (!a || !b || !c || Math.abs(a[1]) > 90 || Math.abs(a[0]) > 180) continue;
    // Outside the sphere invert still answers; keep only points that project back onto themselves
    const back = projection(a);
    if (!back || Math.abs(back[0] - x - 0.5) > 0.01 || Math.abs(back[1] - y - 0.5) > 0.01) continue;
    const rad = Math.PI / 180;
    area[y * W + x] = KM * KM * Math.cos(a[1] * rad) * Math.abs((b[0] - a[0]) * rad) * Math.abs((c[1] - a[1]) * rad);
  }
}

// 3. Soften both grids with the same small blur so a pixel finer than a hexagon reads the average
//    of its neighbourhood rather than all-or-nothing, then divide.
function blur(src, radius) {
  const k = [];
  for (let i = -radius; i <= radius; i++) k.push(Math.exp(-(i * i) / (2 * (radius / 2) ** 2)));
  const tmp = new Float32Array(src.length);
  const out = new Float32Array(src.length);
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    let s = 0;
    for (let i = -radius; i <= radius; i++) { const xx = x + i; if (xx >= 0 && xx < W) s += src[y * W + xx] * k[i + radius]; }
    tmp[y * W + x] = s;
  }
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    let s = 0;
    for (let i = -radius; i <= radius; i++) { const yy = y + i; if (yy >= 0 && yy < H) s += tmp[yy * W + x] * k[i + radius]; }
    out[y * W + x] = s;
  }
  return out;
}
const popB = blur(pop, 4);
const areaB = blur(area, 4);

// 4. Land mask from the same Natural Earth land the map draws, so the blur never spills into the sea.
const land = new Uint8Array(W * H);
{
  const topo = JSON.parse(readFileSync(new URL('../node_modules/world-atlas/land-50m.json', import.meta.url)));
  const rings = [];
  let ring = null;
  const context = {
    moveTo(x, y) { ring = [[x, y]]; rings.push(ring); },
    lineTo(x, y) { ring.push([x, y]); },
    closePath() {},
    arc() {},
  };
  geoPath(projection, context)(feature(topo, topo.objects.land));
  // Even-odd scanline fill at pixel centres
  const edges = [];
  for (const r of rings) for (let i = 0; i < r.length; i++) {
    const [x0, y0] = r[i];
    const [x1, y1] = r[(i + 1) % r.length];
    if (y0 !== y1) edges.push(y0 < y1 ? [x0, y0, x1, y1] : [x1, y1, x0, y0]);
  }
  edges.sort((a, b) => a[1] - b[1]);
  for (let y = 0; y < H; y++) {
    const cy = y + 0.5;
    const xs = [];
    for (const [x0, y0, x1, y1] of edges) {
      if (y0 > cy) break;
      if (y1 <= cy) continue;
      xs.push(x0 + ((cy - y0) / (y1 - y0)) * (x1 - x0));
    }
    xs.sort((a, b) => a - b);
    for (let i = 0; i + 1 < xs.length; i += 2) {
      const from = Math.max(0, Math.ceil(xs[i] - 0.5));
      const to = Math.min(W - 1, Math.floor(xs[i + 1] - 0.5));
      for (let x = from; x <= to; x++) land[y * W + x] = 1;
    }
  }
}

// 5. Classify into palette indices (0 = transparent).
const idx = new Uint8Array(W * H);
const counts = new Array(BREAKS.length + 1).fill(0);
for (let i = 0; i < idx.length; i++) {
  if (!land[i] || !area[i] || !areaB[i]) continue;
  const dens = popB[i] / areaB[i];
  let c = 0;
  while (c < BREAKS.length && dens >= BREAKS[c]) c++;
  idx[i] = c;
  counts[c]++;
}
console.log('pixels per class', counts.join(' / '));

// 6. Write indexed PNGs (palette + transparency), which compress far better than RGBA.
function crc32(buf) {
  let c = ~0;
  for (const b of buf) { c ^= b; for (let k = 0; k < 8; k++) c = (c >>> 1) ^ (0xedb88320 & -(c & 1)); }
  return ~c >>> 0;
}
function chunk(type, data) {
  const len = Buffer.alloc(4); len.writeUInt32BE(data.length);
  const body = Buffer.concat([Buffer.from(type, 'ascii'), data]);
  const crc = Buffer.alloc(4); crc.writeUInt32BE(crc32(body));
  return Buffer.concat([len, body, crc]);
}
const plte = Buffer.from([[0, 0, 0], ...COLOURS.map((h) => [1, 3, 5].map((o) => parseInt(h.slice(o, o + 2), 16)))].flat());
const trns = Buffer.from([0, ...COLOURS.map(() => 255)]);
/** The w x h window at (x0, y0) of a palette-index image `src` that is `sw` wide. */
function png(src, sw, x0, y0, w, h) {
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(w, 0); ihdr.writeUInt32BE(h, 4);
  ihdr[8] = 8; ihdr[9] = 3; // 8-bit, indexed colour
  const raw = Buffer.alloc((w + 1) * h);
  for (let y = 0; y < h; y++) {
    const row = (y0 + y) * sw + x0;
    raw[y * (w + 1)] = 1; // "Sub" filter: long runs of one class become runs of zeros
    for (let x = 0; x < w; x++) raw[y * (w + 1) + 1 + x] = (src[row + x] - (x ? src[row + x - 1] : 0)) & 255;
  }
  return Buffer.concat([
    Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]),
    chunk('IHDR', ihdr), chunk('PLTE', plte), chunk('tRNS', trns),
    chunk('IDAT', deflateSync(raw, { level: 9 })), chunk('IEND', Buffer.alloc(0)),
  ]);
}

rmSync(OUT, { recursive: true, force: true });
mkdirSync(OUT, { recursive: true });
let bytes = 0;
const write = (name, buf) => { writeFileSync(OUT + name, buf); bytes += buf.length; };

// Base: half size. Each 2 x 2 block takes the average class of its land pixels (empty if mostly sea).
const BW = W / 2;
const BH = H / 2;
const base = new Uint8Array(BW * BH);
for (let y = 0; y < BH; y++) {
  for (let x = 0; x < BW; x++) {
    let n = 0;
    let sum = 0;
    for (const [dx, dy] of [[0, 0], [1, 0], [0, 1], [1, 1]]) {
      const c = idx[(y * 2 + dy) * W + x * 2 + dx];
      if (c) { n++; sum += c; }
    }
    base[y * BW + x] = n >= 2 ? Math.round(sum / n) : 0;
  }
}
write('base.png', png(base, BW, 0, 0, BW, BH));

const TW = W / COLS;
const TH = H / ROWS;
for (let r = 0; r < ROWS; r++) for (let c = 0; c < COLS; c++) write(`t${c}-${r}.png`, png(idx, W, c * TW, r * TH, TW, TH));
console.log(`Wrote ${OUT} (base ${BW}×${BH}, ${COLS * ROWS} tiles of ${TW}×${TH}, ${Math.round(bytes / 1024)} KB in all)`);
