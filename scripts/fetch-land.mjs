// Builds two picture layers of the land in the flat map's own projection:
//   public/climate/  Köppen–Geiger climate zones 1991–2020 (Beck et al. 2023, CC BY 4.0, via Wikimedia Commons),
//                    folded into the ledger's climate words
//   public/relief/   hills and heights (NASA topography, shipped in the three-globe package) with the great
//                    rivers and lakes (Natural Earth, public domain)
// Each is a half-size base.png and full-size tiles t<col>-<row>.png, as the density layer is.
//   npm run land        (downloads once into .cache/; in the sandbox prefix NODE_USE_ENV_PROXY=1)
import { existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { deflateSync, gunzipSync, inflateSync } from 'node:zlib';
import { geoNaturalEarth1, geoPath } from 'd3-geo';
import { feature } from 'topojson-client';

const CACHE = new URL('../.cache/', import.meta.url).pathname;
const PUBLIC = new URL('../public/', import.meta.url).pathname;
const KOPPEN = 'https://commons.wikimedia.org/wiki/Special:FilePath/Koppen-Geiger_Map_v2_World_1991%E2%80%932020.svg?width=3840';
const PACKAGE = 'https://registry.npmjs.org/three-globe/-/three-globe-2.45.7.tgz';
const NATURAL = 'https://raw.githubusercontent.com/nvkelso/natural-earth-vector/master/geojson/';

async function cached(name, url) {
  const file = CACHE + name;
  if (!existsSync(file)) {
    const res = await fetch(url, { headers: { 'user-agent': 'mundoparvo-data-script' } });
    if (!res.ok) throw new Error(`${res.status} ${url}`);
    writeFileSync(file, Buffer.from(await res.arrayBuffer()));
  }
  return readFileSync(file);
}

/** One file out of a .tgz (512-byte headers: name, then size in octal at 124) */
function untar(tgz, inside) {
  const tar = gunzipSync(tgz);
  for (let at = 0; at < tar.length; ) {
    const name = tar.toString('utf8', at, at + 100).replace(/\0.*$/s, '');
    const size = parseInt(tar.toString('ascii', at + 124, at + 136), 8) || 0;
    if (name === inside) return tar.subarray(at + 512, at + 512 + size);
    at += 512 + Math.ceil(size / 512) * 512;
  }
  throw new Error(`${inside} not found`);
}

/** Just enough PNG reading: 8-bit grey, RGB, palette or RGBA, not interlaced. Gives RGB. */
function readPng(buf) {
  let width, height, type, plte;
  const parts = [];
  for (let at = 8; at < buf.length; ) {
    const len = buf.readUInt32BE(at);
    const name = buf.toString('ascii', at + 4, at + 8);
    const body = buf.subarray(at + 8, at + 8 + len);
    if (name === 'IHDR') {
      [width, height, type] = [body.readUInt32BE(0), body.readUInt32BE(4), body[9]];
      if (body[8] !== 8 || body[12]) throw new Error('unexpected PNG');
    }
    if (name === 'PLTE') plte = body;
    if (name === 'IDAT') parts.push(body);
    at += 12 + len;
  }
  const n = { 0: 1, 2: 3, 3: 1, 4: 2, 6: 4 }[type];
  const raw = inflateSync(Buffer.concat(parts));
  const line = width * n;
  const px = new Uint8Array(line * height);
  for (let y = 0; y < height; y++) {
    const filter = raw[y * (line + 1)];
    for (let x = 0; x < line; x++) {
      const i = y * line + x;
      const a = x >= n ? px[i - n] : 0;
      const b = y ? px[i - line] : 0;
      const c = x >= n && y ? px[i - line - n] : 0;
      let add = 0;
      if (filter === 1) add = a;
      else if (filter === 2) add = b;
      else if (filter === 3) add = (a + b) >> 1;
      else if (filter === 4) {
        const p = a + b - c;
        const [pa, pb, pc] = [Math.abs(p - a), Math.abs(p - b), Math.abs(p - c)];
        add = pa <= pb && pa <= pc ? a : pb <= pc ? b : c;
      }
      px[i] = raw[y * (line + 1) + 1 + x] + add;
    }
  }
  const rgb = new Uint8Array(width * height * 3);
  for (let i = 0; i < width * height; i++) {
    for (let k = 0; k < 3; k++) rgb[i * 3 + k] = type === 3 ? plte[px[i] * 3 + k] : px[i * n + (n >= 3 ? k : 0)];
  }
  return { width, height, rgb };
}

function crc32(buf) {
  let c = ~0;
  for (const b of buf) { c ^= b; for (let k = 0; k < 8; k++) c = (c >>> 1) ^ (0xedb88320 & -(c & 1)); }
  return ~c >>> 0;
}
function chunk(type, body) {
  const len = Buffer.alloc(4); len.writeUInt32BE(body.length);
  const named = Buffer.concat([Buffer.from(type, 'ascii'), body]);
  const crc = Buffer.alloc(4); crc.writeUInt32BE(crc32(named));
  return Buffer.concat([len, named, crc]);
}
/** A palette PNG of the w×h window at (x0, y0); index 0 is clear */
function writePng(src, sw, palette, x0, y0, w, h) {
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(w, 0); ihdr.writeUInt32BE(h, 4);
  ihdr[8] = 8; ihdr[9] = 3;
  const raw = Buffer.alloc((w + 1) * h);
  for (let y = 0; y < h; y++) raw.set(src.subarray((y0 + y) * sw + x0, (y0 + y) * sw + x0 + w), y * (w + 1) + 1);
  return Buffer.concat([
    Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]),
    chunk('IHDR', ihdr),
    chunk('PLTE', Buffer.from(palette.flatMap((c) => c ?? [0, 0, 0]))),
    chunk('tRNS', Buffer.from(palette.map((c) => (c ? 255 : 0)))),
    chunk('IDAT', deflateSync(raw, { level: 9 })), chunk('IEND', Buffer.alloc(0)),
  ]);
}

