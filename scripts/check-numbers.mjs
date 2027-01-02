#!/usr/bin/env node
// Looks over every world series for figures that can hardly be true, and for the gaps still left.
// Run: npm run numbers   (`npm run refresh` puts the same lines in its report)
import { readFileSync } from 'node:fs';
import { RANGE, STEADY, believable } from './plausible.mjs';

const load = (name) => JSON.parse(readFileSync(new URL(`../src/data/generated/${name}.json`, import.meta.url), 'utf8'));
const base = load('indicators');
const series = { ...base.indicators, ...load('energy').indicators, ...load('trends').indicators };
const name = (iso) => base.countries[iso] ?? iso;
const people = (iso) => base.indicators.population.series[iso]?.at(-1)?.[1] ?? 0;
const median = (a) => [...a].sort((x, y) => x - y)[Math.floor(a.length / 2)];

// World Bank API observations verified on 2027-01-02. See LEDGER-REVIEW.md.
// The atlas stores four significant digits. Recheck a changed value or year.
const reviewed = JSON.parse(readFileSync(new URL('./reviewed-numbers.json', import.meta.url), 'utf8'));
export function matchesReview(key, iso, year, value) {
  const point = reviewed[key]?.[iso];
  return !!point && point[0] === year && Number(point[1].toPrecision(4)) === value;
}

export function oddNumbers() {
  const odd = [];
  for (const [key, ind] of Object.entries(series)) {
    for (const [iso, pts] of Object.entries(ind.series)) {
      if (!(iso in base.countries)) continue;
      const [year, v] = pts.at(-1);
      if (matchesReview(key, iso, year, v)) continue;
      if (!believable(key, v)) {
        odd.push(`${name(iso)}, ${ind.label}: ${v} (${year}) is outside ${RANGE[key].join(' to ')}`);
        continue;
      }
      // Three times, or a third of, the years just before
      const before = pts.slice(-6, -1).map((p) => p[1]);
      if (!STEADY.includes(key) || before.length < 3) continue;
      const usual = median(before);
      if (usual > 1 && (v > usual * 3 || v < usual / 3)) odd.push(`${name(iso)}, ${ind.label}: ${v} (${year}), usually about ${usual}`);
    }
  }
  return odd;
}

/** Stats with no figure for some country of a million people or more, biggest country first. */
export function gaps() {
  const big = Object.keys(base.indicators.population.series).filter((iso) => iso in base.countries && people(iso) >= 1e6).sort((a, b) => people(b) - people(a));
  return Object.values(series)
    .filter((ind) => !ind.europeOnly)
    .map((ind) => [ind.label, big.filter((iso) => !ind.series[iso])])
    .filter(([, missing]) => missing.length)
    .map(([label, missing]) => `${label}: ${missing.map(name).join(', ')}`);
}

if (import.meta.filename === process.argv[1]) {
  const list = (title, lines) => (lines.length ? `\n## ${title}\n\n${lines.map((l) => `- ${l}`).join('\n')}\n` : '');
  console.log(
    list('Figures that look impossible (check each at its source)', oddNumbers()) +
      list('Still no figure, countries of a million or more (look these up and add them to scripts/found.json)', gaps()),
  );
}
