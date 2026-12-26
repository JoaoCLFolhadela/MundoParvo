#!/usr/bin/env node
// Extra yearly series for the "trends & world ranks" window: the ledger numbers that have a history
// but are not part of indicators.json or energy.json. Writes src/data/generated/trends.json.
// Run after `npm run data` (it reuses that country list): npm run trends
// (behind an HTTPS proxy: NODE_USE_ENV_PROXY=1 npm run trends)
import { readFile, writeFile } from 'node:fs/promises';
import { addNational, addNewer } from './newer.mjs';
import { fillGaps, iso3 } from './second-sources.mjs';

const FROM = 1960;
const TO = new Date().getFullYear() - 1; // last complete year
const OUT = new URL('../src/data/generated/trends.json', import.meta.url);
const snapshot = JSON.parse(await readFile(new URL('../src/data/generated/indicators.json', import.meta.url), 'utf8'));
const { countries } = snapshot;
const known = (iso) => iso in countries || iso === 'EUU' || iso === 'WLD';

const round = (v) => Number(Number(v).toPrecision(4));
const sorted = (series) => {
  for (const s of Object.values(series)) s.sort((a, b) => a[0] - b[0]);
  return series;
};

async function get(url, headers = {}) {
  const res = await fetch(url, { headers: { 'user-agent': 'mundoparvo-data-script', ...headers } });
  if (!res.ok) throw new Error(`${res.status} ${url}`);
  return res;
}
const cells = (line) => line.match(/("([^"]|"")*"|[^,]*)(,|$)/g).map((c) => c.replace(/,$/, '').replace(/^"|"$/g, ''));
async function csvRows(url) {
  const [head, ...rows] = (await (await get(url)).text()).trim().split('\n');
  const cols = cells(head);
  return rows.map((line) => {
    const c = cells(line);
    return Object.fromEntries(cols.map((name, i) => [name, c[i]]));
  });
}

// --- World Bank ---
async function worldBank(code) {
  const [, rows] = await (await get(`https://api.worldbank.org/v2/country/all/indicator/${code}?format=json&date=${FROM}:${TO}&per_page=20000`)).json();
  const series = {};
  for (const r of rows ?? []) {
    if (r.countryiso3code && r.value !== null && known(r.countryiso3code)) (series[r.countryiso3code] ??= []).push([Number(r.date), round(r.value)]);
  }
  return sorted(series);
}

// --- EU average of the member countries ---
const EU27 = 'AUT BEL BGR HRV CYP CZE DNK EST FIN FRA DEU GRC HUN IRL ITA LVA LTU LUX MLT NLD POL PRT ROU SVK SVN ESP SWE'.split(' ');
/**
 * All 27 in every year, so the line never jumps when a country joins the data: a missing year is read off the
 * country's years either side, or held at its nearest one. Years measured for under 90% of the weight are left out.
 */
function euAverage(series, weights) {
  const at = (pts, year) => {
    const next = pts.findIndex(([y]) => y >= year);
    if (next === -1) return pts.at(-1)[1];
    const [y1, v1] = pts[next];
    if (y1 === year || next === 0) return v1;
    const [y0, v0] = pts[next - 1];
    return v0 + ((v1 - v0) * (year - y0)) / (y1 - y0);
  };
  const years = [...new Set(EU27.flatMap((c) => (series[c] ?? []).map(([y]) => y)))].sort((a, b) => a - b);
  return years.flatMap((year) => {
    let sum = 0;
    let all = 0;
    let measured = 0;
    for (const c of EU27) {
      const w = at(weights[c], year);
      all += w;
      if (!series[c]) continue;
      sum += at(series[c], year) * w;
      if (series[c].some(([y]) => y === year)) measured += w;
    }
    const covered = EU27.reduce((n, c) => n + (series[c] ? at(weights[c], year) : 0), 0);
    return measured >= 0.9 * all ? [[year, Math.round((sum / covered) * 1000) / 1000]] : [];
  });
}

