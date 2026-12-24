// Builds the God-mode "Stargazing" layer: where the sky is both dark and often clear. One transparent
// picture, already in the map's own projection, land only.
//
//   clear: mean total cloud cover around local midnight, 2016–2025, from the ERA5 reanalysis
//          (contains modified Copernicus Climate Change Service information), Google's public copy.
//   dark:  the glow that lamps within 200 km throw into the sky, worked out from NASA's Black Marble
//          2016 picture of the Earth at night (NASA Earth Observatory, public domain).
//
//   npm run stars              (reads about 7 GB of hourly cloud, keeps only the average in .cache/)
//
// In the sandbox prefix NODE_USE_ENV_PROXY=1.
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { deflateSync, gunzipSync } from 'node:zlib';
import { geoNaturalEarth1, geoPath } from 'd3-geo';
import { feature } from 'topojson-client';
import jpeg from 'jpeg-js';
import Blosc from 'numcodecs/blosc';

const CACHE = new URL('../.cache/', import.meta.url).pathname;
const OUT = new URL('../public/stars/', import.meta.url).pathname;
mkdirSync(CACHE, { recursive: true });
mkdirSync(OUT, { recursive: true });

const RAD = Math.PI / 180;

// ── 1. How often the night is clear ──

const ERA5 = 'https://storage.googleapis.com/gcp-public-data-arco-era5/ar/full_37-1h-0p25deg-chunk-1.zarr-v3/total_cloud_cover';
/** ERA5's grid: latitude 90 to -90, longitude 0 to 359.75 */
const CW = 1440;
const CH = 721;
const YEARS = [2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024, 2025];
const DAYS = [5, 15, 25];
/** Every third hour: the two nearest local midnight are blended at every longitude, so no seams show */
const HOURS = [0, 3, 6, 9, 12, 15, 18, 21];

/** Hours from local solar midnight, -12 to 12 */
const fromMidnight = (utc, lon) => ((((utc + lon / 15 + 12) % 24) + 24) % 24) - 12;

async function hourOfCloud(index) {
  for (let attempt = 1; ; attempt++) {
    try {
      const res = await fetch(`${ERA5}/${index}.0.0`);
      if (!res.ok) throw new Error(`${res.status} ${res.statusText} for hour ${index}`);
      const bytes = await new Blosc().decode(new Uint8Array(await res.arrayBuffer()));
      return new Float32Array(bytes.buffer, bytes.byteOffset, CW * CH);
    } catch (e) {
      if (attempt === 4) throw e;
      await new Promise((r) => setTimeout(r, 1000 * attempt));
    }
  }
}

/** The share of dark hours that are clear, per grid cell */
async function clearNights() {
  const file = `${CACHE}night-clear.bin`;
  if (existsSync(file)) return new Float32Array(readFileSync(file).buffer.slice(0));
  const jobs = [];
  for (const year of YEARS) {
    for (let month = 0; month < 12; month++) {
      for (const day of DAYS) {
        const date = Date.UTC(year, month, day);
        // The store counts hours from 1900
        const first = (date - Date.UTC(1900, 0, 1)) / 3600000;
        const doy = (date - Date.UTC(year, 0, 1)) / 86400000 + 1;
        const declination = -23.44 * Math.cos((2 * Math.PI * (doy + 10)) / 365.25) * RAD;
        for (const hour of HOURS) jobs.push({ index: first + hour, hour, declination });
      }
    }
  }
  const sum = new Float64Array(CW * CH);
  const count = new Float64Array(CW * CH);
  let next = 0;
  async function worker() {
    while (next < jobs.length) {
      const { index, hour, declination } = jobs[next++];
      const cloud = await hourOfCloud(index);
      for (let x = 0; x < CW; x++) {
        const t = fromMidnight(hour, x * 0.25);
        const weight = 1 - Math.abs(t) / 3;
        if (weight <= 0) continue;
        for (let y = 0; y < CH; y++) {
          const lat = (90 - y * 0.25) * RAD;
          // Only hours with the sun more than 12° down: polar summers have no night to look at
          const sun = Math.sin(lat) * Math.sin(declination) - Math.cos(lat) * Math.cos(declination) * Math.cos(t * 15 * RAD);
          if (sun > Math.sin(-12 * RAD)) continue;
          sum[y * CW + x] += cloud[y * CW + x] * weight;
          count[y * CW + x] += weight;
        }
      }
      if (next % 200 === 0) console.log(`cloud: ${next} of ${jobs.length} hours`);
    }
  }
  await Promise.all(Array.from({ length: 12 }, worker));
  const clear = Float32Array.from(sum, (s, i) => (count[i] ? 1 - s / count[i] : 0));
  writeFileSync(file, new Uint8Array(clear.buffer));
  return clear;
}

// ── 2. How dark the sky is ──

/** The three-globe package carries NASA's picture, shrunk to 4096 wide */
const PACKAGE = 'https://registry.npmjs.org/three-globe/-/three-globe-2.45.7.tgz';
const INSIDE = 'package/example/img/earth-night.jpg';

