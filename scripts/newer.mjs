/**
 * The newest measured figure wins, whatever its tier (README, "One source per stat"). Adds a point to a
 * series where another source, measuring the same thing, has a later year for that country, and records
 * what the ledger cites for it. Forecasts never count.
 */
export function addNewer(ind, iso, year, value, source) {
  const s = ind?.series[iso];
  if (!s?.length || year <= s.at(-1)[0]) return false;
  s.push([year, value]);
  (ind.fills ??= {})[iso] = { year: String(year), source };
  return true;
}

/** National figures newer than any international series, typed in newer.json: key → ISO3 → figure. */
export function addNational(indicators, table) {
  for (const [key, countries] of Object.entries(table)) {
    for (const [iso, f] of Object.entries(countries)) addNewer(indicators[key], iso, f.year, f.value, { name: f.name, url: f.url });
  }
}

/** Series that are simply wrong for a place: key → ISO3 → the right figure, used for every year. */
const WRONG = {
  // The World Bank's figure takes in the sea (Monaco) and Kosovo, which has its own ledger (Serbia)
  area: { SRB: { value: 77474, year: 2025, name: 'CIA World Factbook', url: 'https://www.cia.gov/the-world-factbook/countries/serbia/' }, MCO: { value: 2.08, year: 2025, name: 'IMSEE, Monaco in Figures 2026', url: 'https://www.imsee.mc' } },
};
/** Figures that are plainly mistaken: key → ISO3 → the years left out. */
const DROPPED = {
  // Zimbabwe: 60.43% of GDP for 2020, and 0.38% for 2023 in UNESCO's own table, though its share of government
  // spending that year (10.7%) on IMF government spending (21.2% of GDP) comes to 2.3%, as UNICEF also has it
  education: { ZWE: [2020, 2023] },
  // Nigeria's only World Bank export share is from 1960
  exports: { NGA: [1960] },
};
/** Figures no source publishes right, worked out from two that do: key → ISO3 → the newest year. */
const WORKED_OUT = {
  // 16.3% of government spending (UNESCO) × government spending of 13.4% of GDP (IMF)
  education: { ZWE: { year: 2024, value: 2.2, name: 'UNESCO and IMF figures: education’s share of government spending, applied to that spending', url: 'https://data.worldbank.org/indicator/SE.XPD.TOTL.GB.ZS?locations=ZW' } },
};
export function correct(indicators) {
  for (const [key, countries] of Object.entries(DROPPED)) {
    const series = indicators[key]?.series;
    for (const [iso, years] of Object.entries(countries)) {
      if (!series?.[iso]) continue;
      series[iso] = series[iso].filter(([year]) => !years.includes(year));
      if (!series[iso].length) delete series[iso];
    }
  }
  for (const [key, countries] of Object.entries(WORKED_OUT)) {
    const ind = indicators[key];
    if (!ind) continue;
    for (const [iso, f] of Object.entries(countries)) {
      const points = (ind.series[iso] ??= []);
      // A later published figure takes over by itself
      if (points.length && points.at(-1)[0] >= f.year) continue;
      points.push([f.year, f.value]);
      (ind.fills ??= {})[iso] = { year: String(f.year), source: { name: f.name, url: f.url } };
    }
  }
  for (const [key, countries] of Object.entries(WRONG)) {
    const ind = indicators[key];
    for (const [iso, f] of Object.entries(countries)) {
      if (!ind?.series[iso]) continue;
      ind.series[iso] = ind.series[iso].map(([year]) => [year, f.value]);
      (ind.fills ??= {})[iso] = { year: String(f.year), source: { name: f.name, url: f.url } };
    }
  }
}