// --- Our World in Data grapher CSVs ---
async function owid(slug) {
  const rows = await csvRows(`https://ourworldindata.org/grapher/${slug}.csv?v=1&csvType=full&useColumnShortNames=true`);
  return rows.map((r) => ({ ...r, iso: r.entity === 'European Union (27)' ? 'EUU' : iso3(r.code), year: Number(r.year ?? r.month?.slice(0, 4)) }));
}
function yearly(rows, column) {
  const series = {};
  for (const r of rows) {
    if (!known(r.iso) || !r[column] || r.year < FROM || r.year > TO) continue;
    (series[r.iso] ??= []).push([r.year, round(r[column])]);
  }
  return sorted(series);
}
/** Yearly mean of the twelve monthly means; years with months missing are left out. */
function annualMean(rows, column) {
  const sums = new Map();
  for (const r of rows) {
    if (!known(r.iso) || r[column] === '' || r.year < FROM || r.year > TO) continue;
    const key = `${r.iso}|${r.year}`;
    const s = sums.get(key) ?? [0, 0];
    sums.set(key, [s[0] + Number(r[column]), s[1] + 1]);
  }
  const series = {};
  for (const [key, [total, n]] of sums) {
    const [iso, year] = key.split('|');
    if (n === 12) (series[iso] ??= []).push([Number(year), round(total / n)]);
  }
  return sorted(series);
}

// --- Eurostat (European countries only) ---
const [, wbList] = await (await get('https://api.worldbank.org/v2/country?format=json&per_page=400')).json();
const iso2to3 = Object.fromEntries(wbList.map((c) => [c.iso2Code, c.id]));
Object.assign(iso2to3, { EL: 'GRC', UK: 'GBR', XK: 'XKX', EU27_2020: 'EUU' });
// The World Bank's code for the EU is Eurostat's for the EU as it was in each year: only today's 27 make the EU line
delete iso2to3.EU;

/** One value per country and period; every dimension but geo and time must be pinned by `query`. */
async function eurostat(dataset, query) {
  const js = await (await get(`https://ec.europa.eu/eurostat/api/dissemination/statistics/1.0/data/${dataset}?format=JSON&${query}`)).json();
  const { id, size, dimension } = js;
  const loose = id.filter((d, i) => d !== 'geo' && d !== 'time' && size[i] > 1);
  if (loose.length) throw new Error(`${dataset}: pin ${loose.join(', ')}`);
  const series = {};
  for (const [geo, gi] of Object.entries(dimension.geo.category.index)) {
    const iso = iso2to3[geo];
    if (!iso || !known(iso)) continue;
    for (const [period, ti] of Object.entries(dimension.time.category.index)) {
      const flat = id.reduce((n, d, i) => n * size[i] + (d === 'geo' ? gi : d === 'time' ? ti : 0), 0);
      const v = js.value[flat];
      const year = Number(period.slice(0, 4));
      // Half-year series (minimum wage): the second half overwrites the first
      if (v === undefined || v === null || year > TO + 1) continue;
      const s = (series[iso] ??= []);
      if (s.length && s[s.length - 1][0] === year) s[s.length - 1][1] = v;
      else s.push([year, v]); // exact, so counts read as the ledger shows them
    }
  }
  return series;
}

// --- IMF World Economic Outlook (SDMX) ---
async function imf(code) {
  const js = await (await get(`https://api.imf.org/external/sdmx/3.0/data/dataflow/IMF.RES/WEO/%2B/*.${code}.A?attributes=dsd&measures=all`, { accept: 'application/vnd.sdmx.data+json' })).json();
  const st = js.data.structures[0];
  const geoPos = st.dimensions.series.findIndex((d) => d.id === 'COUNTRY');
  const geos = st.dimensions.series[geoPos].values.map((v) => v.id);
  const years = st.dimensions.observation[0].values.map((v) => Number(v.value));
  const series = {};
  for (const [key, s] of Object.entries(js.data.dataSets[0].series)) {
    const iso = geos[Number(key.split(':')[geoPos])];
    if (!(iso in countries)) continue;
    const pts = Object.entries(s.observations ?? {})
      .map(([i, [v]]) => [years[Number(i)], v === null ? NaN : round(v)])
      .filter(([y, v]) => y >= FROM && y <= TO && !Number.isNaN(v));
    if (pts.length) series[iso] = pts;
  }
  return sorted(series);
}

