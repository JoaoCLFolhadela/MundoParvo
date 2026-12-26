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
