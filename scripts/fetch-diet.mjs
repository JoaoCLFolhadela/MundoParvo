#!/usr/bin/env node
// What people eat: daily calories per person by food group, from the UN FAO Food Balance Sheets
// as published by Our World in Data ("Dietary compositions by commodity group").
// Writes src/data/generated/diet.json: ISO3 → { year, kcal, groups: { key: kcal } } (latest year).
// Run with: npm run diet   (behind an HTTPS proxy: NODE_USE_ENV_PROXY=1 npm run diet)
import { writeFile } from 'node:fs/promises';

const URL_CSV = 'https://ourworldindata.org/grapher/dietary-compositions-by-commodity-group.csv?useColumnShortNames=true';
const OUT = new URL('../src/data/generated/diet.json', import.meta.url);

/** CSV column → key. Keep in step with DIET_GROUPS in src/data/diet.ts. */
const COLS = {
  cereals_and_grains: 'grains', starchy_roots: 'roots', pulses: 'pulses', fruits_and_vegetables: 'fruitVeg',
  meat: 'meat', dairy_and_eggs: 'dairy', oils_and_fats: 'fats', sugar: 'sugar', alcoholic_beverages: 'alcohol', other: 'other',
};

const res = await fetch(URL_CSV);
if (!res.ok) throw new Error(`OWID ${res.status}`);
const [head, ...rows] = (await res.text()).trim().split('\n');
const cols = head.split(',');
const out = {};
for (const line of rows) {
  const cells = line.split(',');
  const code = cells[1];
  if (!/^[A-Z]{3}$/.test(code)) continue; // skip regions (OWID_…) and blanks
  const year = Number(cells[2]);
  if (out[code] && out[code].year > year) continue;
  const groups = {};
  let kcal = 0;
  cols.forEach((c, i) => {
    if (!COLS[c] || cells[i] === '') return;
    const v = Math.round(Number(cells[i]));
    groups[COLS[c]] = v;
    kcal += v;
  });
  if (kcal > 0) out[code] = { year, kcal, groups };
}
const sorted = Object.fromEntries(Object.keys(out).sort().map((k) => [k, out[k]]));
await writeFile(OUT, JSON.stringify(sorted) + '\n');
console.log(`diet.json: ${Object.keys(sorted).length} countries, latest year ${Math.max(...Object.values(sorted).map((d) => d.year))}`);