const wb = (code) => ({ name: `World Bank (${code})`, url: `https://data.worldbank.org/indicator/${code}` });
const grapher = (name, slug) => ({ name: `${name}, via Our World in Data`, url: `https://ourworldindata.org/grapher/${slug}` });
const estat = (code) => ({ name: `Eurostat (${code})`, url: `https://ec.europa.eu/eurostat/databrowser/view/${code}/default/table` });

const indicators = {};
// One source per stat for every country (CLAUDE.md): never swap another source in for some of them.
/** Drops countries whose figures stopped years ago. */
const current = (series) => Object.fromEntries(Object.entries(series).filter(([, pts]) => pts.at(-1)?.[0] >= TO - 2));
/** Adds a country the main source lacks, at the year the others are ranked on. */
function fill(key, iso, value, own) {
  const ind = indicators[key];
  if (ind.series[iso]) return;
  ind.series[iso] = [[Math.max(...Object.values(ind.series).map((pts) => pts.at(-1)[0])), value]];
  (ind.fills ??= {})[iso] = own;
}
function add(key, label, unit, group, source, series, extra = {}) {
  if (!Object.keys(series).length) throw new Error(`${key}: no data`);
  indicators[key] = { label, unit, group, source, series, ...extra };
  console.log(`${key}: ${Object.keys(series).length} countries`);
}

// Budget balance, with Eurostat's EU-27 line (the IMF service has no EU total)
const balance = await imf('GGXCNL_NGDP');
const euBalance = (await eurostat('gov_10dd_edpt1', 'unit=PC_GDP&sector=S13&na_item=B9&geo=EU27_2020')).EUU;
if (euBalance) balance.EUU = euBalance.filter(([y]) => y <= TO);
add('budgetBalance', 'Budget balance', 'pctGdp', 'Economy', { name: 'IMF World Economic Outlook (GGXCNL_NGDP)', url: 'https://www.imf.org/external/datamapper/GGXCNL_NGDP' }, balance);

// Births minus deaths, in people: birth rate less death rate, times the population
const [births, deaths, people] = await Promise.all([worldBank('SP.DYN.CBRT.IN'), worldBank('SP.DYN.CDRT.IN'), worldBank('SP.POP.TOTL')]);
const natural = {};
for (const [iso, s] of Object.entries(births)) {
  const d = new Map(deaths[iso]);
  const p = new Map(people[iso]);
  const pts = s.filter(([y]) => d.has(y) && p.has(y)).map(([y, b]) => [y, Math.round(((b - d.get(y)) * p.get(y)) / 1000)]);
  if (pts.length) natural[iso] = pts;
}
add('naturalChange', 'Births minus deaths', 'count', 'Population',
  { name: 'World Bank (SP.DYN.CBRT.IN, SP.DYN.CDRT.IN)', url: 'https://data.worldbank.org/indicator/SP.DYN.CBRT.IN' }, natural);
const medianAge = yearly(await owid('median-age'), 'median_age__sex_all__age_all__variant_estimates');
// The UN series has no EU-27 total, so the EU line is Eurostat's own
const euMedianAge = (await eurostat('demo_pjanind', 'indic_de=MEDAGEPOP')).EUU;
if (!euMedianAge) throw new Error('medianAge: no EU line');
medianAge.EUU = euMedianAge.map(([y, v]) => [y, Math.round(v * 100) / 100]).filter(([y]) => y <= TO);
add('medianAge', 'Median age', 'years', 'Population', grapher('UN', 'median-age'), medianAge);
// The three age groups the ledger's "Age structure" bar is drawn from (`npm run scaffold`)
const groups = await Promise.all(['SP.POP.0014.TO.ZS', 'SP.POP.1564.TO.ZS', 'SP.POP.65UP.TO.ZS'].map(worldBank));
const age = {};
for (const iso of Object.keys(countries)) {
  const last = groups.map((g) => g[iso]?.at(-1));
  if (last.every(Boolean)) age[iso] = [last[0][0], ...last.map((p) => p[1])];
}
add('over65', 'Aged 65 and over', 'pct', 'Population', wb('SP.POP.65UP.TO.ZS'), await worldBank('SP.POP.65UP.TO.ZS'));
// Europe only, so charted but never ranked as if it were the whole world
// Migration: the UN's worldwide figures are far from the official counts (Portugal born abroad 10.8%
// against 20.2%, in the same year), so these two are Eurostat's, for the countries it has
const past = (series) => current(Object.fromEntries(Object.entries(series).map(([iso, pts]) => [iso, pts.filter(([y]) => y <= TO)])));
add('netMigration', 'Net migration', 'count', 'Population', estat('demo_gind'),
  past(await eurostat('demo_gind', 'indic_de=CNMIGRAT')), { europeOnly: true });
