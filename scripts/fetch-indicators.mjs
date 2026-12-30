#!/usr/bin/env node
// Pulls 20+ years of indicators for every country from the World Bank and IMF open APIs
// and writes a compact snapshot to src/data/generated/indicators.json.
// Run with: npm run data   (needs internet access to api.worldbank.org and www.imf.org)
// Behind an HTTPS proxy on Node >= 22.21, run: NODE_USE_ENV_PROXY=1 npm run data
// To add or refresh only some World Bank / IMF indicators in the existing snapshot: npm run data -- --only=rain,forest,debt
import { writeFile, mkdir, readFile } from 'node:fs/promises';
import { addNational, addNewer, correct } from './newer.mjs';
import { fillGaps, iso3 } from './second-sources.mjs';

const FROM = 1960;
const TO = new Date().getFullYear() - 1; // last complete year; drops IMF forecasts
const OUT = new URL('../src/data/generated/indicators.json', import.meta.url);

/** World Bank indicators. `rank` says how ranking text reads ("34th highest of 190"). */
const WB = [
  // Money is shown in euros: these come in US$ and are converted year by year below (see toEuros)
  { key: 'gdp', code: 'NY.GDP.MKTP.CD', label: 'GDP', unit: 'eur', group: 'Economy', usd: true },
  { key: 'gdpPerCapita', code: 'NY.GDP.PCAP.CD', label: 'GDP per capita', unit: 'eur', group: 'Economy', usd: true },
  { key: 'gdpGrowth', code: 'NY.GDP.MKTP.KD.ZG', label: 'GDP growth', unit: 'pct', group: 'Economy' },
  { key: 'inflation', code: 'FP.CPI.TOTL.ZG', label: 'Inflation', unit: 'pct', group: 'Economy' },
  { key: 'unemployment', code: 'SL.UEM.TOTL.ZS', label: 'Unemployment', unit: 'pct', group: 'Economy' },
  { key: 'exports', code: 'NE.EXP.GNFS.ZS', label: 'Exports', unit: 'pctGdp', group: 'Economy' },
  { key: 'population', code: 'SP.POP.TOTL', label: 'Population', unit: 'count', group: 'Population' },
  { key: 'lifeExpectancy', code: 'SP.DYN.LE00.IN', label: 'Life expectancy', unit: 'years', group: 'Population' },
  { key: 'fertility', code: 'SP.DYN.TFRT.IN', label: 'Births per woman', unit: 'number', group: 'Population' },
  { key: 'area', code: 'AG.SRF.TOTL.K2', label: 'Surface area', unit: 'km2', group: 'Geography' },
  // A long-term average the World Bank repeats every year, not a yearly measurement
  { key: 'rain', code: 'AG.LND.PRCP.MM', label: 'Rainfall', unit: 'mm', group: 'Geography', latestOnly: true },
  { key: 'murder', code: 'VC.IHR.PSRC.P5', label: 'Murder rate', unit: 'per100k', group: 'Population' },
  { key: 'military', code: 'MS.MIL.XPND.GD.ZS', label: 'Military spending', unit: 'pctGdp', group: 'Economy' },
  { key: 'education', code: 'SE.XPD.TOTL.GD.ZS', label: 'Education spending', unit: 'pctGdp', group: 'Economy' },
  { key: 'health', code: 'SH.XPD.CHEX.GD.ZS', label: 'Health spending', unit: 'pctGdp', group: 'Economy' },
];
/** Our World in Data grapher CSVs (indexes the World Bank does not carry). Column = value column. */
const OWID = [
  { key: 'forest', slug: 'forest-area-as-share-of-land-area', column: 'forest_share', label: 'Forest cover', unit: 'pctLand', group: 'Geography',
    source: { name: 'FAO, via Our World in Data', url: 'https://ourworldindata.org/grapher/forest-area-as-share-of-land-area' } },
  { key: 'hdi', slug: 'human-development-index', column: 'hdi__sex_total', label: 'Human Development Index', unit: 'index', group: 'Population',
    source: { name: 'UNDP Human Development Report, via Our World in Data', url: 'https://ourworldindata.org/grapher/human-development-index' } },
  { key: 'happiness', slug: 'happiness-cantril-ladder', column: 'cantril_ladder_score', label: 'Happiness', unit: 'score', group: 'Population',
    source: { name: 'World Happiness Report, via Our World in Data', url: 'https://ourworldindata.org/grapher/happiness-cantril-ladder' } },
  { key: 'co2', slug: 'co-emissions-per-capita', column: 'emissions_total_per_capita', label: 'CO2 per capita', unit: 'co2', group: 'Energy',
    source: { name: 'Global Carbon Project (fossil fuels and industry), via Our World in Data', url: 'https://ourworldindata.org/grapher/co-emissions-per-capita' } },
  { key: 'cleanGovernment', slug: 'corruption-perceptions-index', column: 'cpi_score', label: 'Corruption', unit: 'score100', group: 'Population',
    source: { name: 'Transparency International Corruption Perceptions Index, via Our World in Data', url: 'https://ourworldindata.org/grapher/corruption-perceptions-index' } },
  { key: 'medianAge', slug: 'median-age', column: 'median_age__sex_all__age_all__variant_estimates', label: 'Median age', unit: 'years', group: 'Population',
    source: { name: 'UN, via Our World in Data', url: 'https://ourworldindata.org/grapher/median-age' } },
  { key: 'obesity', slug: 'share-of-adults-defined-as-obese', column: 'obesity_among_adults__bmi__gt__30_kg_m2__crude_estimate__pct__sex_both_sexes__age_group_18plus__years_of_age', label: 'Obesity', unit: 'pct', group: 'Population',
    source: { name: 'World Health Organization, via Our World in Data', url: 'https://ourworldindata.org/grapher/share-of-adults-defined-as-obese' } },
  { key: 'tobacco', slug: 'share-of-adults-who-smoke', column: 'tobacco_use_pct_age_std__sex_both_sexes', label: 'Tobacco use', unit: 'pct', group: 'Population',
    source: { name: 'World Health Organization, via Our World in Data', url: 'https://ourworldindata.org/grapher/share-of-adults-who-smoke' } },
  // Heights are by year of birth, and the study ends with those born in 1996
  { key: 'height', slug: 'average-height-of-men', column: 'mean_male_height__cm', label: 'Men’s height', unit: 'cm', group: 'Population', latestOnly: true,
    source: { name: 'NCD Risk Factor Collaboration, via Our World in Data, CC BY 4.0', url: 'https://ourworldindata.org/grapher/average-height-of-men' } },
  { key: 'hours', slug: 'annual-working-hours-per-worker', column: 'working_hours_omm', label: 'Hours worked a year', unit: 'hours', group: 'Economy',
    source: { name: 'Penn World Table, via Our World in Data, CC BY 4.0', url: 'https://ourworldindata.org/grapher/annual-working-hours-per-worker' } },
  // 2020 and 2021 are left out: a closed border says nothing about where people travel
  { key: 'tourists', slug: 'international-tourist-trips', column: 'in_tour_arrivals_trips_total_overnight_vis_tourists', label: 'Tourists a year', unit: 'count', group: 'Economy', since: 2015, skip: [2020, 2021],
    source: { name: 'UN Tourism, via Our World in Data', url: 'https://ourworldindata.org/grapher/international-tourist-trips' } },
  { key: 'democracy', slug: 'electoral-democracy-index', column: 'electdem_vdem__estimate_best', label: 'Democracy', unit: 'index', group: 'Population',
    source: { name: 'V-Dem, via Our World in Data, CC BY-SA 4.0', url: 'https://ourworldindata.org/grapher/electoral-democracy-index' } },
  { key: 'womenParliament', slug: 'share-of-women-in-parliament', column: 'wom_parl_vdem__estimate_best', label: 'Women in parliament', unit: 'pct', group: 'Population',
    source: { name: 'V-Dem, via Our World in Data, CC BY-SA 4.0', url: 'https://ourworldindata.org/grapher/share-of-women-in-parliament' } },
  { key: 'meat', slug: 'meat-supply-per-person', column: 'meat__total__00002943__food_available_for_consumption__0645pc__kilograms_per_year_per_capita', label: 'Meat eaten', unit: 'kgPerPerson', group: 'Population',
    source: { name: 'FAO, via Our World in Data', url: 'https://ourworldindata.org/grapher/meat-supply-per-person' } },
];
const IMF = [{ key: 'debt', code: 'GGXWDG_NGDP', label: 'Public debt', unit: 'pctGdp', group: 'Economy' }];

