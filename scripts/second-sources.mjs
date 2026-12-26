// Fills the countries a stat's main source lacks from a second one, for every stat where one measures the
// same thing (README, "Filling gaps"). The newest measured figure wins; equal years go in the order below:
// Our World in Data, IMF, the figures looked up by hand or by an agent in found.json, then the CIA World
// Factbook (final edition, public domain). A country the main source covers is never touched.
import { execFileSync } from 'node:child_process';
import { mkdtemp, readdir, readFile, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { believable } from './plausible.mjs';

/** Older than this says little about the country today */
const OLDEST = 2015;
const UA = { 'user-agent': 'mundoparvo-data-script' };

/** Our World in Data has its own code for Kosovo */
export const iso3 = (code) => (code === 'OWID_KOS' ? 'XKX' : code);

async function get(url) {
  const res = await fetch(url, { headers: UA });
  if (!res.ok) throw new Error(`${res.status} ${url}`);
  return res;
}

// --- Our World in Data grapher charts ---
const OWID = {
  military: ['military-spending-as-a-share-of-gdp-sipri', 'share_gdp', 'SIPRI'],
  education: ['total-government-expenditure-on-education-gdp', 'combined_expenditure_share_gdp', 'UNESCO and others'],
  health: ['total-healthcare-expenditure-gdp', 'current_health_expenditure__che__as_percentage_of_gross_domestic_product__gdp__pct', 'WHO'],
  murder: ['homicide-rate-unodc', 'value__category_total__sex_total__age_total__unit_of_measurement_rate_per_100_000_population', 'UNODC'],
};
async function fromOwid(key) {
  const [slug, column, from] = OWID[key];
  const text = await (await get(`https://ourworldindata.org/grapher/${slug}.csv?v=1&csvType=full&useColumnShortNames=true`)).text();
  const cells = (line) => line.match(/("([^"]|"")*"|[^,]*)(,|$)/g).map((c) => c.replace(/,$/, '').replace(/^"|"$/g, ''));
  const [head, ...rows] = text.trim().split('\n');
  const cols = cells(head);
  const [ci, yi, vi] = ['code', 'year', column].map((c) => cols.indexOf(c));
  if (vi < 0) throw new Error(`${slug}: column ${column} missing`);
  const source = { name: `${from}, via Our World in Data`, url: `https://ourworldindata.org/grapher/${slug}` };
  return rows.map(cells).filter((c) => c[vi] !== '').map((c) => ({ key, iso: iso3(c[ci]), year: Number(c[yi]), value: Number(c[vi]), source }));
}

// --- IMF World Economic Outlook ---
const IMF = { gdpGrowth: 'NGDP_RPCH', inflation: 'PCPIPCH', unemployment: 'LUR', gdp: 'NGDPD', gdpPerCapita: 'NGDPDPC' };
async function fromImf(key) {
  const code = IMF[key];
  const url = `https://api.imf.org/external/sdmx/3.0/data/dataflow/IMF.RES/WEO/%2B/*.${code}.A?attributes=dsd&measures=all`;
  const js = await (await fetch(url, { headers: { ...UA, accept: 'application/vnd.sdmx.data+json' } }).then((r) => {
    if (!r.ok) throw new Error(`${r.status} api.imf.org`);
    return r;
  })).json();
  const st = js.data.structures[0];
  const geoPos = st.dimensions.series.findIndex((d) => d.id === 'COUNTRY');
  const geos = st.dimensions.series[geoPos].values.map((v) => v.id);
  const years = st.dimensions.observation[0].values.map((v) => Number(v.value));
  const source = { name: `IMF World Economic Outlook (${code})`, url: `https://www.imf.org/external/datamapper/${code}` };
  const usd = key === 'gdp' || key === 'gdpPerCapita';
  return Object.entries(js.data.dataSets[0].series).flatMap(([at, s]) =>
    Object.entries(s.observations ?? {})
      .filter(([, [v]]) => v !== null)
      .map(([i, [v]]) => ({ key, iso: geos[Number(at.split(':')[geoPos])], year: years[Number(i)], value: Number(v), source, usd })));
}

// --- CIA World Factbook ---
const FACTBOOK = { name: 'CIA World Factbook (2026), via factbook.json', url: 'https://github.com/factbook/factbook.json' };
/** "2.5% of GDP (2022 est.)", "$16.447 billion (2023 est.)", "-4.6 (2021)" → [number, year] */
function read(entry, fallbackYear) {
  const text = entry?.text;
  const m = text?.match(/^\$?(-?[\d,]*\.?\d+)\s*(trillion|billion|million)?/);
  if (!m) return null;
  const year = Number(text.match(/\((?:FY)?(\d{4})(?:\/\d{2})?(?: est\.)?\)/)?.[1] ?? fallbackYear);
  const unit = { trillion: 1e12, billion: 1e9, million: 1e6 }[m[2]] ?? 1;
  return year ? [Number(m[1].replace(/,/g, '')) * unit, year] : null;
}
/** A field is either one entry or one per year, newest first */
const newest = (field) => (field?.text ? field : Object.entries(field ?? {}).find(([k]) => k !== 'note')?.[1]);

function factsOf(page, lastYear) {
  const at = (section, name) => page[section]?.[name];
  const facts = {};
  const put = (key, pair, extra) => pair && (facts[key] = { value: pair[0], year: pair[1], ...extra });
  const simple = (key, section, name, sub) => put(key, read(newest(sub ? at(section, name)?.[sub] : at(section, name))));
  simple('gdpGrowth', 'Economy', 'Real GDP growth rate');
  simple('inflation', 'Economy', 'Inflation rate (consumer prices)');
  simple('unemployment', 'Economy', 'Unemployment rate');
  put('exports', read(at('Economy', 'GDP - composition, by end use')?.['exports of goods and services']));
  put('gdp', read(newest(at('Economy', 'GDP (official exchange rate)'))), { usd: true });
  simple('military', 'Military and Security', 'Military expenditures');
  simple('health', 'People and Society', 'Health expenditure', 'Health expenditure (as % of GDP)');
  simple('education', 'People and Society', 'Education expenditure', 'Education expenditure (% GDP)');
  simple('population', 'People and Society', 'Population', 'total');
  simple('lifeExpectancy', 'People and Society', 'Life expectancy at birth', 'total population');
  put('fertility', read(at('People and Society', 'Total fertility rate')));
  simple('medianAge', 'People and Society', 'Median age', 'total');
  put('over65', read(at('People and Society', 'Age structure')?.['65 years and over']));
  put('area', read(at('Geography', 'Area')?.['total '] ?? at('Geography', 'Area')?.total, lastYear));
  put('forest', read(at('Geography', 'Land use')?.forest));
  put('farmland', read(at('Geography', 'Land use')?.['agricultural land']));
  const [born, died] = ['Birth rate', 'Death rate'].map((n) => read(at('People and Society', n)));
  if (born && died && facts.population) put('naturalChange', [Math.round(((born[0] - died[0]) * facts.population.value) / 1000), born[1]]);
  // The Factbook's GDP per capita is at purchasing power, so ours is worked out from the two totals
  if (facts.gdp && facts.population) put('gdpPerCapita', [facts.gdp.value / facts.population.value, facts.gdp.year], { usd: true });
  return facts;
}

async function fromFactbook(iso3Of, lastYear) {
  const dir = await mkdtemp(join(tmpdir(), 'factbook-'));
  try {
    const tar = Buffer.from(await (await get('https://codeload.github.com/factbook/factbook.json/tar.gz/refs/heads/master')).arrayBuffer());
    execFileSync('tar', ['xz', '-C', dir, '--strip-components=1'], { input: tar });
    const pages = new Map();
    for (const file of await readdir(dir, { recursive: true })) {
      if (!file.endsWith('.json') || !file.includes('/') || file.startsWith('meta')) continue;
      const page = JSON.parse(await readFile(join(dir, file), 'utf8'));
      const tld = page.Communications?.['Internet country code']?.text?.match(/\.([a-z]{2})\b/)?.[1]?.toUpperCase();
      const iso = iso3Of[tld === 'UK' ? 'GB' : tld];
      if (!iso) continue;
      const facts = factsOf(page, lastYear);
      // Specks and bases can carry their mother country's code: the most peopled page is the country's
      if ((facts.population?.value ?? 0) >= (pages.get(iso)?.population?.value ?? 0)) pages.set(iso, facts);
    }
    if (pages.size < 150) throw new Error(`Factbook: only ${pages.size} countries`);
    return [...pages].flatMap(([iso, facts]) => Object.entries(facts).map(([key, f]) => ({
      key, iso, ...f, source: FACTBOOK,
      // Nobody spends 0% on schools or health: that is a missing figure
      value: f.value === 0 && (key === 'education' || key === 'health') ? NaN : f.value,
    })));
  } finally {
    await rm(dir, { recursive: true, force: true });
  }
}

/** found.json: key → ISO3 → { year, value, name, url }. Money is in euros. */
async function fromFound() {
  const table = JSON.parse(await readFile(new URL('found.json', import.meta.url), 'utf8'));
  return Object.entries(table).flatMap(([key, countries]) =>
    Object.entries(countries).map(([iso, f]) => ({ key, iso, year: f.year, value: f.value, looked: true, source: { name: f.name, url: f.url } })));
}

/**
 * Adds to `indicators` the countries it lacks. `previous` is the last snapshot's indicators: if a second
 * source cannot be reached, what it had filled stays. `eurPerUsd` (year → rate) turns money into euros.
 */
export async function fillGaps(indicators, { countries, iso3Of, lastYear, eurPerUsd = {}, previous = {} }) {
  const keys = Object.keys(indicators).filter((k) => !indicators[k].europeOnly);
  const found = [];
  let down = false;
  const attempt = async (name, run) => {
    try {
      found.push(...(await run()));
    } catch (e) {
      down = true;
      console.warn(`Second source ${name} unavailable (${e.message}); keeping what it filled before.`);
    }
  };
  for (const key of keys.filter((k) => OWID[k])) await attempt(`Our World in Data ${key}`, () => fromOwid(key));
  for (const key of keys.filter((k) => IMF[k])) await attempt(`IMF ${key}`, () => fromImf(key));
  // Before the Factbook: what is in found.json comes from a publisher or an official body
  found.push(...(await fromFound()));
  await attempt('Factbook', () => fromFactbook(iso3Of, lastYear));

  const best = new Map();
  for (const f of found) {
    if (!keys.includes(f.key) || !(f.iso in countries) || indicators[f.key].series[f.iso]) continue;
    // A figure someone looked up may be this year's own: the sources' current year is only a forecast
    const latest = f.looked ? lastYear + 1 : lastYear;
    if (!(f.year >= OLDEST && f.year <= latest) || !Number.isFinite(f.value) || !believable(f.key, f.value)) continue;
    const value = f.usd ? f.value * eurPerUsd[f.year] : f.value;
    if (!Number.isFinite(value)) continue;
    const at = `${f.key}|${f.iso}`;
    if (!best.has(at) || f.year > best.get(at).year) best.set(at, { ...f, value: Number(value.toPrecision(4)) });
  }
  const counts = {};
  for (const f of best.values()) {
    const ind = indicators[f.key];
    ind.series[f.iso] = [[f.year, f.value]];
    (ind.fills ??= {})[f.iso] = { year: String(f.year), source: f.source };
    counts[f.key] = (counts[f.key] ?? 0) + 1;
  }
  if (down) {
    for (const key of keys) {
      for (const [iso, own] of Object.entries(previous[key]?.fills ?? {})) {
        if (indicators[key].series[iso] || !previous[key].series[iso]) continue;
        indicators[key].series[iso] = previous[key].series[iso];
        (indicators[key].fills ??= {})[iso] = own;
      }
    }
  }
  console.log(`gaps filled from second sources: ${Object.entries(counts).map(([k, n]) => `${k} ${n}`).join(', ') || 'none'}`);
}
