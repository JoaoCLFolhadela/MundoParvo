// Builds two picture layers of the land in the flat map's own projection:
//   public/climate/  Köppen–Geiger climate zones 1991–2020 (Beck et al. 2023, CC BY 4.0, via Wikimedia Commons),
//                    folded into the ledger's climate words
//   public/relief/   hills and heights (Terrain Tiles on AWS: SRTM, GMTED and others), with finer tiles
//                    f<col>-<row>.png for close up, and the rivers and lakes as lines in water.json
//                    (Natural Earth, public domain)
// Each is a half-size base.png and full-size tiles t<col>-<row>.png, as the density layer is.
//   npm run land        (downloads once into .cache/; in the sandbox prefix NODE_USE_ENV_PROXY=1)
import { existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { deflateSync, inflateSync } from 'node:zlib';
import { geoNaturalEarth1, geoPath } from 'd3-geo';
import { feature } from 'topojson-client';

const CACHE = new URL('../.cache/', import.meta.url).pathname;
const PUBLIC = new URL('../public/', import.meta.url).pathname;
const KOPPEN = 'https://commons.wikimedia.org/wiki/Special:FilePath/Koppen-Geiger_Map_v2_World_1991%E2%80%932020.svg?width=3840';
const TERRAIN = 'https://s3.amazonaws.com/elevation-tiles-prod/terrarium/';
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
/** Close-up relief: mirrors FINE_* in WorldMap.tsx */
const FINE_SCALE = 16;
const FINE_COLS = 32;
const FINE_ROWS = 16;

/** The polygons or lines of a shape, projected: a list of point lists */
function projected(projection, shape) {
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

/** Paint the inside of rings (even-odd), a row at a time, on a picture W×H */
function fillRings(rings, W, H, paint) {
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

/** Cuts a picture into tiles <prefix><col>-<row>.png */
function tiles(name, prefix, { W, H }, pixels, palette, cols, rows) {
  let bytes = 0;
  for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
    const png = writePng(pixels, W, palette, c * (W / cols), r * (H / rows), W / cols, H / rows);
    writeFileSync(`${PUBLIC}${name}/${prefix}${c}-${r}.png`, png);
    bytes += png.length;
  }
  console.log(`Wrote ${cols * rows} ${name}/${prefix} tiles (${Math.round(bytes / 1024)} KB)`);
}

function save(name, { W, H }, pixels, palette, shrink) {
  const out = `${PUBLIC}${name}/`;
  rmSync(out, { recursive: true, force: true });
  mkdirSync(out, { recursive: true });
  let bytes = 0;
  const write = (file, buf) => { writeFileSync(out + file, buf); bytes += buf.length; };
  const base = new Uint8Array((W / 2) * (H / 2));
  for (let y = 0; y < H / 2; y++) for (let x = 0; x < W / 2; x++) base[y * (W / 2) + x] = shrink([pixels[2 * y * W + 2 * x], pixels[2 * y * W + 2 * x + 1], pixels[(2 * y + 1) * W + 2 * x], pixels[(2 * y + 1) * W + 2 * x + 1]]);
  write('base.png', writePng(base, W / 2, palette, 0, 0, W / 2, H / 2));
  console.log(`Wrote ${out}base.png (${Math.round(bytes / 1024)} KB)`);
  tiles(name, 't', { W, H }, pixels, palette, COLS, ROWS);
}

mkdirSync(CACHE, { recursive: true });
const require = (p) => JSON.parse(readFileSync(new URL(`../node_modules/${p}`, import.meta.url), 'utf8'));
const atlas = require('world-atlas/land-50m.json');
/** The picture at `scale` pixels per map unit: its projection, its land, and where each land pixel is on the globe */
function frame(scale, withLand = true) {
  const W = 1000 * scale;
  const H = 520 * scale;
  const projection = geoNaturalEarth1().rotate([-11, 0]).fitExtent([[8 * scale, 8 * scale], [W - 8 * scale, H - 8 * scale]], { type: 'Sphere' });
  if (!withLand) return { W, H, projection };
  const land = new Uint8Array(W * H);
  fillRings(projected(projection, coast), W, H, (i) => (land[i] = 1));
  const places = [];
  // Along a row the latitude holds and the longitude runs evenly, so two ends are enough
  const [turn] = projection.rotate();
  const [cx] = projection([-turn, 0]);
  for (let y = 0; y < H; y++) {
    const mid = projection.invert([cx, y + 0.5]);
    const side = projection.invert([cx + scale * 100, y + 0.5]);
    if (!mid || !side) continue;
    const step = ((((side[0] - mid[0]) % 360) + 540) % 360 - 180) / (scale * 100);
    for (let x = 0; x < W; x++) if (land[y * W + x]) places.push([y * W + x, ((((mid[0] + (x + 0.5 - cx) * step + 180) % 360) + 360) % 360) - 180, mid[1]]);
  }
  return { W, H, projection, land, places };
}
const coast = feature(atlas, atlas.objects.land);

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
  const six = frame(6);
  const { W, H, places } = six;
  const pixels = new Uint8Array(W * H);
  for (const [i, lon, lat] of places) {
    pixels[i] = near(Math.min(width - 13, Math.floor(left + ((lon + 180) / 360) * span)), Math.floor(top + ((90 - lat) / 180) * (span / 2)));
  }
  // A colour the list misses leaves a hole in the map: stop rather than ship it (small far islands are not in the picture)
  const bare = places.filter(([i]) => !pixels[i]).length;
  console.log(`climate: ${bare} of ${places.length} land pixels without a zone`);
  if (bare > places.length / 500) throw new Error('climate: too much land without a zone, check the colours in ZONES');
  // The most common of four, for the half-size base
  save('climate', six, pixels, COLOURS, (four) => four.sort((a, b) => four.filter((v) => v === b).length - four.filter((v) => v === a).length)[0]);
}

// ---------- Terrain ----------
// Heights from the Terrain Tiles on AWS (SRTM, GMTED and others), "terrarium" PNGs in Web Mercator
{
  const Z = 6;
  const N = 2 ** Z;
  const SIDE = 256 * N;
  const elev = new Int16Array(SIDE * SIDE);
  mkdirSync(`${CACHE}terrain`, { recursive: true });
  const wanted = [];
  for (let x = 0; x < N; x++) for (let y = 0; y < N; y++) wanted.push([x, y]);
  let next = 0;
  await Promise.all(Array.from({ length: 24 }, async () => {
    while (next < wanted.length) {
      const [tx, ty] = wanted[next++];
      const name = `terrain/${Z}-${tx}-${ty}.png`;
      let png;
      for (let attempt = 1; !png; attempt++) {
        try { png = await cached(name, `${TERRAIN}${Z}/${tx}/${ty}.png`); }
        catch (e) { if (attempt === 4) throw e; }
      }
      const { rgb } = readPng(png);
      for (let j = 0; j < 256; j++) for (let i = 0; i < 256; i++) {
        const k = (j * 256 + i) * 3;
        // Below the sea is painted as the shore: the map only shows land
        elev[(ty * 256 + j) * SIDE + tx * 256 + i] = Math.max(0, rgb[k] * 256 + rgb[k + 1] + rgb[k + 2] / 256 - 32768);
      }
    }
  }));

  /** Metres at a place, blended from the four nearest. Web Mercator stops at 85°, so the rest repeats its edge. */
  const metres = (lon, lat) => {
    const l = (Math.max(-85, Math.min(85, lat)) * Math.PI) / 180;
    const x = ((((lon + 180) / 360) % 1) + 1) % 1 * SIDE - 0.5;
    const y = ((1 - Math.asinh(Math.tan(l)) / Math.PI) / 2) * SIDE - 0.5;
    const x0 = Math.floor(x);
    const y0 = Math.max(0, Math.min(SIDE - 2, Math.floor(y)));
    const [fx, fy] = [x - x0, Math.max(0, Math.min(1, y - y0))];
    const [a, b] = [(x0 + SIDE) % SIDE, (x0 + 1) % SIDE];
    return (elev[y0 * SIDE + a] * (1 - fx) + elev[y0 * SIDE + b] * fx) * (1 - fy) + (elev[(y0 + 1) * SIDE + a] * (1 - fx) + elev[(y0 + 1) * SIDE + b] * fx) * fy;
  };

  // Low plains green, through ochre and brown, to pale summits
  const STOPS = [[0, [142, 166, 112]], [350, [176, 184, 122]], [950, [212, 190, 128]], [2000, [178, 136, 90]], [3500, [140, 102, 74]], [6400, [238, 232, 220]]];
  const tint = (h) => {
    const k = Math.max(1, STOPS.findIndex(([at]) => at >= h));
    const [[a, ca], [b, cb]] = [STOPS[k - 1], STOPS[k]];
    return ca.map((v, i) => v + ((cb[i] - v) * (h - a)) / (b - a));
  };
  // 28 heights × 9 lights fill one palette
  const HEIGHTS = 19;
  const LIGHTS = 13;
  const MID = (LIGHTS - 1) / 2;
  const heightOf = (i) => 6400 * (i / (HEIGHTS - 1)) ** 1.6;
  const palette = [null];
  for (let h = 0; h < HEIGHTS; h++) for (let l = 0; l < LIGHTS; l++) palette.push(tint(heightOf(h)).map((v) => Math.round(Math.max(0, Math.min(255, v * (1 + (l - MID) * 0.057))))));

  /** The relief at `scale` pixels per map unit */
  const paint = (scale) => {
    const f = frame(scale);
    const heights = new Float32Array(f.W * f.H);
    for (const [i, lon, lat] of f.places) heights[i] = metres(lon, lat);
    const pixels = new Uint8Array(f.W * f.H);
    /** Kilometres across one pixel. Finer pictures see steeper slopes, so the shading eases off with it */
    const km = 40000 / (1000 * scale);
    const strength = 0.033 / km ** 0.75;
    for (const [i] of f.places) {
      const h = heights[i];
      // Light from the north-west. Off the land there is no height to compare with: take this one
      const at = (j) => (f.land[j] ? heights[j] : h);
      const slope = at(i + f.W + 1) - at(i - f.W - 1) + (at(i + f.W) - at(i - f.W) + at(i + 1) - at(i - 1)) / 2;
      const hi = Math.max(0, Math.min(HEIGHTS - 1, Math.round((h / 6400) ** (1 / 1.6) * (HEIGHTS - 1))));
      const li = Math.max(0, Math.min(LIGHTS - 1, MID + Math.round(slope * strength)));
      pixels[i] = 1 + hi * LIGHTS + li;
    }
    return { f, pixels };
  };

  const near = paint(6);
  save('relief', near.f, near.pixels, palette, (four) => four[0]);
  // The close-up tiles, f<col>-<row>.png, fetched only when zoomed far in
  const fine = paint(FINE_SCALE);
  tiles('relief', 'f', fine.f, fine.pixels, palette, FINE_COLS, FINE_ROWS);
}

// ---------- Rivers and lakes ----------
// Drawn by the map as lines, so that they stay sharp at any zoom
{
  const { projection } = frame(1, false);
  const n = (v) => Math.round(v * 100) / 100;
  /** Drops points that barely leave the line between their neighbours (Douglas–Peucker) */
  const thin = (pts, give) => {
    if (pts.length < 3) return pts;
    const [a, b] = [pts[0], pts.at(-1)];
    const [dx, dy] = [b[0] - a[0], b[1] - a[1]];
    const len = Math.hypot(dx, dy);
    let [far, at] = [0, 0];
    for (let i = 1; i < pts.length - 1; i++) {
      const d = len ? Math.abs(dy * (pts[i][0] - a[0]) - dx * (pts[i][1] - a[1])) / len : Math.hypot(pts[i][0] - a[0], pts[i][1] - a[1]);
      if (d > far) [far, at] = [d, i];
    }
    return far > give ? [...thin(pts.slice(0, at + 1), give).slice(0, -1), ...thin(pts.slice(at), give)] : [a, b];
  };
  const d = (rings, close) => rings.map((r) => `M${thin(r, 0.025).map(([x, y]) => `${n(x)},${n(y)}`).join('L')}${close ? 'Z' : ''}`).join('');
  const load = async (name) => JSON.parse(await cached(`${name}.geojson`, `${NATURAL}${name}.geojson`)).features.filter((f) => f.geometry);
  const lakes = (await load('ne_10m_lakes')).filter((f) => f.properties.scalerank <= 6).map((f) => d(projected(projection, f), true));
  const rivers = (await load('ne_10m_rivers_lake_centerlines'))
    .filter((f) => f.properties.scalerank <= 8)
    // Great rivers first: the map shows the small ones only up close
    .map((f) => [f.properties.scalerank <= 4 ? 1 : f.properties.scalerank <= 6 ? 2 : 3, d(projected(projection, f), false)]);
  const out = JSON.stringify({ lakes: lakes.filter(Boolean), rivers: rivers.filter((r) => r[1]) });
  writeFileSync(`${PUBLIC}relief/water.json`, out);
  console.log(`Wrote water.json (${Math.round(out.length / 1024)} KB)`);
}
