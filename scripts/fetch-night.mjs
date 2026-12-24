// Builds the "Night lights" layer from NASA's Black Marble 2016 picture of the Earth at night
// (NASA Earth Observatory, Joshua Stevens, from Suomi NPP VIIRS data by Miguel Román; public domain).
// Only the lights are kept, not the moonlit ground. Writes:
//   public/night/base.png, t<col>-<row>.png   the flat map's picture, already in its projection
//   public/night/globe.jpg, globe-small.jpg   lights alone, flat longitude/latitude, for the globe
//
//   npm run night              (downloads a 4096 × 2048 copy once into .cache/)
//   npm run night -- <file>    (use a bigger original, e.g. BlackMarble_2016_3km.jpg, 13500 × 6750)
//
// In the sandbox prefix NODE_USE_ENV_PROXY=1.
import { existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { deflateSync, gunzipSync } from 'node:zlib';
import { geoNaturalEarth1 } from 'd3-geo';
import jpeg from 'jpeg-js';

/** The three-globe package carries NASA's picture, shrunk to 4096 wide */
const PACKAGE = 'https://registry.npmjs.org/three-globe/-/three-globe-2.45.7.tgz';
const INSIDE = 'package/example/img/earth-night.jpg';
const CACHE = new URL('../.cache/', import.meta.url).pathname;
const OUT = new URL('../public/night/', import.meta.url).pathname;

async function source() {
  if (process.argv[2]) return process.argv[2];
  mkdirSync(CACHE, { recursive: true });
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

// 1. Lights alone, 0–1. The ground in the picture is blue (more blue than red), the lamps warm or white.
const { data, width, height } = jpeg.decode(readFileSync(await source()), { useTArray: true, formatAsRGBA: false, maxMemoryUsageInMB: 2048, maxResolutionInMP: 200 });
const lights = new Float32Array(width * height);
for (let i = 0; i < lights.length; i++) {
  const v = (data[i * 3] - 0.45 * data[i * 3 + 2] - 8) / 125;
  lights[i] = v > 0 ? Math.min(1, v) ** 0.7 : 0;
}

/** The light at a place, blended from the four nearest pixels */
function at(lon, lat) {
  const x = ((lon + 180) / 360) * width - 0.5;
  const y = Math.max(0, Math.min(height - 1.001, ((90 - lat) / 180) * height - 0.5));
  const x0 = Math.floor(x);
  const y0 = Math.floor(y);
  const fx = x - x0;
  const fy = y - y0;
  const left = ((x0 % width) + width) % width;
  const right = (left + 1) % width;
  const top = y0 * width;
  const low = Math.min(height - 1, y0 + 1) * width;
  return (lights[top + left] * (1 - fx) + lights[top + right] * fx) * (1 - fy) + (lights[low + left] * (1 - fx) + lights[low + right] * fx) * fy;
}

// PNG and JPEG writing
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
/** 0 is dark (clear); the rest run from a thin amber to a near-white gold, thickening as they go */
const STEPS = 48;
const palette = [[0, 0, 0, 0]];
for (let i = 1; i <= STEPS; i++) {
  const t = i / STEPS;
  const mix = (a, b) => Math.round(a + (b - a) * t);
  palette.push([mix(214, 255), mix(128, 243), mix(52, 205), Math.round(255 * Math.min(1, t ** 0.55 * 1.2))]);
}
const plte = Buffer.from(palette.flatMap((c) => c.slice(0, 3)));
const trns = Buffer.from(palette.map((c) => c[3]));
/** The w x h window at (x0, y0) of a palette-index picture `src` that is `sw` wide */
function png(src, sw, x0, y0, w, h) {
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(w, 0); ihdr.writeUInt32BE(h, 4);
  ihdr[8] = 8; ihdr[9] = 3;
  const raw = Buffer.alloc((w + 1) * h);
  for (let y = 0; y < h; y++) raw.set(src.subarray((y0 + y) * sw + x0, (y0 + y) * sw + x0 + w), y * (w + 1) + 1);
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

// 2. The flat map's picture: the same frame and turn as WorldMap.tsx, a half-size base and full-size tiles
const COLS = 8;
const ROWS = 4;
const SCALE = 6;
const W = 1000 * SCALE;
const H = 520 * SCALE;
const projection = geoNaturalEarth1().rotate([-11, 0]).fitExtent([[8 * SCALE, 8 * SCALE], [W - 8 * SCALE, H - 8 * SCALE]], { type: 'Sphere' });
const flat = new Float32Array(W * H);
for (let y = 0; y < H; y++) {
  for (let x = 0; x < W; x++) {
    const p = projection.invert([x + 0.5, y + 0.5]);
    if (!p || Math.abs(p[1]) > 90 || Math.abs(p[0]) > 180) continue;
    // Outside the world's edge invert still answers: keep only points that land back where they came from
    const back = projection(p);
    if (!back || Math.abs(back[0] - x - 0.5) > 0.01 || Math.abs(back[1] - y - 0.5) > 0.01) continue;
    flat[y * W + x] = at(p[0], p[1]);
  }
}
const step = (v) => (v > 0.02 ? Math.max(1, Math.round(v * STEPS)) : 0);
const idx = Uint8Array.from(flat, step);
const base = new Uint8Array((W / 2) * (H / 2));
for (let y = 0; y < H / 2; y++) {
  for (let x = 0; x < W / 2; x++) {
    const [a, b, c, d] = [flat[2 * y * W + 2 * x], flat[2 * y * W + 2 * x + 1], flat[(2 * y + 1) * W + 2 * x], flat[(2 * y + 1) * W + 2 * x + 1]];
    // Leaning to the brightest, so that lone towns don't fade away when the picture is shrunk
    base[y * (W / 2) + x] = step(((a + b + c + d) / 4 + Math.max(a, b, c, d)) / 2);
  }
}
write('base.png', png(base, W / 2, 0, 0, W / 2, H / 2));
for (let r = 0; r < ROWS; r++) for (let c = 0; c < COLS; c++) write(`t${c}-${r}.png`, png(idx, W, c * (W / COLS), r * (H / ROWS), W / COLS, H / ROWS));

// 3. The globe's pictures: lights alone as grey, longitude by latitude
for (const [name, gw] of [['globe.jpg', 4096], ['globe-small.jpg', 2048]]) {
  const gh = gw / 2;
  const rgba = Buffer.alloc(gw * gh * 4, 255);
  const n = Math.max(1, Math.round(width / gw));
  for (let y = 0; y < gh; y++) {
    for (let x = 0; x < gw; x++) {
      let sum = 0;
      let top = 0;
      for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) {
        const v = at(((x + (i + 0.5) / n) / gw) * 360 - 180, 90 - ((y + (j + 0.5) / n) / gh) * 180);
        sum += v;
        if (v > top) top = v;
      }
      const g = Math.round(((sum / (n * n) + top) / 2) * 255);
      rgba.fill(g, (y * gw + x) * 4, (y * gw + x) * 4 + 3);
    }
  }
  write(name, jpeg.encode({ data: rgba, width: gw, height: gh }, 82).data);
}
console.log(`Wrote ${OUT} from ${width}×${height} (${Math.round(bytes / 1024)} KB in all)`);
