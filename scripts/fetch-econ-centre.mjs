#!/usr/bin/env node
// The world's economic centre of gravity: where the world's output balances, for a set of dates.
// Each place pulls with the weight of its GDP from its spot on the globe; the average of those pulls lies
// inside the Earth, and is projected straight up to the surface.
//
// Sources: Angus Maddison, "Contours of the World Economy" table A.4 (as tabled on Wikipedia) for years
// 1 to 1913; Maddison Project Database 2023 (CC BY 4.0, via Our World in Data) for 1950 to 2022, grown to the
// latest year by World Bank GDP at purchasing power parity (CC BY 4.0); Our World in Data population to split
// Maddison's regions into countries. Country spots are the population-weighted middle of today's large
// cities (Natural Earth, public domain).
//
// Writes src/data/generated/econcentre.json. Run with: npm run econcentre
//   (behind an HTTPS proxy: NODE_USE_ENV_PROXY=1 npm run econcentre)
import { readFile, writeFile } from 'node:fs/promises';
import { geoContains, geoDistance } from 'd3-geo';
import { feature } from 'topojson-client';

const OUT = new URL('../src/data/generated/econcentre.json', import.meta.url);
const CITIES = new URL('../src/data/generated/cities.json', import.meta.url);
const WORLD = new URL('../node_modules/world-atlas/countries-50m.json', import.meta.url);

const WIKI = 'https://en.wikipedia.org/w/index.php?title=List_of_regions_by_past_GDP_(PPP)&action=raw';
const OWID = (slug) => `https://ourworldindata.org/grapher/${slug}.csv?v=1&csvType=full&useColumnShortNames=false`;
const WB = (year) => `https://api.worldbank.org/v2/country/all/indicator/NY.GDP.MKTP.PP.KD?date=${year}&format=json&per_page=400`;

const EARTH_KM = 6371;
const EARLY = [1, 1000, 1500, 1600, 1700, 1820, 1870, 1913];
const MODERN = [1950, 1973, 2000, 2010];
const LATEST = 2025;

async function get(url) {
  const res = await fetch(url, { headers: { 'User-Agent': 'MundoParvo data script' } });
  if (!res.ok) throw new Error(`${res.status} ${url}`);
  return res.text();
}

