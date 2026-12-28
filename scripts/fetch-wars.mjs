/**
 * Counts each country's wars from the Correlates of War "Inter-State War Data" (v4.0, 1816-2007) into
 * src/data/wars.json. Download the CSV from correlatesofwar.org first: node scripts/fetch-wars.mjs <file.csv>
 *
 * One row per state per war (more where it changed sides, as Italy did in the Second World War).
 * Initiator 1 = started it; Outcome 1 = won, 2 = lost (draws and unfinished wars are neither).
 *
 * The dataset's own state codes are followed, so a state it treats as continuous counts as one
 * (Prussia in Germany, the Ottoman Empire in Turkey, the Soviet Union in Russia, Yugoslavia in Serbia,
 * Sardinia-Piedmont in Italy). States it codes apart that are gone are counted for nobody.
 */
import { readFileSync, writeFileSync } from 'node:fs';

const ISO = {
  2: 'USA', 20: 'CAN', 40: 'CUB', 41: 'HTI', 42: 'DOM', 70: 'MEX', 90: 'GTM', 91: 'HND', 92: 'SLV', 93: 'NIC',
  100: 'COL', 101: 'VEN', 130: 'ECU', 135: 'PER', 140: 'BRA', 145: 'BOL', 150: 'PRY', 155: 'CHL', 160: 'ARG',
  200: 'GBR', 210: 'NLD', 211: 'BEL', 220: 'FRA', 230: 'ESP', 235: 'PRT', 255: 'DEU', 260: 'DEU', 290: 'POL',
  305: 'AUT', 310: 'HUN', 325: 'ITA', 345: 'SRB', 350: 'GRC', 355: 'BGR', 360: 'ROU', 365: 'RUS', 366: 'EST',
  367: 'LVA', 368: 'LTU', 371: 'ARM', 373: 'AZE', 375: 'FIN', 385: 'NOR', 390: 'DNK', 530: 'ETH', 531: 'ERI',
  500: 'UGA', 510: 'TZA', 540: 'AGO', 600: 'MAR', 620: 'LBY', 630: 'IRN', 640: 'TUR', 645: 'IRQ', 651: 'EGY',
  652: 'SYR', 660: 'LBN', 663: 'JOR', 666: 'ISR', 670: 'SAU', 690: 'KWT', 700: 'AFG', 710: 'CHN', 712: 'MNG',
  713: 'TWN', 731: 'PRK', 732: 'KOR', 740: 'JPN', 750: 'IND', 770: 'PAK', 800: 'THA', 811: 'KHM', 816: 'VNM',
  840: 'PHL', 900: 'AUS', 920: 'NZL', 560: 'ZAF', 344: 'HRV', 346: 'BIH', 352: 'CYP', 483: 'TCD', 490: 'COD',
  520: 'SOM', 694: 'QAT', 696: 'ARE', 698: 'OMN', 812: 'LAO',
};
/** Gone, and not folded into a country of today */
const DEFUNCT = new Set([240, 245, 267, 269, 271, 273, 275, 280, 265, 300, 315, 327, 329, 332, 335, 337, 678, 730, 815, 817]);

/** A CSV line into its fields; war names are quoted when they hold commas. */
const fields = (line) => [...line.matchAll(/("(?:[^"]|"")*"|[^,]*)(,|$)/g)].map((m) => m[1].replace(/^"|"$/g, ''));

const file = process.argv[2];
if (!file) throw new Error('Usage: node scripts/fetch-wars.mjs <Inter-StateWarData_v4.0.csv>');
const [head, ...lines] = readFileSync(file, 'latin1').trim().split(/\r?\n|\r/);
const names = fields(head).map((h) => h.trim().toLowerCase());
const column = (n) => {
  const i = names.indexOf(n);
  if (i < 0) throw new Error(`No "${n}" column`);
  return i;
};
const [war, code, state, initiator, outcome] = ['warnum', 'ccode', 'statename', 'initiator', 'outcome'].map(column);

const kinds = { wars: () => true, warsStarted: (r) => +r[initiator] === 1, warsWon: (r) => +r[outcome] === 1, warsLost: (r) => +r[outcome] === 2 };
const found = Object.fromEntries(Object.keys(kinds).map((k) => [k, {}]));
for (const line of lines) {
  const r = fields(line);
  if (DEFUNCT.has(+r[code])) continue;
  const iso = ISO[+r[code]];
  if (!iso) throw new Error(`State code ${r[code]} (${r[state]}) is in neither list`);
  for (const [k, holds] of Object.entries(kinds)) if (holds(r)) (found[k][iso] ??= new Set()).add(r[war]);
}

const source = { name: 'Correlates of War: Inter-State War Data 4.0 (Sarkees and Wayman, 2010)', url: 'https://correlatesofwar.org/data-sets/cow-war/' };
const out = Object.fromEntries(Object.entries(found).map(([k, by]) => [k, {
  source, year: 2007, confidence: 'official', note: 'Wars between states, 1816-2007',
  values: Object.fromEntries(Object.entries(by).map(([iso, set]) => [iso, set.size]).sort(([a], [b]) => a.localeCompare(b))),
}]));
writeFileSync(new URL('../src/data/wars.json', import.meta.url), `${JSON.stringify(out, null, 1)}\n`);
for (const [k, s] of Object.entries(out)) console.log(k, Object.entries(s.values).sort((a, b) => b[1] - a[1]).slice(0, 8).join('  '));