/** Official exchange rate, local currency units per US$, yearly average. */
const FX_CODE = 'PA.NUS.FCRF';
/** Deutsche Mark per euro, fixed in 1999: stands in for the euro before it existed (the "synthetic euro"). */
const DEM_PER_EUR = 1.95583;
/** ISO 3166 → ISO 4217 table (country → currency code). */
const CURRENCY_CSV = 'https://raw.githubusercontent.com/datasets/country-codes/main/data/country-codes.csv';

const ONLY = process.argv.find((a) => a.startsWith('--only='))?.slice(7).split(',');

/** Keep only each country's latest point (for long-term averages repeated every year). */
const lastPoint = (series) => Object.fromEntries(Object.entries(series).map(([iso, pts]) => [iso, pts.slice(-1)]));

const round = (v) => (v === null || v === undefined ? null : Number(Number(v).toPrecision(4)));

async function getJson(url) {
  const res = await fetch(url, { headers: { 'user-agent': 'mundoparvo-data-script' } });
  if (!res.ok) throw new Error(`${res.status} ${url}`);
  return res.json();
}

/** Countries a main source lacks, filled from the next one, so they are ranked with the rest. */
const FILLS = {
  rain: {
    MNE: [1693, 'Podgorica climate normals, via Wikipedia', 'https://en.wikipedia.org/wiki/Podgorica'],
    SRB: [699, 'Republic Hydrometeorological Service (Belgrade normals), via Wikipedia', 'https://en.wikipedia.org/wiki/Belgrade'],
  },
};
function fill(key, ind) {
  const at = Math.max(...Object.values(ind.series).map((pts) => pts.at(-1)[0]));
  for (const [iso, [value, name, url]] of Object.entries(FILLS[key] ?? {})) {
    if (ind.series[iso]) continue;
    ind.series[iso] = [[at, value]];
    (ind.fills ??= {})[iso] = { year: 'Long-term', source: { name, url } };
  }
}