/** OWID grapher CSV → year → code (or entity name for aggregates) → value. */
function byYear(csv) {
  const out = new Map();
  for (const line of csv.trim().split('\n').slice(1)) {
    const cells = line.match(/("[^"]*"|[^,]*)(,|$)/g).map((c) => c.replace(/,$/, '').replace(/^"|"$/g, ''));
    const [entity, code, year, value] = cells;
    if (value === '' || value === undefined) continue;
    const y = Number(year);
    if (!out.has(y)) out.set(y, new Map());
    out.get(y).set(code === 'OWID_KOS' ? 'XKX' : code || entity, Number(value));
  }
  return out;
}

// ---------- Where each country pulls from ----------
const toVector = ([lon, lat]) => {
  const l = (lon * Math.PI) / 180;
  const p = (lat * Math.PI) / 180;
  return [Math.cos(p) * Math.cos(l), Math.cos(p) * Math.sin(l), Math.sin(p)];
};
const NE_TO_ISO3 = { SDS: 'SSD', KOS: 'XKX', SAH: 'ESH', PSX: 'PSE' };
const cities = JSON.parse(await readFile(CITIES, 'utf8'));
const sums = new Map();
for (const c of cities) {
  const iso = NE_TO_ISO3[c.a] ?? c.a;
  const s = sums.get(iso) ?? [0, 0, 0, 0];
  const w = Math.max(c.p, 1);
  toVector([c.x, c.y]).forEach((v, i) => (s[i] += v * w));
  s[3] += w;
  sums.set(iso, s);
}
/** ISO3 → a point inside the globe: the middle of the country's people in large cities */
const spot = new Map([...sums].map(([iso, [x, y, z, w]]) => [iso, [x / w, y / w, z / w]]));

// ---------- Maddison's regions, as today's countries ----------
const list = (s) => s.split(' ');
const WEST_EUROPE_NAMED = { Austria: 'AUT', Belgium: 'BEL', Denmark: 'DNK', Finland: 'FIN', France: 'FRA', Germany: 'DEU', Italy: 'ITA', Netherlands: 'NLD', Norway: 'NOR', Sweden: 'SWE', Switzerland: 'CHE', UK: 'GBR', Portugal: 'PRT', Spain: 'ESP' };
/** Row name in Maddison's table → the countries it covers today. Together they cover the world once. */
const BLOCKS = {
  ...Object.fromEntries(Object.entries(WEST_EUROPE_NAMED).map(([k, v]) => [k, [v]])),
  Other: list('GRC IRL ISL LUX MLT CYP AND MCO SMR LIE'),
  'Eastern Europe': list('ALB BGR CZE SVK HUN POL ROU SVN HRV BIH SRB MNE MKD XKX'),
  'Former USSR': list('RUS UKR BLR MDA EST LVA LTU GEO ARM AZE KAZ UZB TKM KGZ TJK'),
  'United States': ['USA'],
  'Other Western offshoots': list('CAN AUS NZL'),
  Mexico: ['MEX'],
  'Other Latin America': list('ARG BOL BRA CHL COL CRI CUB DOM ECU SLV GTM HTI HND JAM NIC PAN PRY PER PRI TTO URY VEN GUY SUR BLZ BHS BRB'),
  Japan: ['JPN'],
  China: ['CHN'],
  'India (Subcontinent)': list('IND PAK BGD'),
  'Other east Asia': list('AFG NPL BTN LKA MMR THA LAO KHM VNM MYS SGP IDN PHL BRN TLS MNG PRK KOR TWN HKG MAC PNG FJI SLB VUT'),
  'West Asia': list('TUR IRN IRQ SYR LBN ISR JOR SAU YEM OMN ARE QAT BHR KWT PSE'),
  Africa: list('DZA AGO BEN BWA BFA BDI CPV CMR CAF TCD COM COG COD CIV DJI EGY GNQ ERI SWZ ETH GAB GMB GHA GIN GNB KEN LSO LBR LBY MDG MWI MLI MRT MUS MAR MOZ NAM NER NGA RWA STP SEN SYC SLE SOM ZAF SSD SDN TZA TGO TUN UGA ZMB ZWE'),
};

/** Largest economies told on the cards, by today's borders */
const TOP = 10;
const NAMES = {
  BGD: 'Bangladesh', BRA: 'Brazil', CHN: 'China', DEU: 'Germany', EGY: 'Egypt', ESP: 'Spain', FRA: 'France',
  GBR: 'United Kingdom', IDN: 'Indonesia', IND: 'India', IRN: 'Iran', ITA: 'Italy', JPN: 'Japan', NGA: 'Nigeria',
  RUS: 'Russia', TUR: 'Turkey', UKR: 'Ukraine', USA: 'United States',
};
const nameOf = (iso) => {
  if (!NAMES[iso]) throw new Error(`${iso} is now among the largest economies: add its name to NAMES`);
  return NAMES[iso];
};

/** Maddison's table: year → row name → GDP */
async function maddisonTable() {
  const text = await get(WIKI);
  const from = text.indexOf('=== 1–2008 (Maddison) ===');
  const table = text.slice(from, text.indexOf('\n|}', from));
  const rows = table.split(/\n\|-+ *\n/).map((row) =>
    row
      .replace(/^\|/, '')
      .split(/\n\||\|\|/)
      .map((c) => c.replace(/<ref[^>]*\/>|<ref[\s\S]*?<\/ref>|\{\{[^}]*\}\}|'''/g, '').replace(/\[\[(?:[^|\]]*\|)?([^\]]*)\]\]/g, '$1').trim()),
  );
  const head = rows.find((r) => r.some((c) => c.includes('! Country')))?.join('\n');
  if (!head) throw new Error('Maddison table: no header');
  const years = [...head.matchAll(/^! *(\d+)/gm)].map((m) => Number(m[1]));
  const out = new Map(years.map((y) => [y, {}]));
  for (const [name, ...cells] of rows) {
    if (!BLOCKS[name] && name !== 'World') continue;
    years.forEach((y, i) => (out.get(y)[name] = Number(cells[i].replace(/[^\d.]/g, ''))));
  }
  return out;
}

/** Split a region's output among its countries by population that year. */
function split(total, members, pop, into) {
  const known = members.filter((iso) => spot.has(iso) && pop.get(iso) > 0);
  const all = known.reduce((t, iso) => t + pop.get(iso), 0);
  if (!all) throw new Error(`No population for ${members.join(' ')}`);
  for (const iso of known) into.set(iso, (into.get(iso) ?? 0) + (total * pop.get(iso)) / all);
}

const [table, pop, mpd] = await Promise.all([maddisonTable(), get(OWID('population')).then(byYear), get(OWID('gdp-maddison-project-database')).then(byYear)]);

function earlyWeights(year) {
  const row = table.get(year);
  const w = new Map();
  for (const [name, members] of Object.entries(BLOCKS)) {
    if (!(row[name] > 0)) throw new Error(`Maddison ${year}: no ${name}`);
    split(row[name], members, pop.get(year) ?? pop.get(year - 1), w); // year 1 uses the population of year 0
  }
  const sum = [...w.values()].reduce((a, b) => a + b, 0);
  if (Math.abs(sum / row.World - 1) > 0.02) throw new Error(`Maddison ${year}: rows add to ${sum}, world is ${row.World}`);
  return w;
}

/** Former states still carried as one figure: the part no successor reports is shared among the silent ones. */
const FORMER = {
  OWID_USS: BLOCKS['Former USSR'],
  OWID_YGS: list('SVN HRV BIH SRB MNE MKD XKX'),
  OWID_CZS: list('CZE SVK'),
};

function mpdWeights(year) {
  const data = mpd.get(year);
  const w = new Map([...data].filter(([k]) => /^[A-Z]{3}$/.test(k) && spot.has(k)));
  for (const [code, members] of Object.entries(FORMER)) {
    const total = data.get(code);
    if (!total) continue;
    const rest = total - members.reduce((t, iso) => t + (w.get(iso) ?? 0), 0);
    const silent = members.filter((iso) => !w.has(iso));
    if (silent.length && rest > 0) split(rest, silent, pop.get(year), w);
  }
  return w;
}

/**
 * The latest year: the Project database ends earlier, so each country's last figure there is grown by its
 * World Bank GDP (purchasing power parity) since. Using World Bank levels directly would move the point by
 * hundreds of km for no reason but the change of source.
 */
async function latestWeights(year) {
  const base = Math.max(...mpd.keys());
  const wb = async (y) => new Map(JSON.parse(await get(WB(y)))[1].filter((r) => r.value > 0).map((r) => [r.countryiso3code, r.value]));
  const [then, now] = await Promise.all([wb(base), wb(year)]);
  const weights = mpdWeights(base);
  const world = now.get('WLD') / then.get('WLD');
  // A country the World Bank does not report grows like the world
  return new Map([...weights].map(([iso, w]) => [iso, w * (now.has(iso) && then.has(iso) ? now.get(iso) / then.get(iso) : world)]));
}

// ---------- The centre ----------
const land = feature(JSON.parse(await readFile(WORLD, 'utf8')), 'countries').features;

function point(year, weights, extra) {
  const sum = [0, 0, 0];
  let total = 0;
  for (const [iso, w] of weights) {
    spot.get(iso).forEach((v, i) => (sum[i] += v * w));
    total += w;
  }
  const [x, y, z] = sum.map((v) => v / total);
  const length = Math.hypot(x, y, z);
  const at = [(Math.atan2(y, x) * 180) / Math.PI, (Math.asin(z / length) * 180) / Math.PI];
  const nearest = cities
    .map((c) => ({ c, km: geoDistance(at, [c.x, c.y]) * EARTH_KM }))
    .sort((a, b) => a.km - b.km)[0];
  const country = land.find((f) => geoContains(f, at));
  return {
    year,
    at: at.map((v) => Number(v.toFixed(2))),
    depthKm: Math.round(((1 - length) * EARTH_KM) / 10) * 10,
    city: nearest.c.n,
    cityKm: Math.round(nearest.km / 10) * 10,
    on: country?.properties.name ?? null,
    top: [...weights].sort((a, b) => b[1] - a[1]).slice(0, TOP).map(([iso, w]) => [nameOf(iso), Number(((w / total) * 100).toFixed(1))]),
    ...extra,
  };
}

const points = [
  ...EARLY.map((y) => point(y, earlyWeights(y), { rough: true })),
  ...MODERN.map((y) => point(y, mpdWeights(y))),
  point(LATEST, await latestWeights(LATEST)),
];

// The sources change over between 1913 and 1950; say how far apart they sit
const km = (a, b) => Math.round(geoDistance(a.at, b.at) * EARTH_KM);
console.log(`Check: Maddison table vs Project database in 1950: ${km(point(1950, earlyWeights(1950)), point(1950, mpdWeights(1950)))} km apart`);
for (const p of points) console.log(p.year, p.at.join(', '), `${p.depthKm} km down`, `${p.cityKm} km from ${p.city}`, p.on ?? 'sea', p.top.map(([iso, v]) => `${iso} ${v}`).join(' '));

await writeFile(OUT, JSON.stringify({ generatedAt: new Date().toISOString().slice(0, 10), points: points.map(({ year, at, rough, top }) => ({ year, at, rough, top })) }) + '\n');
console.log(`Wrote ${points.length} points to ${OUT.pathname}`);
