#!/usr/bin/env node
// Downloads Natural Earth populated places (public domain) and writes a compact
// list of capitals and major cities to src/data/generated/cities.json.
// Run with: npm run cities   (behind an HTTPS proxy: NODE_USE_ENV_PROXY=1 npm run cities)
import { writeFile } from 'node:fs/promises';

const URL_NE =
  'https://raw.githubusercontent.com/nvkelso/natural-earth-vector/master/geojson/ne_10m_populated_places_simple.geojson';
const OUT = new URL('../src/data/generated/cities.json', import.meta.url);

const res = await fetch(URL_NE);
if (!res.ok) throw new Error(`${res.status} ${URL_NE}`);
const geo = await res.json();

// names the source has not caught up with
const RENAMED = { 'Nur-Sultan': 'Astana' };

const cities = geo.features
  .map((f) => {
    const p = f.properties;
    return {
      n: RENAMED[p.name] ?? p.name,
      x: Number(f.geometry.coordinates[0].toFixed(3)),
      y: Number(f.geometry.coordinates[1].toFixed(3)),
      p: p.pop_max,
      c: p.adm0cap === 1 ? 1 : 0, // national capital
      r: p.scalerank, // 0 = most important
      a: p.adm0_a3 === 'KOS' ? 'XKX' : p.adm0_a3, // country, so no city shows before its own capital
    };
  })
  .filter((c) => c.c === 1 || c.p >= 300_000)
  .sort((a, b) => b.c - a.c || a.r - b.r || b.p - a.p);

await writeFile(OUT, JSON.stringify(cities));
console.log(`Wrote ${cities.length} cities to ${OUT.pathname}`);
