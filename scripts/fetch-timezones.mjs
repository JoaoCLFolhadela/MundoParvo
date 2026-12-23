#!/usr/bin/env node
// Builds God mode's "Time zones" map: the world's time zone areas, already projected to the map's
// SVG coordinates, one merged path per UTC offset. Lands and seas both carry a zone, as on a wall map.
//
// Source: Natural Earth 1:10m "Time Zones" (public domain), based on the CIA World Factbook zone map.
// Writes src/data/generated/timezones.json: [{ offset, label, d, x }] where x is where the label
// goes along the top of the map.
//
//   npm run timezones     (behind an HTTPS proxy: NODE_USE_ENV_PROXY=1 npm run timezones)
import { writeFile } from 'node:fs/promises';
import { geoNaturalEarth1, geoPath } from 'd3-geo';
import { topology } from 'topojson-server';
import { presimplify, simplify } from 'topojson-simplify';
import { merge } from 'topojson-client';

const URL_ = 'https://raw.githubusercontent.com/nvkelso/natural-earth-vector/master/geojson/ne_10m_time_zones.geojson';
const OUT = new URL('../src/data/generated/timezones.json', import.meta.url);
// Must match WorldMap.tsx (viewBox 1000 x 520, sphere fitted with an 8-unit margin)
const projection = geoNaturalEarth1().rotate([-11, 0]).fitExtent([[8, 8], [992, 512]], { type: 'Sphere' });
const path = geoPath(projection).digits(1);

const res = await fetch(URL_);
if (!res.ok) throw new Error(`${res.status} ${URL_}`);
const geo = await res.json();

// One topology so neighbouring zones share their edges, then thinned so the file stays small
let topo = topology({ zones: geo }, 1e5);
topo = simplify(presimplify(topo), 0.02);

const byOffset = new Map();
for (const g of topo.objects.zones.geometries) {
  const offset = Number(g.properties.zone);
  if (!Number.isFinite(offset)) continue;
  if (!byOffset.has(offset)) byOffset.set(offset, []);
  byOffset.get(offset).push(g);
}

const sign = (o) => (o > 0 ? '+' : o < 0 ? '−' : '');
const label = (o) => {
  const h = Math.trunc(Math.abs(o));
  const m = Math.round((Math.abs(o) - h) * 60);
  return `${sign(o)}${h}${m ? `:${String(m).padStart(2, '0')}` : ''}`;
};

const zones = [...byOffset.entries()]
  .sort((a, b) => a[0] - b[0])
  .map(([offset, geoms]) => {
    const shape = merge(topo, geoms);
    const d = path(shape) ?? '';
    // Whole-hour zones get a label over their meridian (15° per hour); odd ones are named on hover only
    // -12 lies past the map's cut at 169°W, next to +12 on the right edge: that one label serves both
    const whole = Number.isInteger(offset) && offset > -12 && offset <= 12;
    const top = whole ? projection([offset * 15, 84]) : null;
    return { offset, label: label(offset), d, ...(top ? { x: Math.round(top[0] * 10) / 10, y: Math.round(top[1] * 10) / 10 } : {}) };
  })
  .filter((z) => z.d);

await writeFile(OUT, JSON.stringify(zones));
console.log(`${zones.length} zones, ${(JSON.stringify(zones).length / 1024).toFixed(0)} KB → ${OUT.pathname}`);