// The same frame and turn as WorldMap.tsx
const COLS = 8;
const ROWS = 4;
const SCALE = 6;
const W = 1000 * SCALE;
const H = 520 * SCALE;
const projection = geoNaturalEarth1().rotate([-11, 0]).fitExtent([[8 * SCALE, 8 * SCALE], [W - 8 * SCALE, H - 8 * SCALE]], { type: 'Sphere' });

/** The polygons or lines of a shape, projected: a list of point lists */
function projected(shape) {
  const rings = [];
  let ring;
  geoPath(projection, {
    moveTo: (x, y) => rings.push((ring = [[x, y]])),
    lineTo: (x, y) => ring.push([x, y]),
    closePath: () => ring.push(ring[0]),
    arc: () => {},
    beginPath: () => {},
  })(shape);
  return rings;
}

/** Paint the inside of rings (even-odd), a row at a time */
function fillRings(rings, paint) {
  const rows = Array.from({ length: H }, () => []);
  for (const ring of rings) {
    for (let i = 1; i < ring.length; i++) {
      let [[x0, y0], [x1, y1]] = [ring[i - 1], ring[i]];
      if (y0 > y1) [x0, y0, x1, y1] = [x1, y1, x0, y0];
      for (let y = Math.max(0, Math.ceil(y0 - 0.5)); y + 0.5 < y1 && y < H; y++) rows[y].push(x0 + ((y + 0.5 - y0) / (y1 - y0)) * (x1 - x0));
    }
  }
  rows.forEach((xs, y) => {
    xs.sort((a, b) => a - b);
    for (let i = 0; i + 1 < xs.length; i += 2) for (let x = Math.ceil(xs[i] - 0.5); x + 0.5 < xs[i + 1]; x++) paint(y * W + x);
  });
}

function save(name, pixels, palette, shrink) {
  const out = `${PUBLIC}${name}/`;
  rmSync(out, { recursive: true, force: true });
  mkdirSync(out, { recursive: true });
  let bytes = 0;
  const write = (file, buf) => { writeFileSync(out + file, buf); bytes += buf.length; };
  const base = new Uint8Array((W / 2) * (H / 2));
  for (let y = 0; y < H / 2; y++) for (let x = 0; x < W / 2; x++) base[y * (W / 2) + x] = shrink([pixels[2 * y * W + 2 * x], pixels[2 * y * W + 2 * x + 1], pixels[(2 * y + 1) * W + 2 * x], pixels[(2 * y + 1) * W + 2 * x + 1]]);
  write('base.png', writePng(base, W / 2, palette, 0, 0, W / 2, H / 2));
  for (let r = 0; r < ROWS; r++) for (let c = 0; c < COLS; c++) write(`t${c}-${r}.png`, writePng(pixels, W, palette, c * (W / COLS), r * (H / ROWS), W / COLS, H / ROWS));
  console.log(`Wrote ${out} (${Math.round(bytes / 1024)} KB)`);
}

