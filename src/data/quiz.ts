import { countries, loadCountry } from './index';
import { latest, loadIndicators, type IndicatorData, type IndicatorKey, type Unit } from './indicators';
import { NUMERIC_TO_ISO3 } from './isoNumeric';
import { regionOf } from './quizMaps';
import type { CountryProfile } from './types';

/**
 * Quiz questions, made from the app's own data so they update with it (nothing from outside).
 * A question's `id` says what it tests: answering it right counts towards rank only once.
 */
export const ROUND = 10;
export const SECONDS = 8;
/** Longer for the map, where finding a small country means zooming in first */
export const MAP_SECONDS = 12;

interface Base {
  id: string;
  text: string;
}
export interface ChoiceQuestion extends Base {
  kind: 'choice';
  options: string[];
  answer: string;
  /** The numbers behind a comparison, shown once it is answered */
  figures?: { unit: Unit; of: Record<string, number> };
  picture?: { src: string; name: string; credit?: string };
}
export interface MapQuestion extends Base {
  kind: 'map';
  /** ISO 3166-1 numeric id of the country to tap */
  target: string;
}
export type Question = ChoiceQuestion | MapQuestion;

/** Too small to hit with a thumb even zoomed in, or (Russia) too big to miss */
const NOT_ON_MAP = new Set(['643', '020', '438', '492', '674', '336']);

/** Handwritten ones, each resting on a line of that country's facts.ts */
const FUN: [country: string, text: string][] = [
  ['620', 'Which country produces about half of the world’s cork?'],
  ['620', 'Which country is home to the oldest operating bookshop in the world?'],
  ['352', 'Which country’s parliament, founded in 930, is the oldest still sitting?'],
  ['352', 'Which NATO founding member has no army?'],
  ['756', 'Which country has no capital in law, only a “federal city”?'],
  ['528', 'Which country was first to allow same-sex marriage?'],
  ['752', 'Which country has not been at war since 1814?'],
  ['040', 'Which country has the oldest zoo in the world?'],
  ['246', 'Which country was first in Europe to give women the vote?'],
  ['616', 'In which of these countries was Copernicus born?'],
  ['380', 'Which country has the most UNESCO World Heritage sites?'],
  ['300', 'Which country held the first modern Olympic Games?'],
];

const COMPARE: { key: IndicatorKey; text: string; clear: (first: number, second: number) => boolean }[] = [
  { key: 'population', text: 'Which of these has the most people?', clear: (a, b) => a >= b * 1.3 },
  { key: 'area', text: 'Which of these is the largest by area?', clear: (a, b) => a >= b * 1.3 },
  { key: 'gdpPerCapita', text: 'Which of these has the highest GDP per capita?', clear: (a, b) => a >= b * 1.3 },
  { key: 'lifeExpectancy', text: 'Where do people live longest?', clear: (a, b) => a - b >= 3 },
];

/** The World Bank's formal names, said the everyday way */
const PLAIN: Record<string, string> = {
  COD: 'DR Congo', COG: 'Republic of the Congo', EGY: 'Egypt', IRN: 'Iran', KOR: 'South Korea', PRK: 'North Korea',
  RUS: 'Russia', VEN: 'Venezuela', YEM: 'Yemen', SYR: 'Syria', GMB: 'Gambia', BHS: 'Bahamas', KGZ: 'Kyrgyzstan',
  LAO: 'Laos', SVK: 'Slovakia', HKG: 'Hong Kong', MAC: 'Macau', FSM: 'Micronesia', SOM: 'Somalia', CIV: 'Ivory Coast',
  VNM: 'Vietnam', TUR: 'Turkey', CZE: 'Czechia', PSE: 'Palestine', PRI: 'Puerto Rico',
};