/** Eurostat figures used where they are a year or more ahead of the world series, for the same measure. */
const NEWER = {
  population: ['demo_gind', 'indic_de=JAN'],
  lifeExpectancy: ['demo_mlexpec', 'sex=T&age=Y_LT1'],
  fertility: ['demo_find', 'indic_de=TOTFERRT'],
  medianAge: ['demo_pjanind', 'indic_de=MEDAGEPOP'],
};
async function addEurostatNewer(indicators, list, keys) {
  const iso2to3 = Object.fromEntries(list.map((c) => [c.iso2Code, c.id]));
  Object.assign(iso2to3, { EL: 'GRC', UK: 'GBR', XK: 'XKX' });
  for (const key of keys.filter((k) => NEWER[k] && indicators[k])) {
    const [dataset, query] = NEWER[key];
    const js = await getJson(`https://ec.europa.eu/eurostat/api/dissemination/statistics/1.0/data/${dataset}?format=JSON&${query}&sinceTimePeriod=${TO - 1}`);
    const geo = js.dimension.geo.category.index;
    const time = js.dimension.time.category.index;
    let n = 0;
    for (const [code, g] of Object.entries(geo)) {
      // Only geo and time have more than one category, so the flat index is geo × years + year
      const [year, t] = Object.entries(time).filter(([, t]) => js.value[g * Object.keys(time).length + t] !== undefined).at(-1) ?? [];
      if (!year) continue;
      const source = { name: `Eurostat (${dataset})`, url: `https://ec.europa.eu/eurostat/databrowser/view/${dataset}/default/table` };
      if (addNewer(indicators[key], iso2to3[code], Number(year), round(js.value[g * Object.keys(time).length + t]), source)) n++;
    }
    console.log(`${key}: newer Eurostat figure for ${n} countries`);
  }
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
  // The World Bank leaves Taiwan out altogether, but it is on the map
  countries.TWN = 'Taiwan';
  const iso3Of = { ...Object.fromEntries(list.map((c) => [c.iso2Code, c.id])), TW: 'TWN' };
  const previous = await readFile(OUT, 'utf8').then(JSON.parse).catch(() => ({}));
  const second = { countries, iso3Of, lastYear: TO, previous: previous.indicators };

  const indicators = {};
  async function worldBankRows(code, raw = false) {
    const url = `https://api.worldbank.org/v2/country/all/indicator/${code}?format=json&date=${FROM}:${TO}&per_page=20000`;
    const [, rows] = await getJson(url);
    const series = {};
    for (const r of rows ?? []) {
      const iso3 = r.countryiso3code;
      if (!iso3 || r.value === null) continue;
      if (!(iso3 in countries) && !(iso3 in KEEP_AGGREGATES) && !(raw && iso3 === 'EMU')) continue;
      (series[iso3] ??= []).push([Number(r.date), raw ? r.value : round(r.value)]);
    }
    for (const s of Object.values(series)) s.sort((a, b) => a[0] - b[0]);
    return series;
  }

  // Rich–poor gap: what the richest fifth earn for each unit the poorest fifth earn
  async function addGap() {
    const top = await worldBankRows('SI.DST.05TH.20');
    const bottom = await worldBankRows('SI.DST.FRST.20');
    const series = {};
    for (const [iso, pts] of Object.entries(top)) {
      const low = new Map(bottom[iso] ?? []);
      const ratio = pts.filter(([y]) => low.get(y) > 0).map(([y, v]) => [y, Math.round((v / low.get(y)) * 10) / 10]);
      if (ratio.length) series[iso] = ratio;
    }
    indicators.gap = {
      label: 'Rich–poor gap', unit: 'times', group: 'Population',
      source: { name: 'World Bank (SI.DST.05TH.20 ÷ SI.DST.FRST.20)', url: 'https://data.worldbank.org/indicator/SI.DST.05TH.20' },
      series,
    };
    console.log(`gap: ${Object.keys(series).length} countries`);
  }

  // House prices: Eurostat's yearly index (2015 = 100). One dataset has Greece and the EU only,
  // the other adds Iceland, Norway and others, so both are read.
  async function addHousePrices() {
    const iso2to3 = Object.fromEntries(list.map((c) => [c.iso2Code, c.id]));
    Object.assign(iso2to3, { EL: 'GRC', UK: 'GBR', EU27_2020: 'EUU' });
    const series = {};
    for (const query of ['tipsho20?unit=I15_A_AVG', 'prc_hpi_a?unit=I15_A_AVG&purchase=TOTAL']) {
      const js = await getJson(`https://ec.europa.eu/eurostat/api/dissemination/statistics/1.0/data/${query}&format=JSON&sinceTimePeriod=2015`);
      // Only geo and time have more than one category, so the flat index is geo × years + year
      const geo = js.dimension.geo.category.index;
      const time = js.dimension.time.category.index;
      for (const [code, g] of Object.entries(geo)) {
        const iso3 = iso2to3[code];
        if (!iso3 || series[iso3] || (!(iso3 in countries) && !(iso3 in KEEP_AGGREGATES))) continue;
        const pts = Object.entries(time)
          .map(([year, t]) => [Number(year), js.value[g * Object.keys(time).length + t]])
          .filter(([y, v]) => y <= TO && v !== undefined)
          .map(([y, v]) => [y, Math.round((v - 100) * 10) / 10])
          .sort((a, b) => a[0] - b[0]);
        // A series that stopped years ago (the UK, after leaving the EU) would compare badly
        if (pts.length && pts.at(-1)[0] >= TO - 2) series[iso3] = pts;
      }
    }
    indicators.housePrices = {
      label: 'House price rise', unit: 'rise', group: 'Population', europeOnly: true,
      source: { name: 'Eurostat house price index (prc_hpi_a, tipsho20)', url: 'https://ec.europa.eu/eurostat/databrowser/view/prc_hpi_a/default/table' },
      series,
    };
    console.log(`housePrices: ${Object.keys(series).length} countries (Eurostat)`);
  }

  async function addOwid(ind) {
    const res = await fetch(`https://ourworldindata.org/grapher/${ind.slug}.csv?v=1&csvType=full&useColumnShortNames=true`, {
      headers: { 'user-agent': 'mundoparvo-data-script' },
    });
    if (!res.ok) {
      console.warn(`${ind.key}: Our World in Data unavailable (${res.status}), skipped.`);
      return;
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
      const code = iso3(cells[ci]);
      const year = Number(cells[yi]);
      const v = cells[vi];
      if (!(code in countries) || v === '' || year < (ind.since ?? FROM) || year > TO || ind.skip?.includes(year)) continue;
      (series[code] ??= []).push([year, round(v)]);
    }
    for (const s of Object.values(series)) s.sort((a, b) => a[0] - b[0]);
    // The UN series has no EU-27 total, so median age's EU line is Eurostat's own (the other EU lines are in fetch-trends.mjs)
    if (ind.key === 'medianAge') {
      const js = await getJson('https://ec.europa.eu/eurostat/api/dissemination/statistics/1.0/data/demo_pjanind?format=JSON&indic_de=MEDAGEPOP&geo=EU27_2020');
      series.EUU = Object.entries(js.dimension.time.category.index)
        .flatMap(([year, t]) => (js.value[t] !== undefined && Number(year) <= TO ? [[Number(year), round(js.value[t])]] : []))
        .sort((a, b) => a[0] - b[0]);
    }
    indicators[ind.key] = { label: ind.label, unit: ind.unit, group: ind.group, source: ind.source, series: ind.latestOnly ? lastPoint(series) : series };
    console.log(`${ind.key}: ${Object.keys(series).length} countries (OWID)`);
  }

  // Exchange rates: euros per US$ for each year (euro area from 1999, Deutsche Mark before), and
  // each country's own currency per euro for the latest year, for the "in your money" conversion.
  const fxRows = await worldBankRows(FX_CODE, true);
  const eurPerUsd = {};
  for (const [y, v] of fxRows.DEU ?? []) if (y < 1999) eurPerUsd[y] = v / DEM_PER_EUR;
  for (const [y, v] of fxRows.EMU ?? []) eurPerUsd[y] = v;
  const toEuros = (series) => {
    for (const [iso, pts] of Object.entries(series)) {
      series[iso] = pts.filter(([y]) => eurPerUsd[y]).map(([y, v]) => [y, round(v * eurPerUsd[y])]);
      if (!series[iso].length) delete series[iso];
    }
    return series;
  };

  if (ONLY) {
    const snapshot = JSON.parse(await readFile(OUT, 'utf8'));
    for (const ind of IMF.filter((i) => ONLY.includes(i.key))) {
      await addImfDebt(ind);
      snapshot.indicators[ind.key] = indicators[ind.key];
    }
    for (const ind of WB.filter((i) => ONLY.includes(i.key))) {
      if (ind.usd) throw new Error(`${ind.key} needs exchange rates: run the full script`);
      let series = await worldBankRows(ind.code);
      if (ind.latestOnly) series = lastPoint(series);
      snapshot.indicators[ind.key] = {
        label: ind.label, unit: ind.unit, group: ind.group,
        source: { name: `World Bank (${ind.code})`, url: `https://data.worldbank.org/indicator/${ind.code}` },
        series,
      };
      console.log(`${ind.key}: ${Object.keys(series).length} countries`);
    }
    for (const ind of OWID.filter((i) => ONLY.includes(i.key))) {
      await addOwid(ind);
      if (indicators[ind.key]) snapshot.indicators[ind.key] = indicators[ind.key];
    }
    if (ONLY.includes('tourismRevenue')) {
      await addTourismRevenue(toEuros);
      snapshot.indicators.tourismRevenue = indicators.tourismRevenue;
    }
    if (ONLY.includes('gap')) await addGap();
    if (ONLY.includes('housePrices')) await addHousePrices();
    for (const key of ['gap', 'housePrices']) if (indicators[key]) snapshot.indicators[key] = indicators[key];
    for (const key of ONLY) if (snapshot.indicators[key]) fill(key, snapshot.indicators[key]);
    const asked = Object.fromEntries(ONLY.filter((k) => snapshot.indicators[k]).map((k) => [k, snapshot.indicators[k]]));
    await fillGaps(asked, { ...second, countries: snapshot.countries });
    await addEurostatNewer(snapshot.indicators, list, ONLY);
    correct(snapshot.indicators);
    addNational(snapshot.indicators, JSON.parse(await readFile(new URL('newer.json', import.meta.url), 'utf8')));
    await writeFile(OUT, JSON.stringify(snapshot));
    console.log(`Updated ${OUT.pathname}`);
    return;
  }

  const csv = await (await fetch(CURRENCY_CSV)).text();
  const [head, ...lines] = csv.trim().split('\n');
  const split = (line) => line.match(/("([^"]|"")*"|[^,]*)(,|$)/g).map((c) => c.replace(/,$/, '').replace(/^"|"$/g, ''));
  const cols = split(head);
  const [a3, a2, cur] = ['ISO3166-1-Alpha-3', 'ISO3166-1-Alpha-2', 'ISO4217-currency_alphabetic_code'].map((c) => cols.indexOf(c));
  const currencyOf = {};
  const iso2to3 = {};
  for (const line of lines) {
    const c = split(line);
    if (c[a3] && c[a2]) iso2to3[c[a2]] = c[a3];
    const code = c[cur]?.split(',')[0];
    if (c[a3] && /^[A-Z]{3}$/.test(code ?? '')) currencyOf[c[a3]] = code;
  }
  const rates = { EUR: 1 };
  const rateYear = {};
  for (const [iso, pts] of Object.entries(fxRows)) {
    const code = currencyOf[iso];
    const [y, lcuPerUsd] = pts[pts.length - 1];
    // Skip stale rates (e.g. after hyperinflation or a redenomination), and euro-area members
    if (!code || code === 'EUR' || rates[code] || y < TO - 1 || !eurPerUsd[y]) continue;
    rates[code] = Number((lcuPerUsd / eurPerUsd[y]).toPrecision(5));
    rateYear[code] = y;
  }
  const fxYear = Math.max(...Object.keys(eurPerUsd).map(Number));
  // Country (ISO2, as browsers report it) → currency, only where we have a rate
  const currencyByRegion = {};
  for (const [iso2, iso3] of Object.entries(iso2to3)) if (rates[currencyOf[iso3]]) currencyByRegion[iso2] = currencyOf[iso3];
  const fx = {
    year: fxYear, rates, rateYear, currencyByRegion,
    source: { name: `World Bank (${FX_CODE}), yearly average official rates`, url: `https://data.worldbank.org/indicator/${FX_CODE}` },
  };
  console.log(`fx: ${Object.keys(rates).length} currencies, euro per US$ ${FROM}–${fxYear}`);

  async function addWorldBank(ind) {
    let series = await worldBankRows(ind.code);
    if (ind.latestOnly) series = lastPoint(series);
    indicators[ind.key] = {
      label: ind.label, unit: ind.unit, group: ind.group,
      source: ind.usd
        ? { name: `World Bank (${ind.code}), in euros at each year's average rate`, url: `https://data.worldbank.org/indicator/${ind.code}` }
        : { name: `World Bank (${ind.code})`, url: `https://data.worldbank.org/indicator/${ind.code}` },
      series: ind.usd ? toEuros(series) : series,
    };
    console.log(`${ind.key}: ${Object.keys(series).length} countries`);
  }
  for (const ind of WB) await addWorldBank(ind);
  await addTourismRevenue(toEuros);

  // Money earned from visitors: the World Bank gives travel only as a share of service exports
  async function addTourismRevenue(convert) {
    const [share, services] = await Promise.all(['BX.GSR.TRVL.ZS', 'BX.GSR.NFSV.CD'].map((c) => worldBankRows(c)));
    const series = {};
    for (const [iso, pts] of Object.entries(share)) {
      const total = new Map(services[iso] ?? []);
      const out = pts.flatMap(([year, pct]) => (total.has(year) ? [[year, (pct / 100) * total.get(year)]] : []));
      if (out.length) series[iso] = out;
    }
    indicators.tourismRevenue = {
      label: 'Tourism revenue', unit: 'eur', group: 'Economy',
      source: { name: 'IMF balance of payments (travel), via World Bank', url: 'https://data.worldbank.org/indicator/BX.GSR.TRVL.ZS' },
      series: convert(series),
    };
    console.log(`tourismRevenue: ${Object.keys(series).length} countries`);
  }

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
      label: `${ind.label}`, unit: ind.unit, group: ind.group,
      source: { name: 'Eurostat (gov_10dd_edpt1)', url: 'https://ec.europa.eu/eurostat/databrowser/view/gov_10dd_edpt1/default/table' },
      series,
    };
    console.log(`${ind.key}: ${Object.keys(series).length} countries (Eurostat)`);
  }

  // IMF public debt: the datamapper API, else the IMF's SDMX API (blocked hosts differ by network), else Eurostat
  async function addImfDebt(ind) {
    let data;
    try {
      data = await getJson(`https://www.imf.org/external/datamapper/api/v1/${ind.code}`);
    } catch (e) {
      console.warn(`IMF datamapper unavailable (${e.message}); trying the IMF SDMX API.`);
      try {
        await addImfSdmx(ind);
      } catch (e2) {
        console.warn(`IMF SDMX unavailable (${e2.message}); using Eurostat (European countries only) instead.`);
        await addEurostatDebt(ind);
      }
      return;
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

  // Same WEO series from api.imf.org (SDMX 3.0 JSON). It has no EU aggregate, so Eurostat's EU-27 line is added.
  async function addImfSdmx(ind) {
    const js = await fetch(`https://api.imf.org/external/sdmx/3.0/data/dataflow/IMF.RES/WEO/%2B/*.${ind.code}.A?attributes=dsd&measures=all`, {
      headers: { 'user-agent': 'mundoparvo-data-script', accept: 'application/vnd.sdmx.data+json' },
    }).then((r) => {
      if (!r.ok) throw new Error(`${r.status} api.imf.org`);
      return r.json();
    });
    const st = js.data.structures[0];
    const geos = st.dimensions.series.find((d) => d.id === 'COUNTRY').values.map((v) => v.id);
    const geoPos = st.dimensions.series.findIndex((d) => d.id === 'COUNTRY');
    const years = st.dimensions.observation[0].values.map((v) => Number(v.value));
    const series = {};
    for (const [key, s] of Object.entries(js.data.dataSets[0].series)) {
      const iso3 = geos[Number(key.split(':')[geoPos])];
      if (!(iso3 in countries)) continue;
      const pts = Object.entries(s.observations ?? {})
        .map(([i, [v]]) => [years[Number(i)], round(v)])
        .filter(([y, v]) => y >= FROM && y <= TO && v !== null && !Number.isNaN(v))
        .sort((a, b) => a[0] - b[0]);
      if (pts.length) series[iso3] = pts;
    }
    if (Object.keys(series).length < 100) throw new Error(`only ${Object.keys(series).length} countries`);
    try {
      await addEurostatDebt(ind);
      const eu = indicators[ind.key]?.series.EUU;
      if (eu) series.EUU = eu;
    } catch (e) {
      console.warn(`No EU line for ${ind.key} (${e.message}).`);
    }
    indicators[ind.key] = {
      label: ind.label, unit: ind.unit, group: ind.group,
      source: { name: `IMF World Economic Outlook (${ind.code})`, url: `https://www.imf.org/external/datamapper/${ind.code}` },
      series,
    };
    console.log(`${ind.key}: ${Object.keys(series).length} countries (IMF SDMX)`);
  }

  for (const ind of IMF) await addImfDebt(ind);

  for (const ind of OWID) await addOwid(ind);
  await addGap();
  await addHousePrices();

  for (const [key, ind] of Object.entries(indicators)) fill(key, ind);
  await fillGaps(indicators, { ...second, eurPerUsd });
  await addEurostatNewer(indicators, list, Object.keys(indicators));
  correct(indicators);
  addNational(indicators, JSON.parse(await readFile(new URL('newer.json', import.meta.url), 'utf8')));

  await mkdir(new URL('.', OUT), { recursive: true });
  const out = { generatedAt: new Date().toISOString().slice(0, 10), countries, aggregates: KEEP_AGGREGATES, fx, indicators };
  await writeFile(OUT, JSON.stringify(out));
  console.log(`Wrote ${OUT.pathname}`);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
