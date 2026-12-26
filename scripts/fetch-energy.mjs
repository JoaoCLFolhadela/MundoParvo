#!/usr/bin/env node
// Energy for every country, for the God mode Energy layers and the ledger's Energy rows.
// Writes src/data/generated/energy.json:
//  - yearly series (power produced, per capita, renewable share, energy use per capita) from
//    Our World in Data's energy dataset (CC BY 4.0; electricity from Ember and the Energy Institute),
//  - each country's latest electricity mix, by source,
//  - nuclear power sites (operating and under construction) from GeoNuclearData (ODbL; from IAEA PRIS).
// Run with: npm run energy   (behind an HTTPS proxy: NODE_USE_ENV_PROXY=1 npm run energy)
import { writeFile, mkdir, readFile } from 'node:fs/promises';
import { addNational } from './newer.mjs';
import { iso3 } from './second-sources.mjs';

const OUT = new URL('../src/data/generated/energy.json', import.meta.url);
const FROM = 1985;
const OWID_CSV = 'https://raw.githubusercontent.com/owid/energy-data/master/owid-energy-data.csv';
// Energy use per person comes from OWID's current chart: the CSV above was archived in April 2026 and
// counts it the old way. It measures total energy supply.
const USE_CSV = 'https://ourworldindata.org/grapher/energy-mix.csv?metric=per_capita&source=total&csvType=full';
const GND = 'https://raw.githubusercontent.com/cristianst85/GeoNuclearData/master/data/json/denormalized/nuclear_power_plants.json';
const COUNTRY_CODES = 'https://raw.githubusercontent.com/datasets/country-codes/main/data/country-codes.csv';

const OWID_SOURCE = {
  name: 'Our World in Data energy dataset (Ember, Energy Institute), CC BY 4.0',
  url: 'https://github.com/owid/energy-data',
};
const SERIES = [
  { key: 'power', column: 'electricity_generation', label: 'Power produced', unit: 'twh' },
  { key: 'powerPerPerson', column: 'per_capita_electricity', label: 'Power per capita', unit: 'kwh' },
  { key: 'renewableShare', column: 'renewables_share_elec', label: 'Renewable electricity', unit: 'pct' },
];
/** Electricity mix, as shares of generation. "other" = other renewables minus bioenergy (mostly geothermal). */
const MIX = {
  coal: 'coal_share_elec', gas: 'gas_share_elec', oil: 'oil_share_elec', nuclear: 'nuclear_share_elec',
  hydro: 'hydro_share_elec', wind: 'wind_share_elec', solar: 'solar_share_elec', bio: 'biofuel_share_elec',
  other: 'other_renewables_share_elec_exc_biofuel',
};

const round = (v, p = 4) => Number(Number(v).toPrecision(p));

async function get(url) {
  const res = await fetch(url, { headers: { 'user-agent': 'mundoparvo-data-script' } });
  if (!res.ok) throw new Error(`${res.status} ${url}`);
  return res;
}

/** Splits one CSV line, keeping commas inside quotes. */
const cells = (line) => line.match(/("([^"]|"")*"|[^,]*)(,|$)/g).map((c) => c.replace(/,$/, '').replace(/^"|"$/g, ''));

