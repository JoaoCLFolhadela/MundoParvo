import { latest, valueAt, type Indicator, type IndicatorData, type Point, type Unit } from './indicators';
import raw from './trivia.json';
import warList from './warList.json';

/**
 * Curiosity layers for God mode: Nobel laureates, Eurovision and Olympic medals, plus the Parvo
 * category's silly stats (Super Bowls, chocolate, drinks, sheep, McDonald's, time zones, islands,
 * public holidays), the Faith tab's patron saints, and the Military tab's wars (counted here from warList.json).
 * Snapshot in trivia.json (gathered by hand from the sources it names). Most have a "per capita"
 * twin, made here from the latest World Bank population.
 */
export type TriviaKey =
  | 'alcohol' | 'rail' | 'motorways' | 'elevation' | 'unicorns' | 'bigCompanies' | 'wealthMedian' | 'wealthMean' | 'nuclearTests'
  | 'nobel' | 'chocolate' | 'eurovision' | 'nfl' | 'olympics'
  | 'beer' | 'wine' | 'spirits' | 'coffee' | 'tea' | 'milk' | 'sheep' | 'mcdonalds' | 'timezones' | 'islands' | 'holidays' | 'saints' | 'religiosity'
  | 'wars' | 'warsStarted' | 'warsWon' | 'warsLost';
export type Confidence = 'official' | 'computed' | 'estimate';

interface Snapshot {
  source: { name: string; url: string };
  year: number;
  confidence: Confidence;
  note: string;
  values: Record<string, number>;
  /** Countries whose figure is from another year than `year` */
  years?: Record<string, number>;
  /** The share of each country aged 15 and over, where the figure is per adult rather than per head */
  adults?: Record<string, number>;
  /** Other providers behind some of the figures */
  more?: { name: string; url: string }[];
  /** What each country's count is made of, named on the hover card (patron saints) */
  names?: Record<string, string[]>;
}

interface TriviaDef {
  label: string;
  unit: Unit;
  /** Left out when "per capita" means nothing (time zones), which hides the checkbox */
  perCapitaLabel?: string;
  perCapitaUnit?: Unit;
  /** Per capita is per this many people: a million by default, 1 for "sheep per capita" */
  perPeople?: number;
  /** Countries missing from the list truly have none (no medals, no wins), rather than no data */
  absentIsNone: boolean;
  /** The snapshot holds an amount per capita (kg, litres), so the total is that times the population */
  storedPerPerson?: boolean;
}