function shuffle<T>(list: readonly T[]): T[] {
  const a = [...list];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/** A question is held back until this many others have been asked: four rounds */
const HOLD = 4 * ROUND;

export interface History {
  correct: string[];
  asked: string[];
}

/**
 * How ready a question is to be asked, lowest first: one missed some rounds ago (to be learnt),
 * then one never asked, then one already answered right, and last anything asked lately.
 */
function ranker({ correct, asked }: History) {
  const right = new Set(correct);
  const at = new Map(asked.map((id, i) => [id, i]));
  return (id: string) => {
    const i = at.get(id);
    const ago = i === undefined ? Infinity : asked.length - i;
    // Among the lately asked, the longest ago first, for when a pool runs out
    if (ago <= HOLD) return 3 + (HOLD - ago) / HOLD;
    if (right.has(id)) return 2;
    return i === undefined ? 1 : 0;
  };
}
type Rank = ReturnType<typeof ranker>;

const readyFirst = <T>(list: T[], id: (x: T) => string, rank: Rank) =>
  shuffle(list).sort((a, b) => rank(id(a)) - rank(id(b)));

const choice = (id: string, text: string, answer: string, others: string[]): ChoiceQuestion => ({
  kind: 'choice', id, text, answer, options: shuffle([answer, ...shuffle(others).slice(0, 3)]),
});

function capitals(rank: Rank, n: number): Question[] {
  const all = Object.values(countries);
  return readyFirst(all, (c) => `capital:${c.id}`, rank).slice(0, n).map((c) => {
    const others = all.filter((o) => o.id !== c.id);
    return Math.random() < 0.5
      ? choice(`capital:${c.id}`, `What is the capital of ${c.name}?`, c.capital, others.map((o) => o.capital))
      : choice(`capital:${c.id}`, `${c.capital} is the capital of which country?`, c.name, others.map((o) => o.name));
  });
}

function compare(data: IndicatorData, rank: Rank, n: number): Question[] {
  const onMap = new Set(Object.values(NUMERIC_TO_ISO3));
  // Countries of at least a million people: nobody is asked to size up Tuvalu
  const pool = Object.keys(data.countries).filter(
    (iso) => onMap.has(iso) && (latest(data.indicators.population?.series[iso])?.[1] ?? 0) >= 1e6,
  );
  const name = (iso: string) => PLAIN[iso] ?? data.countries[iso].split(',')[0];
  const out: Question[] = [];
  const used = new Set<string>();
  const kinds = shuffle(COMPARE);
  for (let tries = 0; out.length < n && tries < 400; tries++) {
    const q = kinds[out.length % kinds.length];
    const series = data.indicators[q.key]?.series;
    if (!series) continue;
    const newest = Math.max(...Object.values(series).map((s) => latest(s)?.[0] ?? 0));
    const four = shuffle(pool)
      .map((iso) => ({ iso, p: latest(series[iso]) }))
      // Old figures would set one decade against another
      .filter((x) => x.p && x.p[0] >= newest - 3)
      .slice(0, 4)
      .sort((a, b) => b.p![1] - a.p![1]);
    if (four.length < 4 || !q.clear(four[0].p![1], four[1].p![1])) continue;
    const id = `most:${q.key}:${four[0].iso}`;
    // Settle for a known or lately asked one only when others are hard to find
    if (used.has(id) || (rank(id) >= 2 && tries < 200)) continue;
    used.add(id);
    out.push({
      ...choice(id, q.text, name(four[0].iso), four.slice(1).map((x) => name(x.iso))),
      figures: { unit: data.indicators[q.key].unit, of: Object.fromEntries(four.map((x) => [name(x.iso), x.p![1]])) },
    });
  }
  return out;
}

/** Names that give the answer away ("Irish stew") are never asked */
const TELLS = /alban|austri|wiener|belaru|belgi|bosni|bulgari|croat|cypr|czech|danish|denmark|eston|finnish|finland|french|france|german|greek|greece|hungar|iceland|irish|ireland|ital|latvia|lithuan|luxemb|malt(a|ese)|moldov|montenegr|dutch|netherland|macedon|norw|polish|poland|portug|romania|russia|serbia|slovak|sloven|spanish|spain|swed|swiss|switzerland|ukrain|brit|english|england|scot|welsh|wales|americ|united states|canad|mexic|brazil|brasil|chin(a|ese)|peking|japan|austral|argentin|korea|india|indonesi|saudi|arabia|africa|turk/i;

type Pictured = { name: string; image: string; credit?: string };
const PICTURES: { tag: string; text: string; of: (c: CountryProfile) => Pictured[] }[] = [
  {
    tag: 'dish',
    text: 'Which country is this dish from?',
    of: (c) => c.culture.gastronomy.dishes.filter((d) => d.image).map((d) => ({ name: d.name, image: d.image!, credit: d.imageCredit })),
  },
  {
    tag: 'site',
    text: 'Which country is this World Heritage site in?',
    of: (c) => (c.culture.heritage?.sites ?? []).map((s) => ({ name: s.name, image: s.image, credit: s.imageCredit })),
  },
];

const fair = (list: Pictured[]) => list.filter((p) => !TELLS.test(p.name));

async function pictures(rank: Rank, asked: string[]): Promise<Question[]> {
  const out: Question[] = [];
  const used = new Set<string>();
  for (const kind of PICTURES) {
    // The home of a missed picture that is due again is fetched along with a random few
    const missed = shuffle(asked.filter((id) => id.startsWith(`${kind.tag}:`) && rank(id) === 0))[0]?.split(':')[1];
    const ids = [...new Set([...(missed && countries[missed] ? [missed] : []), ...shuffle(Object.keys(countries))])];
    // Only the few ledgers a question needs are fetched
    const picked = (await Promise.all(ids.slice(0, 7).map((id) => loadCountry(id).catch(() => null))))
      .filter((c): c is CountryProfile => !!c && !used.has(c.id));
    const all = picked.flatMap((home) => fair(kind.of(home)).map((item) => ({ home, item })));
    const id = (x: (typeof all)[number]) => `${kind.tag}:${x.home.id}:${x.item.name}`;
    const best = readyFirst(all, id, rank)[0];
    if (!best) continue;
    const { home, item } = best;
    // A dish or site two countries share would have two right answers
    const others = picked.filter((c) => c !== home && !kind.of(c).some((p) => p.name === item.name));
    if (others.length < 3) continue;
    used.add(home.id);
    out.push({
      ...choice(`${kind.tag}:${home.id}:${item.name}`, kind.text, home.name, others.map((c) => c.name)),
      picture: { src: item.image, name: item.name, credit: item.credit },
    });
  }
  return out;
}

function onMap(rank: Rank, n: number): Question[] {
  const pool = Object.values(countries).filter((c) => !NOT_ON_MAP.has(c.id) && regionOf(c.id));
  return readyFirst(pool, (c) => `map:${c.id}`, rank)
    .slice(0, n)
    .map((c) => ({ kind: 'map', id: `map:${c.id}`, text: `Tap ${c.name} on the map`, target: c.id }));
}

function fun(rank: Rank, n: number): Question[] {
  const all = Object.values(countries);
  return readyFirst(FUN.filter(([id]) => countries[id]).map((f) => ({ f, id: `fun:${f[1]}` })), (x) => x.id, rank)
    .slice(0, n)
    .map(({ f: [home, text], id }) =>
      choice(id, text, countries[home].name, all.filter((c) => c.id !== home).map((c) => c.name)));
}

/** How long a round waits for a download before it starts without it */
const PATIENCE = 4000;

/** What was asked for, or `otherwise` if it fails or takes too long (a stalled download never does either) */
const inTime = <T>(wanted: Promise<T>, otherwise: T) =>
  new Promise<T>((done) => {
    const t = setTimeout(done, PATIENCE, otherwise);
    wanted.catch(() => otherwise).then((v) => {
      clearTimeout(t);
      done(v);
    });
  });

/** One round, mixed. Capitals fill in for anything that could not be made (say, offline). */
export async function makeRound(history: History): Promise<Question[]> {
  const rank = ranker(history);
  const [data, pics] = await Promise.all([inTime(loadIndicators(), null), inTime(pictures(rank, history.asked), [])]);
  const made = [...pics, ...(data ? compare(data, rank, 3) : []), ...onMap(rank, 2), ...fun(rank, 2)];
  return shuffle([...made, ...capitals(rank, ROUND - made.length)]);
}