mkdirSync(CACHE, { recursive: true });
const require = (p) => JSON.parse(readFileSync(new URL(`../node_modules/${p}`, import.meta.url), 'utf8'));
const atlas = require('world-atlas/land-50m.json');
const land = new Uint8Array(W * H);
fillRings(projected(feature(atlas, atlas.objects.land)), (i) => (land[i] = 1));
/** Where each land pixel is on the globe */
const places = [];
for (let i = 0; i < land.length; i++) {
  if (!land[i]) continue;
  const p = projection.invert([(i % W) + 0.5, Math.floor(i / W) + 0.5]);
  if (p) places.push([i, p[0], p[1]]);
}

// ---------- Climate zones ----------
{
  /** Beck's colours for Köppen's classes, grouped as the ledger words them. Keep the order in step with data/climate.ts. */
  const ZONES = [
    [[0, 0, 255]],
    [[0, 120, 255]],
    [[70, 170, 250]],
    [[255, 0, 0], [255, 150, 150]],
    [[245, 165, 0], [255, 220, 100]],
    [[255, 255, 0], [200, 200, 0], [150, 150, 0]],
    [[150, 255, 150], [100, 200, 100], [50, 150, 50], [200, 255, 80]],
    [[100, 255, 80], [50, 200, 0]],
    [[255, 0, 255], [200, 0, 200], [170, 175, 255], [90, 120, 220], [0, 255, 255], [55, 200, 255]],
    [[150, 50, 150], [150, 100, 150], [75, 80, 180], [50, 0, 135], [0, 125, 125], [0, 70, 95]],
    [[178, 178, 178]],
    [[102, 102, 102]],
  ];
  const COLOURS = [null, [29, 84, 55], [59, 122, 70], [156, 176, 84], [222, 176, 98], [232, 208, 138], [184, 116, 64], [128, 170, 112], [112, 148, 140], [138, 126, 158], [82, 104, 122], [188, 184, 170], [236, 234, 226]];
  const { width, rgb } = readPng(await cached('koppen.png', KOPPEN));
  // The world's frame inside the picture (the rest is its key), as shares of the picture's width
  const left = (36.5 / 3840) * width;
  const span = (3769 / 3840) * width;
  const top = (268 / 3840) * width;
  const known = new Map();
  ZONES.forEach((colours, z) => colours.forEach((c) => known.set((c[0] << 16) | (c[1] << 8) | c[2], z + 1)));
  // Commons' renderer can be a shade off the legend (75,80,179 for 75,80,180), so allow that much
  for (const [z, colours] of ZONES.entries()) for (const [r, g, b] of colours) {
    for (let dr = -2; dr <= 2; dr++) for (let dg = -2; dg <= 2; dg++) for (let db = -2; db <= 2; db++) {
      const [x, y, w] = [r + dr, g + dg, b + db];
      const key = (x << 16) | (y << 8) | w;
      if (x >= 0 && y >= 0 && w >= 0 && x < 256 && y < 256 && w < 256 && !known.has(key)) known.set(key, z + 1);
    }
  }
  const zoneAt = (x, y) => {
    const i = (y * width + x) * 3;
    return known.get((rgb[i] << 16) | (rgb[i + 1] << 8) | rgb[i + 2]) ?? 0;
  };
  /** The zone at a place, or the nearest one where the picture has a border line or sea */
  const near = (x, y) => {
    for (let r = 0; r <= 12; r++) {
      for (let dy = -r; dy <= r; dy++) for (let dx = -r; dx <= r; dx += Math.abs(dy) === r ? 1 : Math.max(1, 2 * r)) {
        const z = zoneAt(x + dx, y + dy);
        if (z) return z;
      }
    }
    return 0;
  };
  const pixels = new Uint8Array(W * H);
  for (const [i, lon, lat] of places) {
    pixels[i] = near(Math.min(width - 13, Math.floor(left + ((lon + 180) / 360) * span)), Math.floor(top + ((90 - lat) / 180) * (span / 2)));
  }
  // A colour the list misses leaves a hole in the map: stop rather than ship it (small far islands are not in the picture)
  const bare = places.filter(([i]) => !pixels[i]).length;
  console.log(`climate: ${bare} of ${places.length} land pixels without a zone`);
  if (bare > places.length / 500) throw new Error('climate: too much land without a zone, check the colours in ZONES');
  // The most common of four, for the half-size base
  save('climate', pixels, COLOURS, (four) => four.sort((a, b) => four.filter((v) => v === b).length - four.filter((v) => v === a).length)[0]);
}

