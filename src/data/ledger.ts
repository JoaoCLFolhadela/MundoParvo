import { latest, type IndicatorData, type IndicatorKey } from './indicators';
import { formatKm2, isLandlocked, type SeaZones } from './eez';
import { ledgerStats } from './ledgerStats';
import type { Company, CountryProfile, StatSection } from './types';
import { signatureDrink } from './types';

/**
 * The ledger template: the rows every charted country must fill, in this order.
 * Add a row here first, then fill it for every country; `npm run check` (run
 * before every build) fails if any country is missing a row or has an extra one.
 * Country-specific detail belongs in a row's `note`, not in a new row.
 */
interface SectionTemplate {
  title: string;
  stats: string[];
  bars?: string[];
  /** Exact number of list items (e.g. the five largest foreign groups) */
  items?: number;
  companies?: number;
}

export const LEDGER = {
  economy: [
    {
      title: 'Treasury',
      stats: [
        // World-ranked rows first, then the unranked ones (public finances flow into them)
        'GDP', 'GDP per capita', 'GDP growth', 'Unemployment', 'Inflation', 'Exports',
        'Public debt', 'Budget balance', 'Credit rating', 'Currency',
      ],
    },
    {
      title: 'Spending',
      stats: ['Military spending', 'Education spending', 'Health spending'],
    },
    {
      title: 'Industry & trade',
      stats: [],
      bars: ['What it makes', 'What it exports'],
    },
    {
      title: 'Energy',
      stats: [
        'Power produced', 'Power per capita', 'Renewable electricity', 'Energy use per capita', 'CO2 per capita',
        'Top power source', 'Nuclear reactors', 'Power imports',
      ],
      bars: ['Where power comes from'],
    },
    {
      title: 'Great companies',
      stats: ['Top 5 firms', 'Large firms'],
      bars: ['Who makes the business economy'],
      companies: 5,
    },
  ],
  population: [
    {
      title: 'Census',
      stats: ['Population', 'Births minus deaths', 'Net migration', 'Median age'],
      bars: ['Age structure'],
    },
    {
      title: 'Standard of living',
      stats: ['Human Development Index', 'Life expectancy', 'Minimum wage', 'Monthly pay', 'At risk of poverty'],
    },
    {
      title: 'Safety & fairness',
      stats: ['Murder rate', 'Rich–poor gap', 'House price rise', 'Corruption'],
    },
    {
      title: 'Peoples',
      stats: ['Foreign residents', 'Born abroad', 'Largest foreign group'],
      bars: ['Residents by citizenship', 'Religion'],
      items: 5,
    },
  ],
  geography: [
    {
      title: 'Territory',
      stats: ['Area', 'Neighbours', 'Land border', 'Coastline', 'Sea zone', 'Highest point', 'Lowest point', 'Longest river'],
    },
    {
      title: 'Climate',
      stats: ['Type', 'Mean temperature', 'Rainfall', 'Record high', 'Record low', 'Main hazard'],
    },
    { title: 'Terrain', stats: ['Mean elevation'], items: 6 },
    {
      title: 'Land & resources',
      stats: ['Forest cover', 'Commonest tree', 'Agricultural land', 'Protected land'],
      items: 6,
    },
  ],
  customs: { title: 'Customs', stats: ['Languages', 'National day', 'UNESCO World Heritage sites'] },
  laws: [
    'Same-sex marriage', 'Abortion', "Women's rights", 'Gender self-identification', 'Assisted dying',
    'Drug possession', 'Face coverings', 'Citizenship', 'Family reunification', 'Death penalty',
  ],
  temperament: ['powerDistance', 'individualism', 'achievement', 'uncertainty', 'longTerm', 'indulgence', 'trust'],
  /** Gastronomy: one dish per course, in this order */
  courses: ['starter', 'main', 'dessert'],
  /** Traditional dress: exactly this many */
  dress: 3,
  /** Chronicle: at most this many steps */
  maxHistory: 8,
  /** Minimum list lengths */
  min: { landscapes: 6, heritageSites: 6, music: 5, history: 6, traits: 5, ideas: 5, powerHolders: 4, parties: 4, facts: 30 },
} satisfies {
  economy: SectionTemplate[];
  population: SectionTemplate[];
  geography: SectionTemplate[];
  customs: SectionTemplate;
  laws: string[];
  temperament: string[];
  courses: string[];
  dress: number;
  maxHistory: number;
  min: Record<string, number>;
};

