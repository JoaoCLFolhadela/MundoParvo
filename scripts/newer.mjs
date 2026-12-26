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
  // The World Bank's figure takes in the sea
  area: { MCO: { value: 2.08, year: 2025, name: 'IMSEE, Monaco in Figures 2026', url: 'https://www.imsee.mc' } },
};
/** Figures that are plainly mistaken and have no good replacement: key → ISO3 → the years left out. */
const DROPPED = {
  // 60.43% of GDP, when UNICEF's Zimbabwe budget briefs put 2021 at 2.1% and 2023 at 2.3%
  education: { ZWE: [2020] },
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
  for (const [key, countries] of Object.entries(WRONG)) {
    const ind = indicators[key];
    for (const [iso, f] of Object.entries(countries)) {
      if (!ind?.series[iso]) continue;
      ind.series[iso] = ind.series[iso].map(([year]) => [year, f.value]);
      (ind.fills ??= {})[iso] = { year: String(f.year), source: { name: f.name, url: f.url } };
    }
  }
}