const abroad = await eurostat('migr_pop3ctb', 'c_birth=FOR&age=TOTAL&sex=T&unit=NR');
const residents = await eurostat('demo_gind', 'indic_de=JAN');
const share = {};
for (const [iso, pts] of Object.entries(abroad)) {
  const all = new Map(residents[iso]);
  share[iso] = pts.filter(([y]) => all.get(y)).map(([y, v]) => [y, round((v / all.get(y)) * 100)]);
}
add('bornAbroad', 'Born abroad', 'pct', 'Population', estat('migr_pop3ctb'), past(share), { europeOnly: true });
add('minimumWage', 'Minimum wage, monthly', 'eur', 'Population', estat('earn_mw_cur'),
  current(await eurostat('earn_mw_cur', 'currency=EUR')), { europeOnly: true });
add('poverty', 'At risk of poverty', 'pct', 'Population', { name: 'Eurostat (ilc_li02), by survey year', url: estat('ilc_li02').url },
  current(await eurostat('ilc_li02', 'unit=PC&rskpovth=B_60&statinfo=MED_EI&sex=T&age=TOTAL')), { europeOnly: true });
add('calories', 'Calories per capita a day', 'kcal', 'Population', grapher('FAO', 'daily-per-capita-caloric-supply'),
  yearly(await owid('daily-per-capita-caloric-supply'), 'daily_calories'));

add('temperature', 'Mean temperature', 'celsius', 'Geography', grapher('Copernicus ERA5', 'average-monthly-surface-temperature'),
  annualMean(await owid('average-monthly-surface-temperature'), 'temperature_2m'));
fill('temperature', 'MLT', 19.5, { year: '1991–2020', source: { name: 'Malta Meteorological Office normals, via Wikipedia', url: 'https://en.wikipedia.org/wiki/Climate_of_Malta' } });
add('farmland', 'Agricultural land', 'pctLand', 'Geography', wb('AG.LND.AGRI.ZS'), await worldBank('AG.LND.AGRI.ZS'));
add('protected', 'Protected land', 'pctLand', 'Geography', wb('ER.LND.PTLD.ZS'), await worldBank('ER.LND.PTLD.ZS'));

// --- OWID energy dataset: power imports, plus the EU lines the energy snapshot leaves out ---
const EU_ENERGY = { power: 'electricity_generation', powerPerPerson: 'per_capita_electricity', renewableShare: 'renewables_share_elec' };
const energyRows = (await csvRows('https://raw.githubusercontent.com/owid/energy-data/master/owid-energy-data.csv'))
  .map((r) => ({ ...r, iso: r.country === 'European Union (27)' ? 'EUU' : r.iso_code, year: Number(r.year) }))
  .filter((r) => r.year >= 1985);
const imports = yearly(energyRows, 'net_elec_imports_share_demand');
add('powerImports', 'Net power imports', 'pct', 'Energy', { name: 'Our World in Data energy dataset (Ember, Energy Institute), CC BY 4.0', url: 'https://github.com/owid/energy-data' }, imports);
const eu = {};
for (const [key, column] of Object.entries(EU_ENERGY)) eu[key] = yearly(energyRows.filter((r) => r.iso === 'EUU'), column).EUU;

