#!/usr/bin/env node
// Builds each nation's sea zone (Exclusive Economic Zone, 200 nautical miles out from its coasts) for the
// map and the ledger: one projected SVG path and an area in km² per ISO3 code.
// A sovereign state's entry holds all its zones (France includes French Polynesia, Portugal the Azores and
// Madeira); dependent territories with their own map shape (Greenland, New Caledonia...) also get their own.
// Joint regimes and zones claimed by two or more nations are left out.
//
// Source: Marine Regions, Flanders Marine Institute (2019), Maritime Boundaries Geodatabase: Exclusive
// Economic Zones v11 (CC BY 4.0), via the World Bank REZoning explorer's TopoJSON copy.
//
//   npm run eez     (behind an HTTPS proxy: NODE_USE_ENV_PROXY=1 npm run eez)
import { writeFile } from 'node:fs/promises';
import { geoArea, geoNaturalEarth1, geoPath } from 'd3-geo';
import { feature, merge } from 'topojson-client';
import { presimplify, quantile, simplify } from 'topojson-simplify';

const URL_ = 'https://raw.githubusercontent.com/worldbank/WB-rezoning-explorer/master/app/public/zones/eez_v11.topojson';
const OUT = new URL('../src/data/generated/eez.json', import.meta.url);
const EARTH_KM = 6371.0088;
// Share of outline points kept for the map: plenty at country zoom, small enough to load on a phone
const KEEP = Number(process.env.KEEP ?? 0.06);
// Must match WorldMap.tsx (viewBox 1000 x 520, sphere fitted with an 8-unit margin)
const projection = geoNaturalEarth1().rotate([-11, 0]).fitExtent([[8, 8], [992, 512]], { type: 'Sphere' });
const path = geoPath(projection).digits(1);

const res = await fetch(URL_);
if (!res.ok) throw new Error(`${res.status} ${URL_}`);
const topo = await res.json();
const all = topo.objects.eez_v11.geometries;
// A zone counts when one nation holds it. Ukraine's whole zone is filed as an overlapping claim (Crimea)
// with no second claimant named, so single-claimant claims count too.
const own = all.filter((g) => /^200\s?NM$/.test(g.properties.POL_TYPE) || (g.properties.POL_TYPE === 'Overlapping claim' && !g.properties.ISO_SOV2));

// Area from the full-detail shapes; a ring wound the other way measures as the globe minus itself
const km2 = (geoms) => {
  let sr = 0;
  for (const g of geoms) {
    const a = geoArea(feature(topo, g));
    sr += Math.min(a, 4 * Math.PI - a);
  }
  return Math.round(sr * EARTH_KM ** 2);
};

const groups = new Map();
const sovereigns = new Set(own.map((g) => g.properties.ISO_SOV1));
const add = (iso, g) => {
  // Antarctica's zones are claims frozen by the Antarctic Treaty, not a nation's
  if (!iso || iso.length !== 3 || iso === 'ATA') return;
  if (!groups.has(iso)) groups.set(iso, []);
  groups.get(iso).push(g);
};
for (const g of own) {
  const { ISO_SOV1: sov, ISO_TER1: ter } = g.properties;
  add(sov, g);
  if (ter && ter !== sov) add(ter, g);
}

// Thin the outlines for the map only (areas above use the full detail)
const pre = presimplify(structuredClone(topo));
const thin = simplify(pre, quantile(pre, KEEP));
const byMrgid = new Map(thin.objects.eez_v11.geometries.map((g) => [g.properties.MRGID, g]));

const out = {};
for (const [iso, geoms] of groups) {
  const shape = merge(thin, geoms.map((g) => byMrgid.get(g.properties.MRGID)));
  // `sov` marks sovereign states, the ones ranked against each other
  out[iso] = { km2: km2(geoms), ...(sovereigns.has(iso) ? { sov: 1 } : {}), d: path(shape) ?? '' };
}
await writeFile(OUT, JSON.stringify(out) + '\n');
const top = Object.entries(out).sort((a, b) => b[1].km2 - a[1].km2).slice(0, 5).map(([k, v]) => `${k} ${v.km2.toLocaleString('en')}`);
console.log(`eez.json: ${Object.keys(out).length} zones; largest ${top.join(', ')}`);