const same = (a: string[], b: string[]) => a.length === b.length && a.every((x, i) => x === b[i]);

function checkSections(where: string, got: StatSection[], want: SectionTemplate[], out: string[]) {
  const titles = got.map((s) => s.title);
  if (!same(titles, want.map((s) => s.title))) out.push(`${where}: sections are [${titles.join(', ')}], expected [${want.map((s) => s.title).join(', ')}]`);
  for (const t of want) {
    const s = got.find((x) => x.title === t.title);
    if (s) checkSection(`${where} › ${t.title}`, s, t, out);
  }
}

/**
 * The only words a climate "Type" may use, so countries can be compared. A country lists one to
 * three, the one covering most of it first. The hover note carries the detail and Köppen codes.
 * The list covers every Köppen group, so it also serves countries outside Europe:
 * Tropical rainforest (Af); Tropical monsoon (Am); Tropical savanna (Aw/As); Desert (BW);
 * Semi-arid (BS); Mediterranean (Cs); Subtropical = mild winters, hot humid summers (Cfa/Cwa);
 * Oceanic = mild, no extremes, incl. tropical highlands (Cfb/Cfc/Cwb/Cwc); Continental = inland,
 * cold winters and warm or hot summers (Da/Db, and inland Cfa/Cfb with frosty winters);
 * Subarctic (Dc/Dd); Tundra (ET); Ice cap (EF); Mountain = high ground clearly colder than its
 * surroundings.
 */
export const CLIMATE_TYPES = [
  'Tropical rainforest', 'Tropical monsoon', 'Tropical savanna', 'Desert', 'Semi-arid',
  'Mediterranean', 'Subtropical', 'Oceanic', 'Continental', 'Subarctic', 'Tundra', 'Ice cap', 'Mountain',
];

function checkClimate(sections: StatSection[], out: string[]) {
  const type = sections.find((s) => s.title === 'Climate')?.stats?.find((x) => x.label === 'Type');
  if (!type) return; // a missing row is already reported by checkSections
  const parts = type.value.split(', ');
  if (parts.length > 3 || new Set(parts).size !== parts.length || !parts.every((p) => CLIMATE_TYPES.includes(p))) {
    out.push(`Land › Climate › Type: "${type.value}" must be 1–3 of ${CLIMATE_TYPES.join(', ')}`);
  }
}

/** A company is ranked only by a yearly revenue it has published: never by profit or assets, and never without one. */
const REVENUE = /revenue|sales|turnover|income|premiums|business volume|output/i;
const NOT_REVENUE = /profit|ebitda|net income|assets|quarter|half|\bq[1-4]\b/i;
const UNITS: Record<string, number> = { m: 1e6, bn: 1e9, tn: 1e12 };

function checkCompanies(where: string, companies: Company[], most: number, out: string[]) {
  if (companies.length > most) out.push(`${where}: ${companies.length} companies, at most ${most}`);
  let above = Infinity;
  for (const c of companies) {
    const figure = /^€([\d,.]+) (m|bn|tn)$/.exec(c.figure);
    if (!figure) {
      out.push(`${where} › ${c.name}: "${c.figure}" is not a revenue in euros; a company without one is left out`);
      continue;
    }
    if (!REVENUE.test(c.figureLabel) || NOT_REVENUE.test(c.figureLabel)) out.push(`${where} › ${c.name}: "${c.figureLabel}" is not a yearly revenue`);
    const size = Number(figure[1].replace(/,/g, '')) * UNITS[figure[2]];
    if (size > above) out.push(`${where} › ${c.name}: listed below a company with a smaller revenue`);
    above = size;
  }
}

