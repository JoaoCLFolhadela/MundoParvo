#!/usr/bin/env node
// Religious make-up of every country in 2020, from the Pew Research Center's 2025 report
// "Religious Composition by Country, 2010-2020", as tabled on Wikipedia's "Religions by country".
// Writes src/data/generated/religion.json: ISO3 → share of people in each group (0–100).
// Run with: npm run religion   (behind an HTTPS proxy: NODE_USE_ENV_PROXY=1 npm run religion)
import { readFile, writeFile } from 'node:fs/promises';

const PAGE = 'Religions_by_country';
const API = `https://en.wikipedia.org/w/api.php?action=parse&page=${PAGE}&prop=wikitext&format=json&formatversion=2`;
const OUT = new URL('../src/data/generated/religion.json', import.meta.url);
const INDICATORS = new URL('../src/data/generated/indicators.json', import.meta.url);

/** Column order of Pew's table. Keep in step with RELIGIONS in src/data/religion.ts. */
const GROUPS = ['christian', 'muslim', 'unaffiliated', 'hindu', 'buddhist', 'other', 'jewish'];

/** Pew / Wikipedia names that differ from the World Bank's, or places the World Bank leaves out. */
const ALIAS = {
  'Bahamas': 'BHS', 'Brunei': 'BRN', 'Cape Verde': 'CPV', 'Democratic Republic of the Congo': 'COD',
  'Republic of the Congo': 'COG', 'Egypt': 'EGY', 'Gambia': 'GMB', 'Hong Kong': 'HKG', 'Iran': 'IRN',
  'Ivory Coast': 'CIV', "Côte d'Ivoire": 'CIV', 'Kyrgyzstan': 'KGZ', 'Laos': 'LAO', 'Macau': 'MAC', 'Macao': 'MAC',
  'Micronesia': 'FSM', 'Federated States of Micronesia': 'FSM', 'North Korea': 'PRK', 'South Korea': 'KOR',
  'Palestinian territories': 'PSE', 'Russia': 'RUS', 'Saint Kitts and Nevis': 'KNA', 'Saint Lucia': 'LCA',
  'Saint Vincent and the Grenadines': 'VCT', 'Slovakia': 'SVK', 'Syria': 'SYR', 'Taiwan': 'TWN',
  'Turkey': 'TUR', 'Venezuela': 'VEN', 'Vietnam': 'VNM', 'Yemen': 'YEM', 'Czech Republic': 'CZE', 'Czechia': 'CZE',
  'East Timor': 'TLS', 'Timor-Leste': 'TLS', 'Western Sahara': 'ESH', 'Reunion': 'REU', 'Réunion': 'REU',
  'Mayotte': 'MYT', 'Martinique': 'MTQ', 'Guadeloupe': 'GLP', 'French Guiana': 'GUF', 'Eswatini': 'SWZ',
  'Swaziland': 'SWZ', 'Burma': 'MMR', 'Myanmar': 'MMR', 'Sao Tome and Principe': 'STP', 'São Tomé and Príncipe': 'STP',
  'Curacao': 'CUW', 'Curaçao': 'CUW', 'Sint Maarten': 'SXM', 'Saint Martin': 'MAF', 'Vatican City': 'VAT',
  'Falkland Islands': 'FLK', 'Cook Islands': 'COK', 'Niue': 'NIU', 'Tokelau': 'TKL', 'Wallis and Futuna': 'WLF',
  'Saint Pierre and Miquelon': 'SPM', 'Anguilla': 'AIA', 'Montserrat': 'MSR', 'Saint Helena': 'SHN',
  'Kosovo': 'XKX', 'Puerto Rico': 'PRI', 'Somalia': 'SOM', 'United States Virgin Islands': 'VIR', 'U.S. Virgin Islands': 'VIR', 'Turkey (Türkiye)': 'TUR',
};

const res = await fetch(API, { headers: { 'User-Agent': 'MundoParvo data script (open-source atlas)' } });
if (!res.ok) throw new Error(`${res.status} ${API}`);
const text = (await res.json()).parse.wikitext;
const start = text.indexOf('== 2020 Pew Research');
if (start < 0) throw new Error('Pew table not found on the page');
const table = text.slice(start, text.indexOf('|}', start));

const wb = JSON.parse(await readFile(INDICATORS, 'utf8')).countries;
const byName = Object.fromEntries(Object.entries(wb).map(([iso, name]) => [name, iso]));

/** "92,770,000" → number; "<10K" → 0 (too few to show) */
const num = (s) => (s.includes('<') ? 0 : Number(s.replace(/[^0-9]/g, '')));

const out = {};
const missed = [];
for (const row of table.split('\n|-').slice(1)) {
  const cells = row.split('\n').map((l) => l.trim()).filter((l) => l.startsWith('|') || l.startsWith('!')).map((l) => l.slice(1).trim());
  if (cells.length < 9) continue;
  // "{{Flag icon|Portugal}} [[Portugal]]" or "[[Palestine|Palestinian territories]]" → display name
  const link = cells[0].match(/\[\[([^\]|]+)(?:\|([^\]]+))?\]\]/);
  if (!link) continue; // world and regional totals
  const name = (link[2] ?? link[1]).trim();
  const iso = ALIAS[name] ?? byName[name] ?? byName[link[1].trim()];
  if (!iso) {
    missed.push(name);
    continue;
  }
  const counts = cells.slice(1, 8).map(num);
  const total = num(cells[8]) || counts.reduce((a, b) => a + b, 0);
  if (!total) continue;
  out[iso] = Object.fromEntries(GROUPS.map((g, i) => [g, Math.round((counts[i] / total) * 1000) / 10]));
}

await writeFile(
  OUT,
  JSON.stringify({
    year: 2020,
    source: { name: 'Pew Research Center, Religious Composition by Country 2010–2020 (2025)', url: 'https://www.pewresearch.org/religion/feature/religious-composition-by-country-2010-2020/' },
    countries: out,
  }),
);
console.log(`Wrote ${Object.keys(out).length} countries to ${OUT.pathname}`);
if (missed.length) console.log(`No ISO code for: ${missed.join(', ')}`);
