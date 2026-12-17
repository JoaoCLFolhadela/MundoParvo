#!/usr/bin/env node
// Pulls 20+ years of indicators for every country from the World Bank and IMF open APIs
// and writes a compact snapshot to src/data/generated/indicators.json.
// Run with: npm run data   (needs internet access to api.worldbank.org and www.imf.org)
// Behind an HTTPS proxy on Node >= 22.21, run: NODE_USE_ENV_PROXY=1 npm run data
import { writeFile, mkdir } from 'node:fs/promises';

const FROM = 1960;
const TO = new Date().getFullYear() - 1; // last complete year; drops IMF forecasts
const OUT = new URL('../src/data/generated/indicators.json', import.meta.url);

/** World Bank indicators. `rank` says how ranking text reads ("34th highest of 190"). */
const WB = [
  { key: 'gdpUsd', code: 'NY.GDP.MKTP.CD', label: 'GDP', unit: 'usd', group: 'Economy' },
  { key: 'gdpPerCapita', code: 'NY.GDP.PCAP.CD', label: 'GDP per person', unit: 'usd', group: 'Economy' },
  { key: 'gdpGrowth', code: 'NY.GDP.MKTP.KD.ZG', label: 'Real GDP growth', unit: 'pct', group: 'Economy' },
  { key: 'inflation', code: 'FP.CPI.TOTL.ZG', label: 'Inflation', unit: 'pct', group: 'Economy' },
  { key: 'unemployment', code: 'SL.UEM.TOTL.ZS', label: 'Unemployment', unit: 'pct', group: 'Economy' },
  { key: 'exports', code: 'NE.EXP.GNFS.ZS', label: 'Exports', unit: 'pctGdp', group: 'Economy' },
  { key: 'population', code: 'SP.POP.TOTL', label: 'Population', unit: 'count', group: 'Population' },
  { key: 'lifeExpectancy', code: 'SP.DYN.LE00.IN', label: 'Life expectancy', unit: 'years', group: 'Population' },
  { key: 'fertility', code: 'SP.DYN.TFRT.IN', label: 'Births per woman', unit: 'number', group: 'Population' },
  { key: 'area', code: 'AG.SRF.TOTL.K2', label: 'Surface area', unit: 'km2', group: 'Geography' },
  { key: 'forest', code: 'AG.LND.FRST.ZS', label: 'Forest cover', unit: 'pctLand', group: 'Geography' },
];
/** Our World in Data grapher CSVs (indexes the World Bank does not carry). Column = value column. */
const OWID = [
  { key: 'hdi', slug: 'human-development-index', column: 'hdi__sex_total', label: 'Human Development Index', unit: 'index', group: 'Population',
    source: { name: 'UNDP Human Development Report, via Our World in Data', url: 'https://ourworldindata.org/grapher/human-development-index' } },
  { key: 'happiness', slug: 'happiness-cantril-ladder', column: 'cantril_ladder_score', label: 'Happiness (0–10)', unit: 'score', group: 'Population',
    source: { name: 'World Happiness Report, via Our World in Data', url: 'https://ourworldindata.org/grapher/happiness-cantril-ladder' } },
];
const IMF = [{ key: 'debt', code: 'GGXWDG_NGDP', label: 'Public debt', unit: 'pctGdp', group: 'Economy' }];

const round = (v) => (v === null || v === undefined ? null : Number(Number(v).toPrecision(4)));

async function getJson(url) {
  const res = await fetch(url, { headers: { 'user-agent': 'mundoparvo-data-script' } });
  if (!res.ok) throw new Error(`${res.status} ${url}`);
  return res.json();
}