async function main() {
  // --- Our World in Data: series and mix ---
  const [head, ...rows] = (await (await get(OWID_CSV)).text()).trim().split('\n');
  const cols = cells(head);
  const col = (name) => {
    const i = cols.indexOf(name);
    if (i < 0) throw new Error(`OWID column ${name} missing`);
    return i;
  };
  const [ci, yi, ni] = [col('iso_code'), col('year'), col('country')];
  const indicators = Object.fromEntries(SERIES.map((s) => [s.key, {
    label: s.label, unit: s.unit, group: 'Energy', source: OWID_SOURCE, series: {},
  }]));
  const mix = {};
  const mixByYear = {};
  for (const line of rows) {
    const c = cells(line);
    // The dataset leaves Kosovo without a code
    const iso = c[ni] === 'Kosovo' ? 'XKX' : c[ci];
    const year = Number(c[yi]);
    // Real countries only (aggregates have no code or an OWID_ one), and EU/World are not needed here
    if (!/^[A-Z]{3}$/.test(iso ?? '') || year < FROM) continue;
    for (const s of SERIES) {
      const v = c[col(s.column)];
      if (v !== '' && v !== undefined) (indicators[s.key].series[iso] ??= []).push([year, round(v)]);
    }
    // A source left blank counts as none, as long as the listed ones add up to (nearly) the whole
    const shares = Object.fromEntries(Object.entries(MIX).map(([k, name]) => [k, Number(c[col(name)] || 0)]));
    {
      const total = Object.values(shares).reduce((a, v) => a + v, 0);
      if (total > 95) (mixByYear[iso] ??= {})[year] = Object.fromEntries(Object.entries(shares).map(([k, v]) => [k, Math.max(0, round(v, 3))]));
    }
  }
  const use = (indicators.energyPerPerson = {
    label: 'Energy use per capita', unit: 'kwh', group: 'Energy', series: {},
    source: { name: 'Our World in Data: primary energy use per person (Energy Institute, EIA), CC BY 4.0', url: 'https://ourworldindata.org/grapher/energy-mix?metric=per_capita&source=total' },
  });
  const [, ...useRows] = (await (await get(USE_CSV)).text()).trim().split('\n');
  for (const line of useRows) {
    const [, code, year, v] = cells(line);
    const iso = iso3(code);
    if (/^[A-Z]{3}$/.test(iso ?? '') && Number(year) >= FROM && v !== '') (use.series[iso] ??= []).push([Number(year), round(v)]);
  }
  // Each country keeps its newest year, however few have reported it
  for (const ind of Object.values(indicators)) for (const s of Object.values(ind.series)) s.sort((a, b) => a[0] - b[0]);
  // The mix of the same year as "Power produced"
  for (const [iso, m] of Object.entries(mixByYear)) {
    const made = indicators.power.series[iso]?.at(-1)?.[0] ?? Infinity;
    const y = Math.max(...Object.keys(m).map(Number).filter((y) => y <= made));
    if (Number.isFinite(y)) mix[iso] = { year: y, ...m[y] };
  }
  console.log(`power: ${Object.keys(indicators.power.series).length} countries; mix: ${Object.keys(mix).length}`);

  // --- Nuclear sites ---
  const csv = await (await get(COUNTRY_CODES)).text();
  const [ch, ...cl] = csv.trim().split('\n');
  const ccols = cells(ch);
  const [a2, a3] = ['ISO3166-1-Alpha-2', 'ISO3166-1-Alpha-3'].map((c) => ccols.indexOf(c));
  const iso2to3 = {};
  for (const line of cl) {
    const c = cells(line);
    if (c[a2] && c[a3]) iso2to3[c[a2]] = c[a3];
  }
  Object.assign(iso2to3, { XK: 'XKX', TW: 'TWN' });

  const reactors = await (await get(GND)).json();
  const sites = new Map();
  let asOf = '';
  for (const r of reactors) {
    const status = r.Status === 'Operational' ? 'op' : r.Status === 'Under Construction' ? 'uc' : null;
    if (!status || r.Latitude == null || r.Longitude == null) continue;
    // "Flamanville-3" → site "Flamanville"; "Qinshan-2-1 (Qinshan 2)" → "Qinshan"; "Kursk 2" → "Kursk"
    let site = r.Name.replace(/\s*\(.*\)\s*$/, '').trim();
    while (/[-\s]+[A-Z]?\d+[A-Z]?$/.test(site)) site = site.replace(/[-\s]+[A-Z]?\d+[A-Z]?$/, '').trim();
    const iso = iso2to3[r.CountryCode] ?? r.CountryCode;
    const key = `${iso}|${site}`;
    const s = sites.get(key) ?? { n: site, c: iso, x: 0, y: 0, op: 0, uc: 0, mw: 0, ucmw: 0, k: 0 };
    s.x += r.Longitude;
    s.y += r.Latitude;
    s.k += 1;
    s[status] += 1;
    if (status === 'op') s.mw += r.Capacity ?? 0;
    else s.ucmw += r.Capacity ?? 0;
    sites.set(key, s);
    if (r.LastUpdatedAt && r.LastUpdatedAt > asOf) asOf = r.LastUpdatedAt;
  }
  // The database lags behind: reactors.json sets the sites that have changed since (ISO3 → site → counts, as of Dec 2026)
  const newer = JSON.parse(await readFile(new URL('reactors.json', import.meta.url), 'utf8'));
  for (const [iso, list] of Object.entries(newer.sites)) {
    for (const [name, now] of Object.entries(list)) {
      const key = `${iso}|${name}`;
      const s = sites.get(key) ?? { n: name, c: iso, x: now.x, y: now.y, op: 0, uc: 0, mw: 0, ucmw: 0, k: 1 };
      // Capacity follows the count, at the site's average per reactor where one is known
      for (const [count, mw] of [['op', 'mw'], ['uc', 'ucmw']]) s[mw] = s[count] && now[count] <= s[count] ? Math.round((s[mw] / s[count]) * now[count]) : 0;
      Object.assign(s, { op: now.op, uc: now.uc });
      if (s.op + s.uc) sites.set(key, s);
      else sites.delete(key);
    }
  }
  const siteList = [...sites.values()].map(({ k, ...s }) => ({ ...s, x: round(s.x / k, 6), y: round(s.y / k, 6) }));
  const count = (f) => siteList.reduce((a, s) => a + s[f], 0);
  console.log(`nuclear: ${siteList.length} sites, ${count('op')} reactors operating, ${count('uc')} under construction (data to ${asOf.slice(0, 10)})`);

  addNational(indicators, JSON.parse(await readFile(new URL('newer.json', import.meta.url), 'utf8')));

  await mkdir(new URL('.', OUT), { recursive: true });
  await writeFile(OUT, JSON.stringify({
    generatedAt: new Date().toISOString().slice(0, 10),
    indicators,
    mix: { source: OWID_SOURCE, countries: mix },
    nuclear: {
      asOf: newer.asOf,
      source: { name: 'GeoNuclearData (from IAEA PRIS), ODbL', url: 'https://github.com/cristianst85/GeoNuclearData' },
      sites: siteList,
    },
  }));
  console.log(`Wrote ${OUT.pathname}`);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
