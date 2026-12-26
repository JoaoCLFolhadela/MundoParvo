#!/usr/bin/env node
// One command that brings the data up to date, safe to run unattended (cron, GitHub Actions).
//
//   npm run refresh                 the figures that change: world series, energy, diet, religion, trends
//   npm run refresh -- --geo        also cities, clock zones, time zone map and sea zones (rarely change)
//   npm run refresh -- --density    also redraws "Where people live" (downloads about 185 MB)
//   npm run refresh -- --dry-run    reports what would change, then puts every file back
//
// After fetching it re-writes every country's shared.ts, updates the ledger figures that were typed by hand
// from a world series, runs `npm run check` and rewrites DATA-GAPS.md. A source that fails, or comes back
// with much less than before, leaves the old data in place.
//
// Report: printed, and saved to .cache/refresh-report.md.
// Exit code: 0 all good, 2 good but some source was kept old, 1 the data does not pass the check.
import { spawnSync } from 'node:child_process';
import { appendFileSync, existsSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { createServer } from 'vite';

process.chdir(fileURLToPath(new URL('..', import.meta.url)));

const args = new Set(process.argv.slice(2));
for (const a of args) {
  if (!['--geo', '--density', '--dry-run'].includes(a)) {
    console.error(`Unknown option ${a}. Options: --geo --density --dry-run`);
    process.exit(1);
  }
}
const GEN = 'src/data/generated';
const COUNTRIES = 'src/data/countries';
const REPORT = '.cache/refresh-report.md';
/** A source that returns less than this share of what we had is treated as broken. */
const KEEP_SHARE = 0.95;

const scripts = JSON.parse(readFileSync('package.json', 'utf8')).scripts;
/** name = the npm script, out = the file it writes. Order matters: zones reads cities, religion reads data. */
const STEPS = [
  { name: 'data', out: 'indicators.json' },
  { name: 'energy', out: 'energy.json' },
  { name: 'diet', out: 'diet.json' },
  { name: 'religion', out: 'religion.json' },
  { name: 'trends', out: 'trends.json' },
  ...(args.has('--geo')
    ? [
        { name: 'cities', out: 'cities.json' },
        { name: 'zones', out: 'zones.json' },
        { name: 'timezones', out: 'timezones.json' },
        { name: 'eez', out: 'eez.json' },
      ]
    : []),
  ...(args.has('--density') ? [{ name: 'density' }] : []),
].filter((s) => scripts[s.name]);

const read = (file) => (existsSync(file) ? readFileSync(file, 'utf8') : null);
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
// Node only honours HTTPS_PROXY when told to
const env = { ...process.env, ...(process.env.HTTPS_PROXY ? { NODE_USE_ENV_PROXY: '1' } : {}) };
const node = (parts) => spawnSync(process.execPath, parts, { env, encoding: 'utf8', maxBuffer: 64 * 1024 * 1024 });

/** Every file a run may touch, as it was, for --dry-run and for comparing. */
const dataFiles = () => [
  ...readdirSync(GEN).map((f) => `${GEN}/${f}`),
  ...readdirSync(COUNTRIES).flatMap((c) => readdirSync(`${COUNTRIES}/${c}`).filter((f) => f.endsWith('.ts')).map((f) => `${COUNTRIES}/${c}/${f}`)),
  'DATA-GAPS.md',
];
const before = new Map(dataFiles().map((f) => [f, read(f)]));

const failed = [];
const notes = [];

const latestYear = (series) => Math.max(0, ...Object.values(series).map((s) => s.at(-1)?.[0] ?? 0));
const size = (o) => (o && typeof o === 'object' ? Object.keys(o).length : 0);
const undated = (json) => JSON.stringify({ ...json, generatedAt: undefined });

/** Puts back whatever came out thinner than before. Returns the lines for the report. */
function guard(step, file, oldText) {
  const next = JSON.parse(read(file));
  if (oldText === null) return [`${step}: new file`];
  const old = JSON.parse(oldText);
  const lines = [];
  if (old.indicators) {
    // Series by series, so one broken source does not hold back the rest
    for (const [key, was] of Object.entries(old.indicators)) {
      const now = next.indicators?.[key];
      const thin = !now || size(now.series) < size(was.series) * KEEP_SHARE || latestYear(now.series) < latestYear(was.series);
      if (thin) {
        (next.indicators ??= {})[key] = was;
        failed.push(`${key}: came back ${now ? 'with fewer countries or older years' : 'missing'}, kept the old series`);
      } else if (JSON.stringify(now.series) !== JSON.stringify(was.series)) {
        const [y0, y1] = [latestYear(was.series), latestYear(now.series)];
        lines.push(`${key}: ${y1 > y0 ? `new year ${y1}` : 'values revised'} (${size(now.series)} countries)`);
      }
    }
  }
  // Every other block (exchange rates, power mix, reactors, or the file itself when it is a plain table)
  const blocks = old.indicators ? Object.keys(old).filter((k) => !['indicators', 'generatedAt'].includes(k)) : [null];
  for (const k of blocks) {
    const [was, now] = k === null ? [old, next] : [old[k], next[k]];
    const count = (v) => size(v?.countries ?? v?.sites ?? v?.rates ?? v);
    if (count(now) < count(was) * KEEP_SHARE) {
      failed.push(`${step}${k ? ` ${k}` : ''}: came back with ${count(now)} entries instead of ${count(was)}, kept the old ones`);
      if (k === null) {
        writeFileSync(file, oldText);
        return lines;
      }
      next[k] = was;
    } else if (JSON.stringify(now) !== JSON.stringify(was)) {
      lines.push(`${k ?? step}: changed`);
    }
  }
  // Nothing but the date moved: keep the old file, so an idle run leaves no change behind
  if (undated(next) === undated(old)) writeFileSync(file, oldText);
  else writeFileSync(file, JSON.stringify(next) + (oldText.endsWith('\n') ? '\n' : ''));
  return lines;
}

for (const step of STEPS) {
  const file = step.out && `${GEN}/${step.out}`;
  const script = scripts[step.name].replace(/^node\s+/, '').split(/\s+/);
  const oldText = file ? read(file) : null;
  let run;
  // Rate limits (Wikipedia answers 429) usually clear within a minute
  for (const wait of [0, 20_000, 60_000]) {
    if (wait) await sleep(wait);
    process.stdout.write(`Fetching ${step.name}${wait ? ' again' : ''}…\n`);
    run = node(script);
    if (run.status === 0) break;
  }
  if (run.status !== 0) {
    if (file && oldText !== null) writeFileSync(file, oldText);
    const why = (run.stderr || run.stdout).split('\n').find((l) => /^\w*Error\b/.test(l)) ?? 'failed';
    failed.push(`${step.name}: ${why.trim().slice(0, 200)}`);
    continue;
  }
  if (file) notes.push(...guard(step.name, file, oldText));
}

// --- Country ledgers ---
const folders = readdirSync(COUNTRIES).filter((c) => existsSync(`${COUNTRIES}/${c}/meta.ts`));
const isoOf = Object.fromEntries(folders.map((c) => [c, read(`${COUNTRIES}/${c}/meta.ts`).match(/iso3: '([A-Z]{3})'/)?.[1]]));
const scaffold = node(['scripts/scaffold-shared.mjs', ...folders.filter((c) => isoOf[c]).map((c) => `${isoOf[c]}:${c}`)]);
if (scaffold.status !== 0) {
  console.error(scaffold.stderr);
  process.exit(1);
}

/** All world series in one table, from the text of the generated files. */
const seriesOf = (textOf) =>
  Object.assign({}, ...['indicators.json', 'energy.json', 'trends.json'].map((f) => JSON.parse(textOf(`${GEN}/${f}`) ?? '{}').indicators ?? {}));
const oldSeries = seriesOf((f) => before.get(f) ?? null);
const newSeries = seriesOf(read);

const vite = await createServer({ appType: 'custom', logLevel: 'error', server: { middlewareMode: true, hmr: false } });
const { shownNumber } = await vite.ssrLoadModule('/src/data/ledger.ts');
await vite.close();

/** The new figure written the way the old one was: same prefix, unit, decimals and thousands commas. */
function rewrite(value, n) {
  const unit = /trillion|tn\b/.test(value) ? 1e12 : /billion|bn\b/.test(value) ? 1e9 : /million/.test(value) ? 1e6 : 1;
  return value.replace(/[+−-]?\d[\d,]*(\.\d+)?/, (old, decimals) => {
    const x = n / unit;
    const text = Math.abs(x).toLocaleString('en-US', {
      minimumFractionDigits: decimals ? decimals.length - 1 : 0,
      maximumFractionDigits: decimals ? decimals.length - 1 : 0,
      useGrouping: old.includes(',') || !/\d{4}/.test(old),
    });
    const sign = x < 0 && /[1-9]/.test(text) ? '−' : old.startsWith('+') ? '+' : '';
    return sign + text;
  });
}

/** `value` shows `n`, allowing for the rounding of both. */
const shows = (value, n) => {
  const s = shownNumber(value);
  return !!s && Math.abs(s.n - n) <= s.half * 1.001 + Math.abs(n) * 0.0005;
};

const updated = [];
const newer = [];
const HAND = /indicator: '(\w+)',(\s*)value: '([^'\\]*)',(\s*)year: '(\d{4})'/g;
for (const folder of folders) {
  for (const f of readdirSync(`${COUNTRIES}/${folder}`).filter((f) => f.endsWith('.ts') && !['shared.ts', 'meta.ts'].includes(f))) {
    const file = `${COUNTRIES}/${folder}/${f}`;
    const text = read(file);
    const next = text.replace(HAND, (row, key, gap1, value, gap2, year) => {
      const was = oldSeries[key]?.series[isoOf[folder]]?.at(-1);
      const now = newSeries[key]?.series[isoOf[folder]]?.at(-1);
      if (!was || !now) return row;
      // Copied from the world series: follow it
      if (+year === was[0] && shows(value, was[1])) {
        const fresh = now[0] === was[0] && now[1] === was[1] ? value : rewrite(value, now[1]);
        if (fresh === value && now[0] === +year) return row;
        updated.push(`${folder} ${key}: ${value} (${year}) → ${fresh} (${now[0]})`);
        return `indicator: '${key}',${gap1}value: '${fresh}',${gap2}year: '${now[0]}'`;
      }
      // A national figure: leave it, but say so when the world series has moved past its year
      if (now[0] > +year && now[0] > was[0]) newer.push(`${folder} ${key}: we show ${value} (${year}), the world series now has ${now[0]}`);
      return row;
    });
    if (next !== text) writeFileSync(file, next);
  }
}