function checkSection(where: string, s: StatSection, t: SectionTemplate, out: string[]) {
  const labels = (s.stats ?? []).map((x) => x.label);
  if (!same(labels, t.stats)) {
    const missing = t.stats.filter((l) => !labels.includes(l));
    const extra = labels.filter((l) => !t.stats.includes(l));
    out.push(`${where}: rows differ${missing.length ? `; missing [${missing.join(', ')}]` : ''}${extra.length ? `; extra [${extra.join(', ')}]` : ''}${!missing.length && !extra.length ? '; order differs' : ''}`);
  }
  const bars = (s.bars ?? []).map((b) => b.title);
  if (!same(bars, t.bars ?? [])) out.push(`${where}: bars are [${bars.join(', ')}], expected [${(t.bars ?? []).join(', ')}]`);
  if ((s.items?.length ?? 0) !== (t.items ?? 0)) out.push(`${where}: ${s.items?.length ?? 0} list items, expected ${t.items ?? 0}`);
  checkCompanies(where, s.companies ?? [], t.companies ?? 0, out);
  for (const x of s.stats ?? []) {
    if (!x.value.trim()) out.push(`${where} › ${x.label}: empty value`);
    if (x.confidence === 'estimate' && !x.source) out.push(`${where} › ${x.label}: an estimate needs a source`);
  }
}

const UNAVAILABLE = new Set([
  'No comparable figure', 'Not published', 'No recent count', 'No official figure', 'Net outflow, not counted',
]);
/** A credit rating is one bare grade ("AA−"): the agency and its rivals' grades belong in the note. */
const RATING = /^(AAA|(AA|A|BBB|BB|B|CCC)[+−]?|CC|C|D|Not rated|No Western rating|No comparable figure)$/;

function checkRating(sections: StatSection[], out: string[]) {
  const value = sections.flatMap((s) => s.stats ?? []).find((s) => s.label === 'Credit rating')?.value;
  if (value && !RATING.test(value)) out.push(`Economy › Credit rating: "${value}" must be one bare grade, with a true minus sign (−)`);
}