export const TRIVIA: Record<TriviaKey, TriviaDef> = {
  alcohol: { label: 'Alcohol drunk per year', unit: 'litres', perCapitaLabel: 'Alcohol drunk per adult, per year', perCapitaUnit: 'alcoholPerAdult', absentIsNone: false, storedPerPerson: true },
  rail: { label: 'Railway length', unit: 'km', perCapitaLabel: 'Railway per million people', perCapitaUnit: 'kmPerMillion', absentIsNone: false },
  motorways: { label: 'Motorway length', unit: 'km', perCapitaLabel: 'Motorway per million people', perCapitaUnit: 'kmPerMillion', absentIsNone: false },
  elevation: { label: 'Mean elevation', unit: 'm', absentIsNone: false },
  unicorns: { label: 'Start-ups that reached $1 bn', unit: 'count', perCapitaLabel: '$1 bn start-ups per million people', perCapitaUnit: 'perMillion', absentIsNone: true },
  bigCompanies: { label: 'Companies worth over $10 bn', unit: 'count', perCapitaLabel: '$10 bn companies per million people', perCapitaUnit: 'perMillion', absentIsNone: true },
  wealthMedian: { label: 'Median wealth per adult', unit: 'eur', absentIsNone: false },
  wealthMean: { label: 'Mean wealth per adult', unit: 'eur', absentIsNone: false },
  nuclearTests: { label: 'Nuclear tests', unit: 'count', absentIsNone: true },
  nobel: { label: 'Nobel laureates', unit: 'count', perCapitaLabel: 'Nobel laureates per million people', perCapitaUnit: 'perMillion', absentIsNone: true },
  chocolate: { label: 'Chocolate eaten per year', unit: 'tonnes', perCapitaLabel: 'Chocolate eaten per capita, per year', perCapitaUnit: 'kgPerPerson', absentIsNone: false, storedPerPerson: true },
  eurovision: { label: 'Eurovision wins', unit: 'count', perCapitaLabel: 'Eurovision wins per million people', perCapitaUnit: 'perMillion', absentIsNone: true },
  nfl: { label: 'Super Bowl wins', unit: 'count', perCapitaLabel: 'Super Bowl wins per million people', perCapitaUnit: 'perMillion', absentIsNone: true },
  olympics: { label: 'Olympic medals', unit: 'count', perCapitaLabel: 'Olympic medals per million people', perCapitaUnit: 'perMillion', absentIsNone: true },
  beer: { label: 'Beer drunk per year', unit: 'litres', perCapitaLabel: 'Beer drunk per capita, per year', perCapitaUnit: 'litresPerPerson', absentIsNone: false, storedPerPerson: true },
  wine: { label: 'Wine drunk per year', unit: 'litres', perCapitaLabel: 'Wine drunk per adult, per year', perCapitaUnit: 'litresPerAdult', absentIsNone: false, storedPerPerson: true },
  spirits: { label: 'Alcohol drunk as spirits per year', unit: 'litres', perCapitaLabel: 'Alcohol from spirits per adult, per year', perCapitaUnit: 'alcoholPerAdult', absentIsNone: false, storedPerPerson: true },
  coffee: { label: 'Coffee drunk per year', unit: 'tonnes', perCapitaLabel: 'Coffee drunk per capita, per year', perCapitaUnit: 'kgFine', absentIsNone: false, storedPerPerson: true },
  tea: { label: 'Tea drunk per year', unit: 'tonnes', perCapitaLabel: 'Tea drunk per capita, per year', perCapitaUnit: 'kgFine', absentIsNone: false, storedPerPerson: true },
  milk: { label: 'Milk and dairy per year', unit: 'tonnes', perCapitaLabel: 'Milk and dairy per capita, per year', perCapitaUnit: 'kgPerPerson', absentIsNone: false, storedPerPerson: true },
  sheep: { label: 'Sheep', unit: 'count', perCapitaLabel: 'Sheep per capita', perCapitaUnit: 'perPerson', perPeople: 1, absentIsNone: false },
  mcdonalds: { label: "McDonald's restaurants", unit: 'count', perCapitaLabel: "McDonald's per million people", perCapitaUnit: 'perMillion', absentIsNone: true },
  timezones: { label: 'Time zone count', unit: 'count', absentIsNone: false },
  religiosity: { label: 'Say religion is important in their life', unit: 'pct', absentIsNone: false },
  islands: { label: 'Islands', unit: 'count', perCapitaLabel: 'Islands per million people', perCapitaUnit: 'perMillion', absentIsNone: false },
  holidays: { label: 'Public holidays a year', unit: 'count', absentIsNone: false },
  saints: { label: 'Patron saints', unit: 'count', absentIsNone: false },
  wars: { label: 'Wars fought', unit: 'count', absentIsNone: true },
  warsStarted: { label: 'Wars started', unit: 'count', absentIsNone: true },
  warsWon: { label: 'Wars won', unit: 'count', absentIsNone: true },
  warsLost: { label: 'Wars lost', unit: 'count', absentIsNone: true },
};

/**
 * Our own list of wars between states since 1816 with about 1,000 or more killed in battle, compiled war by war
 * from Wikipedia. `states` sent forces (not a handful of advisers or pilots); `started` struck first; a draw or an unfinished war is in neither
 * `won` nor `lost`. Prussia counts as Germany, the Ottoman Empire as Turkey, the USSR as Russia and Yugoslavia
 * as Serbia; states that are gone (Austria-Hungary, South Vietnam…) count for nobody.
 */