const check = node(['scripts/check-ledgers.mjs']);
const gaps = node(['scripts/data-gaps.mjs']);
if (gaps.status !== 0) failed.push('gaps report: could not be written');
const numbers = node(['scripts/check-numbers.mjs']);
if (numbers.status !== 0) failed.push('number check: could not be run');
const undatedGaps = (t) => t?.replace(/on \d{4}-\d{2}-\d{2}/, '');
if (undatedGaps(read('DATA-GAPS.md')) === undatedGaps(before.get('DATA-GAPS.md'))) writeFileSync('DATA-GAPS.md', before.get('DATA-GAPS.md'));

const changed = dataFiles().filter((f) => read(f) !== (before.get(f) ?? null));

const list = (title, items) => (items.length ? `\n## ${title}\n\n${items.map((i) => `- ${i}`).join('\n')}\n` : '');
const report =
  `# Data refresh, ${new Date().toISOString().slice(0, 10)}${args.has('--dry-run') ? ' (dry run)' : ''}\n\n` +
  `${changed.length ? `${changed.length} file(s) changed.` : 'Nothing changed.'} Ledger check: ${check.status === 0 ? 'passed' : 'FAILED'}.\n` +
  list('Failed, old data kept', failed) +
  list('World series', notes) +
  list('Ledger figures updated (re-read their notes, which may quote the old number)', updated) +
  list('National figures to look up again by hand', newer) +
  numbers.stdout +
  (check.status === 0 ? '' : `\n## Ledger check\n\n\`\`\`\n${check.stderr.trim()}\n\`\`\`\n`) +
  '\nNot covered by this command: hand-researched ledger rows and their notes, leaders, companies, laws, photos, ' +
  'dishes, curiosities (trivia.json), social law maps (society.json), and the map pins and war zones.\n';

mkdirSync('.cache', { recursive: true });
writeFileSync(REPORT, report);
if (process.env.GITHUB_STEP_SUMMARY) appendFileSync(process.env.GITHUB_STEP_SUMMARY, report);
console.log(`\n${report}`);

if (args.has('--dry-run')) {
  for (const f of changed) {
    if (before.has(f) && before.get(f) !== null) writeFileSync(f, before.get(f));
    else rmSync(f);
  }
  console.log('Dry run: every file put back.');
}
process.exitCode = check.status !== 0 ? 1 : failed.length ? 2 : 0;
