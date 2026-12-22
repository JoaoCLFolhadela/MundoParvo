// Checks that every charted country fills exactly the rows of the ledger
// template (src/data/ledger.ts), so all countries show the same information,
// and that every ranked number is the one its world rank is based on.
// Run with: npm run check   (also runs before every build)
import { createServer } from 'vite';

const server = await createServer({ appType: 'custom', logLevel: 'error', server: { middlewareMode: true, hmr: false } });
let failed = false;
try {
  const { loadAllCountries, unsplitFolders } = await server.ssrLoadModule('/src/data/index.ts');
  const { checkLedger, checkRanks, checkSeaZone } = await server.ssrLoadModule('/src/data/ledger.ts');
  const { loadIndicators } = await server.ssrLoadModule('/src/data/indicators.ts');
  const world = await loadIndicators();
  const zones = (await server.ssrLoadModule('/src/data/generated/eez.json')).default;
  if (!world) throw new Error('No world data: run npm run data');
  for (const f of unsplitFolders) {
    failed = true;
    console.error(`\n✗ countries/${f}: has index.ts but no meta.ts, so it is not charted. Run: node scripts/split-meta.mjs`);
  }
  for (const c of await loadAllCountries()) {
    const problems = checkLedger(c);
    if (problems.length) {
      failed = true;
      console.error(`\n✗ ${c.name}: ${problems.length} gap(s) against the ledger template`);
      for (const p of problems) console.error(`  - ${p}`);
    }
    const ranks = [...checkRanks(c, world), ...checkSeaZone(c, zones)];
    if (ranks.length) {
      failed = true;
      console.error(`\n✗ ${c.name}: ${ranks.length} number(s) that do not match their world rank or the map`);
      for (const p of ranks) console.error(`  - ${p}`);
    }
    if (!problems.length && !ranks.length) console.log(`✓ ${c.name} matches the ledger template and its ranks`);
  }
} finally {
  await server.close();
}
if (failed) {
  console.error('\nEvery country must fill the same rows. Fix the data, or change the template in src/data/ledger.ts and fill the new row for every country.\nA ranked row shows the world series figure (npm run scaffold prints it); a national figure that differs goes in the note.');
  process.exit(1);
}