function warCount(list: 'states' | 'started' | 'won' | 'lost'): Snapshot {
  const values: Record<string, number> = {};
  for (const war of warList) for (const iso of war[list]) values[iso] = (values[iso] ?? 0) + 1;
  const source = { name: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Lists_of_wars' };
  return { source, year: 2026, confidence: 'computed', note: 'Wars between states since 1816', values };
}

const SNAPSHOTS = {
  ...raw,
  wars: warCount('states'),
  warsStarted: warCount('started'),
  warsWon: warCount('won'),
  warsLost: warCount('lost'),
} as unknown as Record<TriviaKey, Snapshot>;
export const isTrivia = (k: string): k is TriviaKey => k in TRIVIA;
export const triviaSnapshot = (k: TriviaKey) => SNAPSHOTS[k];
/** The names behind a country's count on a layer that keeps them (patron saints), if any. */
export const triviaNames = (k: string, iso: string) => (isTrivia(k) ? SNAPSHOTS[k].names?.[iso] : undefined);

/** World indicator layers that switch between a total and a per capita figure: the indicator behind each. */
const TWINS: Record<string, { total: string; perCapita: string }> = {
  gdp: { total: 'gdp', perCapita: 'gdpPerCapita' },
  power: { total: 'power', perCapita: 'powerPerPerson' },
  // The World Bank gives CO2 a head; the total is made here (see co2Total)
  co2: { total: 'co2Total', perCapita: 'co2' },
  // Meat comes a head and tourists as a count; the other figure of each is made here
  meat: { total: 'meatTotal', perCapita: 'meat' },
  tourists: { total: 'tourists', perCapita: 'touristsPerPerson' },
};

/**
 * World indicator layers measured in % of GDP, which switch to money: in all, or per capita.
 * Both are the share times that year's GDP (or GDP per capita).
 */
const SHARES = new Set(['military', 'health', 'education', 'debt']);
/** Money layers held as a sum, which also switch to per capita and % of GDP. */
const SUMS = new Set(['tourismRevenue']);
export const isShare = (k: string) => SHARES.has(k);
const MONEY = { Total: 'gdp', PerPerson: 'gdpPerCapita' } as const;

/** Indicators made from two others rather than downloaded: CO2 in all, and the money behind a share of GDP. */
function derived(data: IndicatorData, key: string): Indicator | undefined {
  // CO2: tonnes a head times that year's population
  if (key === 'co2Total') {
    const co2 = combine(data, 'co2', 'population', (perHead, people) => perHead * people);
    return co2 && { ...co2, label: 'CO2 emissions', unit: 'tonnes' };
  }
  // Meat: kilos a head make tonnes in all
  if (key === 'meatTotal') {
    const meat = combine(data, 'meat', 'population', (perHead, people) => (perHead * people) / 1000);
    return meat && { ...meat, label: 'Meat eaten', unit: 'tonnes' };
  }
  if (key === 'touristsPerPerson') {
    const tourists = combine(data, 'tourists', 'population', (all, people) => all / people);
    return tourists && { ...tourists, unit: 'perPerson' };
  }
  if (key === 'tourismRevenuePerPerson') {
    const made = combine(data, 'tourismRevenue', 'population', (money, people) => money / people);
    return made && { ...made, label: 'Tourism revenue per capita' };
  }
  if (key === 'tourismRevenueOfGdp') {
    const made = combine(data, 'tourismRevenue', 'gdp', (money, gdp) => (money / gdp) * 100);
    return made && { ...made, unit: 'pctGdp' };
  }
  const [, share, kind] = /^(\w+?)(Total|PerPerson)$/.exec(key) ?? [];
  if (!isShare(share)) return undefined;
  const money = combine(data, share, MONEY[kind as keyof typeof MONEY], (pct, gdp) => (pct / 100) * gdp);
  return money && { ...money, label: `${money.label}${kind === 'PerPerson' ? ' per capita' : ''}`, unit: 'eur' };
}

/** Year-by-year product of two indicators, keeping the first one's name and source. */
function combine(data: IndicatorData, a: string, b: string, of: (a: number, b: number) => number): Indicator | undefined {
  const first = data.indicators[a];
  const second = data.indicators[b];
  if (!first || !second) return undefined;
  const series: Indicator['series'] = {};
  for (const [iso, s] of Object.entries(first.series)) {
    const points = s.flatMap(([year, v]): Point[] => {
      const w = valueAt(second.series[iso], year);
      return w === undefined ? [] : [[year, of(v, w)]];
    });
    if (points.length) series[iso] = points;
  }
  return { ...first, series };
}

/** How an amount is shown: in all, per capita, or as a share of GDP. */
export type View = 'total' | 'perCapita' | 'share' | WarView;

/** The Wars layer switches between these rather than between amounts: the layer behind each. */
export const WAR_VIEWS = { fought: 'wars', started: 'warsStarted', won: 'warsWon', lost: 'warsLost' } as const;
export type WarView = keyof typeof WAR_VIEWS;

/** The views a layer can switch between. None for rates, scores and pictures, which get no switch. */
export function viewsOf(mode: string): View[] {
  if (mode === 'wars') return Object.keys(WAR_VIEWS) as WarView[];
  if (isShare(mode) || SUMS.has(mode)) return ['total', 'perCapita', 'share'];
  if (mode in TWINS) return ['total', 'perCapita'];
  if (mode === 'population') return ['total'];
  // Curiosity counts; the one percentage among them has nothing to switch
  if (!isTrivia(mode) || TRIVIA[mode].unit === 'pct') return [];
  return TRIVIA[mode].perCapitaUnit ? ['total', 'perCapita'] : ['total'];
}

/**
 * The view a layer is on: the one picked, where the layer has it. Otherwise % of GDP for spending and
 * debt, and totals for the rest (per capita when comparing, so size alone doesn't pair them).
 */
export function viewFor(mode: string, picked: View | null, comparing = false): View {
  const views = viewsOf(mode);
  if (picked && views.includes(picked)) return picked;
  if (mode === 'wars') return 'fought';
  // Spending and debt are shares by nature, so they open on % of GDP; a sum of money opens on its total
  if (isShare(mode)) return 'share';
  return comparing && views.includes('perCapita') ? 'perCapita' : 'total';
}

/** A layer key: an indicator, a trivia layer, or a trivia layer per capita ("nobel/pc"). */
export const hasPerCapita = (k: string) => viewsOf(k).includes('perCapita');
export const layerKey = (mode: string, view: View) => {
  if (mode === 'wars') return WAR_VIEWS[view as WarView] ?? mode;
  if (isShare(mode)) return view === 'share' ? mode : `${mode}${view === 'total' ? 'Total' : 'PerPerson'}`;
  if (SUMS.has(mode)) return view === 'share' ? `${mode}OfGdp` : view === 'perCapita' ? `${mode}PerPerson` : mode;
  const twin = TWINS[mode];
  if (twin) return view === 'perCapita' ? twin.perCapita : twin.total;
  return view === 'perCapita' && hasPerCapita(mode) ? `${mode}/pc` : mode;
};

const built = new WeakMap<IndicatorData, Map<string, Indicator>>();

/** The indicator behind a layer key, building trivia layers from the snapshot on first use. */
export function layerIndicator(data: IndicatorData, key: string): Indicator | undefined {
  if (data.indicators[key]) return data.indicators[key];
  const [mode, pc] = key.split('/');
  if (pc && !(isTrivia(mode) && hasPerCapita(mode))) return undefined;
  let cache = built.get(data);
  if (!cache) built.set(data, (cache = new Map()));
  const hit = cache.get(key);
  if (hit) return hit;
  if (!isTrivia(mode)) {
    const made = derived(data, key);
    if (made) cache.set(key, made);
    return made;
  }

  const def = TRIVIA[mode];
  const snap = SNAPSHOTS[mode];
  const pop = (iso: string) => latest(data.indicators.population?.series[iso])?.[1];
  const series: Indicator['series'] = {};
  const put = (iso: string, v: number | undefined) => {
    if (v !== undefined && Number.isFinite(v)) series[iso] = [[snap.years?.[iso] ?? snap.year, v]];
  };
  const isos = def.absentIsNone ? [...new Set([...Object.keys(data.countries), ...Object.keys(snap.values)])] : Object.keys(snap.values);
  for (const iso of isos) {
    const v = snap.values[iso] ?? 0;
    const p = pop(iso);
    // Kilos a head make tonnes in all; litres stay litres
    if (def.storedPerPerson) put(iso, pc ? v : p && (v * p * (snap.adults?.[iso] ?? 1)) / (def.unit === 'tonnes' ? 1000 : 1));
    else put(iso, pc ? (p ? (v / p) * (def.perPeople ?? 1e6) : undefined) : v);
  }
  const ind: Indicator = {
    label: pc ? def.perCapitaLabel! : def.label,
    unit: pc ? def.perCapitaUnit! : def.unit,
    group: 'Curiosities',
    source: snap.source,
    series,
  };
  cache.set(key, ind);
  return ind;
}