// Energy use per person comes from OWID's current chart, as in fetch-energy.mjs (the dataset above counts it the old way)
const use = (await csvRows('https://ourworldindata.org/grapher/energy-mix.csv?metric=per_capita&source=total&csvType=full'))
  .map((r) => ({ ...r, iso: r.Entity === 'European Union (27)' ? 'EUU' : r.Code, year: Number(r.Year) }))
  .filter((r) => r.iso === 'EUU' && r.year >= 1985);
eu.energyPerPerson = yearly(use, 'Total energy supply').EUU;
if (!eu.energyPerPerson) throw new Error('energyPerPerson: no EU line');

// Eurostat's own count where it is a year or more ahead of the world series
for (const [key, dataset, query] of [['naturalChange', 'demo_gind', 'indic_de=NATGROW'], ['medianAge', 'demo_pjanind', 'indic_de=MEDAGEPOP']]) {
  let n = 0;
  for (const [iso, s] of Object.entries(await eurostat(dataset, query))) {
    const [year, v] = s.at(-1) ?? [];
    if (year && addNewer(indicators[key], iso, year, round(v), estat(dataset))) n++;
  }
  console.log(`${key}: newer Eurostat figure for ${n} countries`);
}
// Age groups: the world figures for recent years are projections, so a measured Eurostat count replaces them
const shares = await Promise.all(['PC_Y0_14', 'PC_Y65_MAX'].map((g) => eurostat('demo_pjanind', `indic_de=${g}`)));
for (const [iso, s] of Object.entries(shares[1])) {
  const [year] = s.at(-1) ?? [];
  const [young, elderly] = shares.map((g) => g[iso]?.find((p) => p[0] === year)?.[1]);
  const groups = [young, Math.round((100 - young - elderly) * 10) / 10, elderly];
  if (!age[iso] || !year || year < age[iso][0] || young === undefined || elderly === undefined) continue;
  age[iso] = [year, ...groups];
  const over = indicators.over65;
  over.series[iso] = [...(over.series[iso] ?? []).filter((p) => p[0] < year), [year, elderly]];
  (over.fills ??= {})[iso] = { year: String(year), source: estat('demo_pjanind') };
}
const previous = await readFile(OUT, 'utf8').then(JSON.parse).catch(() => ({}));
await fillGaps(indicators, { countries, iso3Of: { ...iso2to3, TW: 'TWN' }, lastYear: TO, previous: previous.indicators });
addNational(indicators, JSON.parse(await readFile(new URL('newer.json', import.meta.url), 'utf8')));

// --- EU lines the sources above lack ---
// Our World in Data publishes its own EU-27 total for these
for (const [key, slug, column] of [
  ['forest', 'forest-area-as-share-of-land-area', 'forest_share'],
  ['hdi', 'human-development-index', 'hdi__sex_total'],
  ['co2', 'co-emissions-per-capita', 'emissions_total_per_capita'],
]) {
  eu[key] = yearly(await owid(slug), column).EUU;
  if (!eu[key]) throw new Error(`${key}: no EU line`);
}
// The rest are worked out from the 27 countries, weighted by people or by land (README, "EU lines")
for (const [key, series, weight] of [
  ['murder', snapshot.indicators.murder.series, 'population'],
  ['happiness', snapshot.indicators.happiness.series, 'population'],
  ['cleanGovernment', snapshot.indicators.cleanGovernment.series, 'population'],
  ['rain', snapshot.indicators.rain.series, 'area'],
  ['temperature', indicators.temperature.series, 'area'],
]) {
  eu[key] = euAverage(series, snapshot.indicators[weight].series);
  if (!eu[key].length) throw new Error(`${key}: no EU line`);
}
// The EU figure for temperature is part of its own series, like the other lines fetched above
indicators.temperature.series.EUU = eu.temperature;
delete eu.temperature;

await writeFile(OUT, JSON.stringify({ generatedAt: new Date().toISOString().slice(0, 10), indicators, eu, age }));
console.log(`Wrote ${OUT.pathname}`);
