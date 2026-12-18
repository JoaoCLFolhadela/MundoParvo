// Moves a country's header fields (id, names, capital, flag, date) and its facts out of
// index.ts into meta.ts, leaving index.ts with the ledger sections only. meta.ts is loaded up front for the map and hover card; the rest of
// the ledger loads only when the country is opened. Safe to run again: done folders are skipped.
// Run with: node scripts/split-meta.mjs
import fs from 'node:fs';
import path from 'node:path';

const root = 'src/data/countries';
for (const name of fs.readdirSync(root).sort()) {
  const dir = path.join(root, name);
  const index = path.join(dir, 'index.ts');
  if (!fs.existsSync(index) || fs.existsSync(path.join(dir, 'meta.ts'))) continue;
  const src = fs.readFileSync(index, 'utf8');
  const head = src.match(/\n(\s*)id: [\s\S]*?\n\s*updated: [^\n]*\n/);
  const exp = src.match(/export const (\w+): CountryProfile = \{/);
  if (!head || !exp) {
    console.error(`✗ ${name}: index.ts is not in the usual shape, split it by hand`);
    process.exitCode = 1;
    continue;
  }
  const fields = head[0].replace(/^\n/, '').replace(/\n$/, '');
  fs.writeFileSync(
    path.join(dir, 'meta.ts'),
    `import type { CountryMeta } from '../../types';\nimport flag from './flag.svg';\nimport { facts } from './facts';\n\n` +
      `/** Loaded with the map (hover card, charted list). Keep it small: the full ledger is in index.ts. */\n` +
      `export const meta: CountryMeta = {\n${fields}\n  facts,\n};\n`,
  );
  const out = src
    .replace("import type { CountryProfile } from '../../types';", "import type { CountryLedger } from '../../types';")
    .replace(`export const ${exp[1]}: CountryProfile = {`, `/** The full ledger; its header (name, flag, facts) is in meta.ts. */\nexport const ${exp[1]}: CountryLedger = {`)
    .replace("import flag from './flag.svg';\n", '')
    .replace("import { facts } from './facts';\n", '')
    .replace(head[0], '')
    .replace(/\n\s*facts,\n/, '\n');
  fs.writeFileSync(index, out);
  console.log(`✓ ${name}: meta.ts split out`);
}
