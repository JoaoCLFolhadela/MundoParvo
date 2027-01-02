// Checks that every charted country fills exactly the rows of the ledger
// template (src/data/ledger.ts), so all countries show the same information,
// and that every charted number is the one Trends, the map and the ranks use.
// Run with: npm run check   (also runs before every build)
import { createServer } from 'vite';

const server = await createServer({ appType: 'custom', logLevel: 'error', server: { middlewareMode: true, hmr: false } });
let failed = false;
try {
  const { loadAllCountries, unsplitFolders } = await server.ssrLoadModule('/src/data/index.ts');
  const { checkLedger, checkSeries, checkSeaZone } = await server.ssrLoadModule('/src/data/ledger.ts');
  const { loadIndicators } = await server.ssrLoadModule('/src/data/indicators.ts');
  const snapshot = await loadIndicators();
  const extra = (await server.ssrLoadModule('/src/data/generated/trends.json')).default;
  const world = snapshot && { ...snapshot, indicators: { ...snapshot.indicators, ...extra.indicators } };
  const zones = (await server.ssrLoadModule('/src/data/generated/eez.json')).default;
  if (!world) throw new Error('No world data: run npm run data');
  // One point per year, oldest first: two series joined into one would be drawn twice
  for (const file of ['indicators', 'trends', 'energy']) {
    const { indicators } = (await server.ssrLoadModule(`/src/data/generated/${file}.json`)).default;
    for (const [key, { series }] of Object.entries(indicators)) {
      for (const [iso, points] of Object.entries(series)) {
        if (points.some(([year], i) => i && year <= points[i - 1][0])) {
          failed = true;
          console.error(`\n✗ ${file}.json ${key} ${iso}: years repeat or go backwards`);
        }
      }
    }
  }
  for (const f of unsplitFolders) {
    failed = true;
    console.error(`\n✗ countries/${f}: has index.ts but no meta.ts, so it is not charted. Run: node scripts/split-meta.mjs`);
  }
  // The atlas now covers the entire counted set. Vatican City has its own ledger.
  const { COUNTED } = await server.ssrLoadModule('/src/data/counted.ts');
  const { NUMERIC_TO_ISO3 } = await server.ssrLoadModule('/src/data/isoNumeric.ts');
  const { VATICAN_ID } = await server.ssrLoadModule('/src/data/vatican/id.ts');
  const remaining = new Set(COUNTED);
  remaining.delete(NUMERIC_TO_ISO3[VATICAN_ID]);
  for (const c of await loadAllCountries()) {
    if (NUMERIC_TO_ISO3[c.id] !== c.iso3 || !remaining.delete(c.iso3)) {
      failed = true;
      console.error(`✗ ${c.name}: invalid or duplicate map entry ${c.id} / ${c.iso3}`);
    }
    const problems = checkLedger(c);
    if (problems.length) {
      failed = true;
      console.error(`\n✗ ${c.name}: ${problems.length} gap(s) against the ledger template`);
      for (const p of problems) console.error(`  - ${p}`);
    }
    const ranks = [...checkSeries(c, world), ...checkSeaZone(c, zones)];
    if (ranks.length) {
      failed = true;
      console.error(`\n✗ ${c.name}: ${ranks.length} number(s) that differ from the charts or the map`);
      for (const p of ranks) console.error(`  - ${p}`);
    }
    if (!problems.length && !ranks.length) console.log(`✓ ${c.name} matches the ledger template and its charts`);
  }
  if (remaining.size) {
    failed = true;
    console.error(`✗ Missing country ledgers: ${[...remaining].join(', ')}`);
  }
} finally {
  await server.close();
}
if (failed) {
  console.error('\nA series with repeated years is a fault in the script that fetched it.\nEvery country must fill the same rows. Fix the data, or change the template in src/data/ledger.ts and fill the new row for every country.\nA charted row is shared[...] from `npm run scaffold`: one source per stat, no second figure in the note.');
  process.exit(1);
}
