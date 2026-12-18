// Checks that every charted country fills exactly the rows of the ledger
// template (src/data/ledger.ts), so all countries show the same information.
// Run with: npm run check   (also runs before every build)
import { createServer } from 'vite';

const server = await createServer({ appType: 'custom', logLevel: 'error', server: { middlewareMode: true, hmr: false } });
let failed = false;
try {
  const { loadAllCountries, unsplitFolders } = await server.ssrLoadModule('/src/data/index.ts');
  const { checkLedger } = await server.ssrLoadModule('/src/data/ledger.ts');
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
    } else console.log(`✓ ${c.name} matches the ledger template`);
  }
} finally {
  await server.close();
}
if (failed) {
  console.error('\nEvery country must fill the same rows. Fix the data, or change the template in src/data/ledger.ts and fill the new row for every country.');
  process.exit(1);
}