/** Every way `c` departs from the ledger template; empty when it matches. */
export function checkLedger(c: CountryProfile): string[] {
  const out: string[] = [];
  const atLeast = (what: string, n: number, min: number) => n < min && out.push(`${what}: ${n}, need at least ${min}`);
  for (const stat of ledgerStats(c)) {
    if (UNAVAILABLE.has(stat.value) && stat.confidence !== 'unavailable') {
      out.push(`${stat.label} must mark a missing figure as unavailable`);
    }
  }
  const L = LEDGER;
  checkSections('Economy', c.economy, L.economy, out);
  checkSections('Population', c.population, L.population, out);
  checkSections('Land', c.geography.sections, L.geography, out);
  checkClimate(c.geography.sections, out);
  checkRating(c.economy, out);
  checkSection('Culture › Customs', c.culture.customs, L.customs, out);

  const p = c.politics;
  const laws = p.laws.map((l) => l.topic);
  if (!same(laws, L.laws)) out.push(`Politics › laws are [${laws.join(', ')}], expected [${L.laws.join(', ')}]`);
  if (!p.systemDefinition) out.push('Politics: no system definition');
  for (const [k, l] of [['Head of state', p.headOfState], ['Head of government', p.headOfGovernment]] as const) {
    if (!l.portrait || !l.bio || !l.wiki) out.push(`Politics › ${k}: needs portrait, bio and wiki link`);
  }
  const { composition, parties, seats } = p.parliament;
  if (composition) {
    // Some elections return fewer than four groups. Require full seat accounting in that case.
    atLeast('Politics › parliamentary groups', parties.length, composition === 'complete' ? 2 : 1);
    if (parties.reduce((sum, party) => sum + party.seats, 0) !== seats) {
      out.push('Politics › parliamentary groups must account for every seat');
    }
  } else {
    atLeast('Politics › parties', parties.length, L.min.parties);
  }
  atLeast('Politics › who holds power', p.power?.holders.length ?? 0, L.min.powerHolders);
  atLeast('Politics › ideas', p.ideas.length, L.min.ideas);

  const cu = c.culture;
  const dims = cu.behaviour.dimensions.map((d) => d.id);
  if (!same(dims, L.temperament)) out.push(`Culture › temperament is [${dims.join(', ')}], expected [${L.temperament.join(', ')}]`);
  for (const d of cu.behaviour.dimensions) if (!d.example) out.push(`Culture › temperament › ${d.name}: no example`);
  if (!cu.heritage) out.push('Culture: no heritage sites');
  else atLeast('Culture › heritage sites', cu.heritage.sites.length, L.min.heritageSites);
  if (!cu.gastronomy.ranking) out.push('Culture › gastronomy: no ranking');
  if (!cu.gastronomy.about) out.push('Culture › gastronomy: no about line');
  if (!signatureDrink(cu)) out.push('Culture › gastronomy: no signature drink');
  const courses = cu.gastronomy.dishes.map((d) => d.course);
  if (!same(courses, L.courses)) out.push(`Culture › dishes are [${courses.join(', ')}], expected [${L.courses.join(', ')}]`);
  for (const d of cu.gastronomy.dishes) if (!d.image) out.push(`Culture › dishes › ${d.name}: no photo`);
  if (cu.dress.length !== L.dress) out.push(`Culture › traditional dress: ${cu.dress.length}, need exactly ${L.dress}`);
  for (const d of cu.dress) if (!d.image) out.push(`Culture › traditional dress › ${d.name}: no photo`);
  atLeast('Culture › music', cu.music.length, L.min.music);
  atLeast('Culture › chronicle', cu.history.length, L.min.history);
  if (cu.history.length > L.maxHistory) out.push(`Culture › chronicle: ${cu.history.length} steps, at most ${L.maxHistory}`);
  atLeast('Culture › traits', cu.behaviour.traits.length, L.min.traits);

  atLeast('Land › landscapes', c.geography.landscapes?.length ?? 0, L.min.landscapes);
  if (!c.geography.climateNormals) out.push('Land: no climate chart');
  atLeast('Fact of the day pool', c.facts.length, L.min.facts);
  return out;
}

/** The number a value shows ("€1.69 trillion" → 1.69e12), and half the step it is rounded to. */
export function shownNumber(value: string): { n: number; half: number } | null {
  const m = value.replace(/−/g, '-').replace(/(\d),(?=\d{3})/g, '$1').match(/-?(\d+)(?:\.(\d+))?/);
  if (!m) return null;
  // The scaffold abbreviates millions only for money. A peak in metres still uses unit 1.
  const unit = /trillion|tn\b/.test(value) ? 1e12
    : /billion|bn\b/.test(value) ? 1e9
    : /million|€[\d,.]+ m$/.test(value) ? 1e6
    : / GWh$/.test(value) ? 1e-3 // power series are in TWh
    : 1;
  const step = m[2] ? 10 ** -m[2].length : 10 ** (m[1].match(/0+$/)?.[0].length ?? 0);
  return { n: Number(m[0]) * unit, half: (step * unit) / 2 };
}

/**
 * Ledger rows that a world series also carries (Trends, map layers, ranks). One number everywhere
 * (CLAUDE.md), so the row must be that series' latest figure: the same number, for the same year.
 */