async function main() {
  // Country list, to tell real countries from aggregates (regions, income groups)
  const [, list] = await getJson('https://api.worldbank.org/v2/country?format=json&per_page=400');
  const countries = {};
  const aggregates = {};
  for (const c of list) {
    if (c.region?.value === 'Aggregates') aggregates[c.id] = c.name;
    else countries[c.id] = c.name;
  }
  const KEEP_AGGREGATES = { EUU: 'European Union', WLD: 'World' };

  const indicators = {};
  async function addWorldBank(ind) {
    const url = `https://api.worldbank.org/v2/country/all/indicator/${ind.code}?format=json&date=${FROM}:${TO}&per_page=20000`;
    const [, rows] = await getJson(url);
    const series = {};
    for (const r of rows ?? []) {
      const iso3 = r.countryiso3code;
      if (!iso3 || r.value === null) continue;
      if (!(iso3 in countries) && !(iso3 in KEEP_AGGREGATES)) continue;
      (series[iso3] ??= []).push([Number(r.date), round(r.value)]);
    }
    for (const s of Object.values(series)) s.sort((a, b) => a[0] - b[0]);
    indicators[ind.key] = {
      label: ind.label, unit: ind.unit, group: ind.group,
      source: { name: `World Bank (${ind.code})`, url: `https://data.worldbank.org/indicator/${ind.code}` },
      series,
    };
    console.log(`${ind.key}: ${Object.keys(series).length} countries`);
  }
  for (const ind of WB) await addWorldBank(ind);

  // Fallback for public debt: Eurostat general-government gross debt, % of GDP (EU + EFTA countries)
  async function addEurostatDebt(ind) {
    const url = `https://ec.europa.eu/eurostat/api/dissemination/statistics/1.0/data/gov_10dd_edpt1?format=JSON&unit=PC_GDP&sector=S13&na_item=GD&sinceTimePeriod=${Math.max(FROM, 1995)}`;
    const js = await getJson(url);
    const iso2to3 = Object.fromEntries(list.map((c) => [c.iso2Code, c.id]));
    Object.assign(iso2to3, { EL: 'GRC', UK: 'GBR', EU27_2020: 'EUU' });
    const dims = js.id;
    const idx = (dim) => js.dimension[dim].category.index;
    const series = {};
    for (const [geo, gi] of Object.entries(idx('geo'))) {
      const iso3 = iso2to3[geo];
      if (!iso3 || (!(iso3 in countries) && !(iso3 in KEEP_AGGREGATES))) continue;
      for (const [year, ti] of Object.entries(idx('time'))) {
        // flat index over all dimensions; every other dimension has a single category here
        let flat = 0;
        for (let d = 0; d < dims.length; d++) {
          const pos = dims[d] === 'geo' ? gi : dims[d] === 'time' ? ti : 0;
          flat = flat * js.size[d] + pos;
        }
        const v = js.value[flat];
        if (v === undefined || v === null || Number(year) > TO) continue;
        (series[iso3] ??= []).push([Number(year), round(v)]);
      }
    }
    for (const s of Object.values(series)) s.sort((a, b) => a[0] - b[0]);
    indicators[ind.key] = {
      label: `${ind.label} (Europe)`, unit: ind.unit, group: ind.group,
      source: { name: 'Eurostat (gov_10dd_edpt1)', url: 'https://ec.europa.eu/eurostat/databrowser/view/gov_10dd_edpt1/default/table' },
      series,
    };
    console.log(`${ind.key}: ${Object.keys(series).length} countries (Eurostat)`);
  }

  for (const ind of IMF) {
    let data;
    try {
      data = await getJson(`https://www.imf.org/external/datamapper/api/v1/${ind.code}`);
    } catch (e) {
      console.warn(`IMF unavailable (${e.message}); using Eurostat (European countries only) instead.`);
      await addEurostatDebt(ind);
      continue;
    }
    const byCountry = data.values?.[ind.code] ?? {};
    const series = {};
    for (const [iso3, years] of Object.entries(byCountry)) {
      const code = iso3 === 'EU' ? 'EUU' : iso3;
      if (!(code in countries) && !(code in KEEP_AGGREGATES)) continue;
      const pts = Object.entries(years)
        .map(([y, v]) => [Number(y), round(v)])
        .filter(([y, v]) => y >= FROM && y <= TO && v !== null)
        .sort((a, b) => a[0] - b[0]);
      if (pts.length) series[code] = pts;
    }
    indicators[ind.key] = {
      label: ind.label, unit: ind.unit, group: ind.group,
      source: { name: `IMF World Economic Outlook (${ind.code})`, url: `https://www.imf.org/external/datamapper/${ind.code}` },
      series,
    };
    console.log(`${ind.key}: ${Object.keys(series).length} countries`);
  }

  for (const ind of OWID) {
    const res = await fetch(`https://ourworldindata.org/grapher/${ind.slug}.csv?v=1&csvType=full&useColumnShortNames=true`, {
      headers: { 'user-agent': 'mundoparvo-data-script' },
    });
    if (!res.ok) {
      console.warn(`${ind.key}: Our World in Data unavailable (${res.status}), skipped.`);
      continue;
    }
    const [head, ...rows] = (await res.text()).trim().split('\n');
    // Entity names can hold commas inside quotes, so read code/year/value from the right-hand columns
    const cols = head.split(',');
    const ci = cols.indexOf('code');
    const yi = cols.indexOf('year');
    const vi = cols.indexOf(ind.column);
    const series = {};
    for (const line of rows) {
      const cells = line.match(/("[^"]*"|[^,]*)(,|$)/g).map((c) => c.replace(/,$/, '').replace(/^"|"$/g, ''));
      const code = cells[ci];
      const year = Number(cells[yi]);
      const v = cells[vi];
      if (!(code in countries) || v === '' || year < FROM || year > TO) continue;
      (series[code] ??= []).push([year, round(v)]);
    }
    for (const s of Object.values(series)) s.sort((a, b) => a[0] - b[0]);
    indicators[ind.key] = { label: ind.label, unit: ind.unit, group: ind.group, source: ind.source, series };
    console.log(`${ind.key}: ${Object.keys(series).length} countries (OWID)`);
  }

  await mkdir(new URL('.', OUT), { recursive: true });
  const out = { generatedAt: new Date().toISOString().slice(0, 10), countries, aggregates: KEEP_AGGREGATES, indicators };
  await writeFile(OUT, JSON.stringify(out));
  console.log(`Wrote ${OUT.pathname}`);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