async function nightPicture() {
  const file = `${CACHE}earth-night.jpg`;
  if (existsSync(file)) return file;
  const res = await fetch(PACKAGE);
  if (!res.ok) throw new Error(`${res.status} ${res.statusText} for ${PACKAGE}`);
  const tar = gunzipSync(Buffer.from(await res.arrayBuffer()));
  // A tar is 512-byte headers (name, then size in octal at 124) each followed by the file, padded to 512
  for (let at = 0; at < tar.length; ) {
    const name = tar.toString('utf8', at, at + 100).replace(/\0.*$/s, '');
    const size = parseInt(tar.toString('ascii', at + 124, at + 136), 8) || 0;
    if (name === INSIDE) {
      writeFileSync(file, tar.subarray(at + 512, at + 512 + size));
      return file;
    }
    at += 512 + Math.ceil(size / 512) * 512;
  }
  throw new Error(`${INSIDE} not found in the package`);
}

/** Sky glow on a 2048 × 1024 grid of longitude and latitude, in arbitrary units */
const GW = 2048;
const GH = 1024;
async function skyGlow() {
  const { data, width, height } = jpeg.decode(readFileSync(await nightPicture()), { useTArray: true, formatAsRGBA: false, maxMemoryUsageInMB: 2048, maxResolutionInMP: 200 });
  const lamps = new Float32Array(GW * GH);
  for (let y = 0; y < height; y++) {
    const lat = 90 - ((y + 0.5) / height) * 180;
    // The moonlit ice of the far south would pass for lamps
    if (lat < -60) continue;
    for (let x = 0; x < width; x++) {
      const i = (y * width + x) * 3;
      // The ground in the picture is blue (more blue than red), the lamps warm or white; ice is pale blue
      const v = (data[i] - 0.65 * data[i + 2] - 10) / 110;
      if (v <= 0) continue;
      // Squared, to undo the picture's brightening of faint lights; times the pixel's area on the ground
      lamps[Math.floor((y * GH) / height) * GW + Math.floor((x * GW) / width)] += Math.min(1, v) ** 2 * Math.cos(lat * RAD);
    }
  }
  // Each lamp's glow falls off with distance (Walker's law, to the power -2.5), out to 200 km
  const glow = new Float32Array(GW * GH);
  const KM = (180 / GH) * 111.2;
  const REACH = 200;
  for (let y = 0; y < GH; y++) {
    const across = KM * Math.max(0.05, Math.cos((90 - ((y + 0.5) / GH) * 180) * RAD));
    const rows = Math.floor(REACH / KM);
    const cols = Math.floor(REACH / across);
    const kernel = [];
    for (let dy = -rows; dy <= rows; dy++) {
      for (let dx = -cols; dx <= cols; dx++) {
        const d = Math.hypot(dx * across, dy * KM);
        if (d <= REACH && y + dy >= 0 && y + dy < GH) kernel.push([dx, (y + dy) * GW, (d + 8) ** -2.5]);
      }
    }
    for (let x = 0; x < GW; x++) {
      const at = y * GW + x;
      for (const [dx, row, w] of kernel) {
        const lamp = lamps[row + ((x + dx + GW) % GW)];
        if (lamp) glow[at] += lamp * w;
      }
    }
  }
  return glow;
}

/** A value blended from the four nearest cells of a longitude/latitude grid that wraps east to west */
function sample(grid, w, h, x, y) {
  const x0 = Math.floor(x);
  const y0 = Math.max(0, Math.min(h - 1, Math.floor(y)));
  const y1 = Math.min(h - 1, y0 + 1);
  const fx = x - x0;
  const fy = Math.max(0, Math.min(1, y - y0));
  const l = ((x0 % w) + w) % w;
  const r = (l + 1) % w;
  return (grid[y0 * w + l] * (1 - fx) + grid[y0 * w + r] * fx) * (1 - fy) + (grid[y1 * w + l] * (1 - fx) + grid[y1 * w + r] * fx) * fy;
}

const clear = await clearNights();
const glow = await skyGlow();

/** Glow at which the stars start to fade, and at which only the brightest are left (log10) */
const DIM = -5.2;
const LOST = -2.4;
const darkness = (g) => Math.max(0, Math.min(1, (LOST - Math.log10(g + 1e-9)) / (LOST - DIM)));
/** Clear share of nights that counts as none at all, and as good as it gets */
const CLOUDY = 0.1;
const CLEAREST = 0.8;

function sky(lon, lat) {
  const c = sample(clear, CW, CH, (((lon % 360) + 360) % 360) / 0.25, (90 - lat) / 0.25);
  const g = sample(glow, GW, GH, ((lon + 180) / 360) * GW - 0.5, ((90 - lat) / 180) * GH - 0.5);
  const clarity = Math.max(0, Math.min(1, (c - CLOUDY) / (CLEAREST - CLOUDY)));
  return { clear: c, glow: g, score: darkness(g) * clarity };
}