// ---------- Terrain and rivers ----------
{
  const { width, height, rgb } = readPng(untar(await cached('three-globe.tgz', PACKAGE), 'package/example/img/earth-topology.png'));
  const heightAt = (x, y) => rgb[(Math.max(0, Math.min(height - 1, y)) * width + ((x + width) % width)) * 3];
  const blend = (lon, lat, f) => {
    const x = ((lon + 180) / 360) * width - 0.5;
    const y = ((90 - lat) / 180) * height - 0.5;
    const [x0, y0] = [Math.floor(x), Math.floor(y)];
    const [fx, fy] = [x - x0, y - y0];
    return (f(x0, y0) * (1 - fx) + f(x0 + 1, y0) * fx) * (1 - fy) + (f(x0, y0 + 1) * (1 - fx) + f(x0 + 1, y0 + 1) * fx) * fy;
  };
  /** Light from the north-west: slopes facing it are bright */
  const slope = (x, y) => heightAt(x + 1, y + 1) + heightAt(x, y + 1) / 2 + heightAt(x + 1, y) / 2 - heightAt(x - 1, y - 1) - heightAt(x, y - 1) / 2 - heightAt(x - 1, y) / 2;
  // Low plains green, through ochre and brown, to pale summits
  const STOPS = [[0, [142, 166, 112]], [14, [176, 184, 122]], [38, [212, 190, 128]], [80, [178, 136, 90]], [140, [140, 102, 74]], [255, [238, 232, 220]]];
  const tint = (h) => {
    const k = STOPS.findIndex(([at]) => at >= h) || 1;
    const [[a, ca], [b, cb]] = [STOPS[k - 1], STOPS[k]];
    return ca.map((v, i) => v + ((cb[i] - v) * (h - a)) / (b - a));
  };
  // 24 heights × 7 lights, then two blues for water
  const HEIGHTS = 24;
  const LIGHTS = 7;
  const heightOf = (i) => 255 * (i / (HEIGHTS - 1)) ** 1.6;
  const palette = [null];
  for (let h = 0; h < HEIGHTS; h++) for (let l = 0; l < LIGHTS; l++) palette.push(tint(heightOf(h)).map((v) => Math.round(Math.max(0, Math.min(255, v * (1 + (l - 3) * 0.11))))));
  const WATER = palette.length;
  palette.push([74, 118, 140]);
  const pixels = new Uint8Array(W * H);
  for (const [i, lon, lat] of places) {
    const h = blend(lon, lat, heightAt);
    const hi = Math.min(HEIGHTS - 1, Math.round((h / 255) ** (1 / 1.6) * (HEIGHTS - 1)));
    const li = Math.max(0, Math.min(LIGHTS - 1, 3 + Math.round(blend(lon, lat, slope) / 7)));
    pixels[i] = 1 + hi * LIGHTS + li;
  }
  const lakes = JSON.parse(await cached('lakes.geojson', `${NATURAL}ne_50m_lakes.geojson`));
  // Each lake by itself: filled together, two that touch would cancel out
  for (const f of lakes.features) fillRings(projected(f), (i) => (pixels[i] = WATER));
  const rivers = JSON.parse(await cached('rivers.geojson', `${NATURAL}ne_50m_rivers_lake_centerlines.geojson`));
  for (const f of rivers.features) {
    const rank = f.properties.scalerank;
    const half = rank <= 2 ? 2.6 : rank <= 4 ? 1.8 : 1.2;
    for (const line of projected(f)) {
      for (let k = 1; k < line.length; k++) {
        const [[x0, y0], [x1, y1]] = [line[k - 1], line[k]];
        const steps = Math.ceil(Math.hypot(x1 - x0, y1 - y0)) || 1;
        for (let s = 0; s <= steps; s++) {
          const [cx, cy] = [x0 + ((x1 - x0) * s) / steps, y0 + ((y1 - y0) * s) / steps];
          for (let y = Math.floor(cy - half); y <= cy + half; y++) for (let x = Math.floor(cx - half); x <= cx + half; x++) {
            if (y >= 0 && y < H && x >= 0 && x < W && Math.hypot(x + 0.5 - cx, y + 0.5 - cy) <= half && land[y * W + x]) pixels[y * W + x] = WATER;
          }
        }
      }
    }
  }
  // Water wins the half-size base, so that rivers don't break up; else the first of the four
  save('relief', pixels, palette, (four) => (four.includes(WATER) ? WATER : four[0]));
}
