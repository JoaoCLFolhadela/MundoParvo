#!/usr/bin/env node
// Builds the country → IANA time zone list used by the ledger's clock badge (local time and UTC offset).
// The browser's own time zone data (Intl) works out each zone's offset and summer time on the day,
// so this file only names the zones; the first one per country is the capital's.
//
// Sources: IANA tz database zone.tab (public domain) for zones and their reference coordinates;
// lukes/ISO-3166-Countries-with-Regional-Codes (CC BY-SA 4.0) to match ISO alpha-2 to the map's numeric ids.
//
//   npm run zones     (behind an HTTPS proxy: NODE_USE_ENV_PROXY=1 npm run zones)
import { readFile, writeFile } from 'node:fs/promises';

const ZONE_TAB = 'https://raw.githubusercontent.com/eggert/tz/main/zone.tab';
const CODES = 'https://raw.githubusercontent.com/lukes/ISO-3166-Countries-with-Regional-Codes/master/all/all.json';
const CITIES = new URL('../src/data/generated/cities.json', import.meta.url);
const OUT = new URL('../src/data/generated/zones.json', import.meta.url);

const get = async (url) => {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`${res.status} ${url}`);
  return res;
};

// "+3843-00908" → [lat, lon]; minutes (and seconds) follow the degrees
const coord = (s) => {
  const m = s.match(/^([+-]\d+)([+-]\d+)$/);
  const part = (t, degDigits) => {
    const sign = t[0] === '-' ? -1 : 1;
    const d = t.slice(1);
    return sign * (Number(d.slice(0, degDigits)) + Number(d.slice(degDigits, degDigits + 2)) / 60 + Number(d.slice(degDigits + 2) || 0) / 3600);
  };
  return [part(m[1], 2), part(m[2], 3)];
};

const zoneTab = await (await get(ZONE_TAB)).text();
const codes = await (await get(CODES)).json();
const cities = JSON.parse(await readFile(CITIES, 'utf8'));

const numericOf = new Map(codes.map((c) => [c['alpha-2'], c['country-code']]));
const iso3Of = new Map(codes.map((c) => [c['alpha-2'], c['alpha-3']]));
const capitals = new Map(cities.filter((c) => c.c).map((c) => [c.a, [c.y, c.x]]));

// Kosovo has no ISO code or zone of its own: it keeps Belgrade's time
const zones = new Map();
for (const line of zoneTab.split('\n')) {
  if (!line || line.startsWith('#')) continue;
  const [cc, xy, tz] = line.split('\t');
  if (!zones.has(cc)) zones.set(cc, []);
  zones.get(cc).push({ tz, at: coord(xy) });
}

const out = {};
for (const [cc, list] of zones) {
  const id = numericOf.get(cc);
  if (!id) continue;
  // The capital's zone first: the one whose reference city lies nearest the capital
  const cap = capitals.get(iso3Of.get(cc));
  if (cap) {
    const dist = ([a, b]) => (a - cap[0]) ** 2 + ((b - cap[1]) * Math.cos((cap[0] * Math.PI) / 180)) ** 2;
    list.sort((p, q) => dist(p.at) - dist(q.at));
  }
  out[id] = list.map((z) => z.tz);
}

out['983'] = out[numericOf.get('RS')].slice(0, 1);

await writeFile(OUT, JSON.stringify(out) + '\n');
console.log(`zones.json: ${Object.keys(out).length} countries`);