const SERIES_ROWS: Record<string, IndicatorKey> = {
  GDP: 'gdp', 'GDP per capita': 'gdpPerCapita', 'GDP growth': 'gdpGrowth', Unemployment: 'unemployment', Inflation: 'inflation',
  Exports: 'exports', 'Public debt': 'debt', 'Budget balance': 'budgetBalance', 'Military spending': 'military',
  'Education spending': 'education', 'Health spending': 'health', 'Power produced': 'power', 'Power per capita': 'powerPerPerson',
  'Renewable electricity': 'renewableShare', 'Energy use per capita': 'energyPerPerson', 'CO2 per capita': 'co2',
  'Power imports': 'powerImports', Population: 'population', 'Births minus deaths': 'naturalChange', 'Net migration': 'netMigration', 'Born abroad': 'bornAbroad', 'Median age': 'medianAge',
  'Human Development Index': 'hdi', 'Life expectancy': 'lifeExpectancy', 'Minimum wage': 'minimumWage',
  'At risk of poverty': 'poverty', 'Murder rate': 'murder', 'Rich–poor gap': 'gap', 'House price rise': 'housePrices',
  Corruption: 'cleanGovernment', Area: 'area', 'Mean temperature': 'temperature', Rainfall: 'rain', 'Forest cover': 'forest',
  'Agricultural land': 'farmland', 'Protected land': 'protected',
};

/** Ledger rows that show a different number (or year) from the series the app charts. `data` holds every series. */
export function checkSeries(c: CountryProfile, data: IndicatorData): string[] {
  const out: string[] = [];
  for (const s of ledgerStats(c)) {
    const key = SERIES_ROWS[s.label] ?? s.indicator;
    const last = key && latest(data.indicators[key]?.series[c.iso3]);
    // A source too old for the ledger (scaffold-shared.mjs) says nothing about the country today
    if (!key || !last || s.confidence === 'unavailable') continue;
    const [year, world] = last;
    const use = `use shared['${s.label}']`;
    // A river or peak is written after its name, which may hold digits (K2)
    const shown = shownNumber(key === 'river' || key === 'peak' ? s.value.slice(s.value.lastIndexOf(', ') + 1) : s.value);
    if (!shown || s.indicator !== key) {
      out.push(`${s.label}: the app charts ${world} (${year}), so ${use}`);
      continue;
    }
    // "Net exporter, 3.9% of use" is −3.9 in the series
    // and a river under 1 km is written in metres
    const n = key === 'powerImports' && s.value.startsWith('Net exporter') ? -shown.n : key === 'river' && s.value.endsWith(' m') ? shown.n / 1000 : shown.n;
    // The series figure itself, rounded for the ledger (series keep 4 significant digits)
    if (Math.abs(n - world) > shown.half * 1.001 + Math.abs(world) * 0.0005) out.push(`${s.label}: shows ${s.value}, the chart says ${world} (${year}), so ${use}`);
    // Long-term averages and figures filled from another source carry their own period
    else if (/^\d{4}$/.test(s.year ?? '') && Number(s.year) !== year && !data.indicators[key].fills?.[c.iso3]) out.push(`${s.label}: dated ${s.year}, the chart says ${year}`);
  }
  // The age bar and the "Aged 65 and over" chart
  const over = latest(data.indicators.over65?.series[c.iso3])?.[1];
  const bar = c.population.flatMap((s) => s.bars ?? []).find((b) => b.title === 'Age structure');
  const shown = bar?.segments.find((s) => s.label === '65+')?.value;
  if (over !== undefined && shown !== undefined && Math.abs(shown - over) > 0.06) out.push(`Age structure: 65+ is ${shown}%, the chart says ${over}%, so use sharedCharts['Age structure']`);
  return out;
}

/** The Sea zone row and the pill under the country's name must give the same figure (from eez.json). */
export function checkSeaZone(c: CountryProfile, zones: SeaZones): string[] {
  const row = c.geography.sections.flatMap((s) => s.stats ?? []).find((x) => x.label === 'Sea zone');
  const want = isLandlocked(c.iso3) ? 'None' : zones[c.iso3] && formatKm2(zones[c.iso3].km2);
  return row && want && !row.value.startsWith(want) ? [`Sea zone: shows ${row.value}, the pill shows ${want}`] : [];
}