// A check by eye: the great observatories should score high, the big cities near nothing
for (const [name, lon, lat] of [
  ['Paranal', -70.4, -24.63], ['Mauna Kea', -155.47, 19.82], ['La Palma', -17.89, 28.76], ['Karoo', 21.44, -30.71], ['Siding Spring', 149.07, -31.27],
  ['Central Sahara', 10, 24], ['Alqueva', -7.4, 38.3], ['Scottish Highlands', -4.8, 57.3], ['Amazon', -63, -4], ['North Greenland', -45, 75],
  ['Rural Bavaria', 12.3, 49.2], ['London', -0.1, 51.5], ['Lisbon', -9.15, 38.73], ['Paris', 2.35, 48.86], ['Cairo', 31.24, 30.05], ['Tokyo', 139.7, 35.68],
]) {
  const s = sky(lon, lat);
  console.log(`${name.padEnd(20)} clear ${s.clear.toFixed(2)}  glow ${Math.log10(s.glow + 1e-9).toFixed(1)}  score ${s.score.toFixed(2)}`);
}

// ── 3. The picture ──

/** Image pixels per map unit: about 13 km a pixel, a little finer than the data */
const SCALE = 3;
const W = 1000 * SCALE;
const H = 520 * SCALE;
// The same frame and turn as WorldMap.tsx
const projection = geoNaturalEarth1().rotate([-11, 0]).fitExtent([[8 * SCALE, 8 * SCALE], [W - 8 * SCALE, H - 8 * SCALE]], { type: 'Sphere' });

/** Land as a mask: the world's outlines, filled row by row (even-odd, so lakes stay open) */
const atlas = JSON.parse(readFileSync(new URL('../node_modules/world-atlas/land-50m.json', import.meta.url), 'utf8'));
const rings = [];
let ring = null;
geoPath(projection, {
  beginPath() {},
  moveTo(x, y) { ring = [[x, y]]; rings.push(ring); },
  lineTo(x, y) { ring.push([x, y]); },
  closePath() {},
  arc() {},
})(feature(atlas, atlas.objects.land));
const land = new Uint8Array(W * H);
const crossings = Array.from({ length: H }, () => []);
for (const r of rings) {
  for (let i = 0; i < r.length; i++) {
    const [ax, ay] = r[i];
    const [bx, by] = r[(i + 1) % r.length];
    for (let y = Math.max(0, Math.ceil(Math.min(ay, by) - 0.5)); y < H && y + 0.5 < Math.max(ay, by); y++) {
      crossings[y].push(ax + ((y + 0.5 - ay) / (by - ay)) * (bx - ax));
    }
  }
}
crossings.forEach((xs, y) => {
  xs.sort((a, b) => a - b);
  for (let i = 0; i + 1 < xs.length; i += 2) land.fill(1, y * W + Math.max(0, Math.round(xs[i])), y * W + Math.min(W, Math.round(xs[i + 1])));
});

/** Poor to great: parchment through dusk to a deep night blue. Mirrors STARS_RAMP in src/data/mapModes.ts. */
const RAMP = ['#efe6cc', '#d8cdb4', '#aeb2ae', '#7f93a4', '#56739a', '#35548a', '#1f3670', '#111d4a'];
const STEPS = 56;
const hex = (c) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
const palette = [[0, 0, 0]];
for (let i = 0; i < STEPS; i++) {
  const at = (i / (STEPS - 1)) * (RAMP.length - 1);
  const a = hex(RAMP[Math.floor(at)]);
  const b = hex(RAMP[Math.min(RAMP.length - 1, Math.floor(at) + 1)]);
  palette.push(a.map((v, k) => Math.round(v + (b[k] - v) * (at % 1))));
}
const pixels = new Uint8Array(W * H);
for (let y = 0; y < H; y++) {
  for (let x = 0; x < W; x++) {
    if (!land[y * W + x]) continue;
    const p = projection.invert([x + 0.5, y + 0.5]);
    if (p) pixels[y * W + x] = 1 + Math.round(sky(p[0], p[1]).score * (STEPS - 1));
  }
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
const ihdr = Buffer.alloc(13);
ihdr.writeUInt32BE(W, 0); ihdr.writeUInt32BE(H, 4);
ihdr[8] = 8; ihdr[9] = 3;
const raw = Buffer.alloc((W + 1) * H);
for (let y = 0; y < H; y++) raw.set(pixels.subarray(y * W, (y + 1) * W), y * (W + 1) + 1);
const png = Buffer.concat([
  Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]),
  chunk('IHDR', ihdr), chunk('PLTE', Buffer.from(palette.flat())), chunk('tRNS', Buffer.from([0])),
  chunk('IDAT', deflateSync(raw, { level: 9 })), chunk('IEND', Buffer.alloc(0)),
]);
writeFileSync(`${OUT}sky.png`, png);
console.log(`Wrote ${OUT}sky.png (${Math.round(png.length / 1024)} KB)`);
