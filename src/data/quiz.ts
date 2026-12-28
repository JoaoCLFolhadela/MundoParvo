import { countries, loadCountry } from './index';
import { latest, loadIndicators, type IndicatorData, type IndicatorKey, type Unit } from './indicators';
import { NUMERIC_TO_ISO3 } from './isoNumeric';
import FACTS from './quizFacts.json';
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

/** Easy, medium or hard: a harder question is worth more (`WORTH` in ranks.ts) */
export type Level = 1 | 2 | 3;

interface Base {
  id: string;
  text: string;
  level: Level;
}
export interface ChoiceQuestion extends Base {
  kind: 'choice';
  options: string[];
  answer: string;
  /** The numbers behind a comparison, shown once it is answered */
  figures?: { unit: Unit; of: Record<string, number> };
  /** The same for one whose figures come already written (space) */
  notes?: Record<string, string>;
  /** `whole` shows all of it (a flag, a face) instead of filling the frame */
  picture?: { src: string; name?: string; credit?: string; whole?: boolean };
}
export interface MapQuestion extends Base {
  kind: 'map';
  /** ISO 3166-1 numeric id of the country to tap */
  target: string;
}
export type Question = ChoiceQuestion | MapQuestion;

/** Too small to hit with a thumb even zoomed in, or (Russia) too big to miss */
const NOT_ON_MAP = new Set(['643', '020', '438', '492', '674', '336']);

/**
 * How well known a country is, which sets how hard it is to be asked about: 1 everyone's heard of,
 * 2 most have, and every other one (new ledgers too) 3.
 */
const KNOWN: Record<Level, string> = {
  1: '840 156 250 826 276 380 724 392 076 643 356 124 036 620 300 484',
  2: '032 040 056 100 191 203 208 246 348 352 360 372 528 578 616 642 682 688 710 410 752 756 792 804 170 504 554 566 704 764 818 012 050 152 231 364 404 586 604 608 784 458 702 368 398 862 218 192 214 288 834 158 344 104 180 860 524 144 384 858 400 004 729 800 120 686 320 068 591 188 634 887 760 422 512 414 268 051 031 417 762 434 466 854 562 148 706 894 716 646 600 116 408 496 340 558 332 450 454 324 204',
  3: '',
};
const tier = (id: string): Level => (KNOWN[1].includes(id) ? 1 : KNOWN[2].includes(id) ? 2 : 3);

/** Curiosities: [country, question, level]. Each rests on a line of that country's facts.ts */
const FUN: [country: string, text: string, level: Level][] = [
  ['620', 'Which country produces about half of the world’s cork?', 2],
  ['620', 'Which country is home to the oldest operating bookshop in the world?', 3],
  ['352', 'Which country’s parliament, founded in 930, is the oldest still sitting?', 2],
  ['352', 'Which NATO founding member has no army?', 2],
  ['756', 'Which country has no capital in law, only a “federal city”?', 2],
  ['528', 'Which country was first to allow same-sex marriage?', 2],
  ['752', 'Which country has not been at war since 1814?', 3],
  ['040', 'Which country has the oldest zoo in the world?', 3],
  ['246', 'Which country was first in Europe to give women the vote?', 3],
  ['616', 'In which of these countries was Copernicus born?', 2],
  ['380', 'Which country has the most UNESCO World Heritage sites?', 2],
  ['300', 'Which country held the first modern Olympic Games?', 1],
  ...FACTS.map((f): [string, string, Level] => [f.c, f.q, f.level as Level]),
];

const COMPARE: { key: IndicatorKey; text: string; clear: (first: number, second: number) => boolean }[] = [
  { key: 'population', text: 'Which of these has the most people?', clear: (a, b) => a >= b * 1.3 },
  { key: 'area', text: 'Which of these is the largest by area?', clear: (a, b) => a >= b * 1.3 },
  { key: 'gdpPerCapita', text: 'Which of these has the highest GDP per capita?', clear: (a, b) => a >= b * 1.3 },
  // Longer lives than a few years apart and one rich country among three poor ones gives itself away
  { key: 'lifeExpectancy', text: 'Where do people live longest?', clear: (a, b) => a - b >= 3 && a - b <= 8 },
];

/** The World Bank's formal names, said the everyday way */
const PLAIN: Record<string, string> = {
  COD: 'DR Congo', COG: 'Republic of the Congo', EGY: 'Egypt', IRN: 'Iran', KOR: 'South Korea', PRK: 'North Korea',
  RUS: 'Russia', VEN: 'Venezuela', YEM: 'Yemen', SYR: 'Syria', GMB: 'Gambia', BHS: 'Bahamas', KGZ: 'Kyrgyzstan',
  LAO: 'Laos', SVK: 'Slovakia', HKG: 'Hong Kong', MAC: 'Macau', FSM: 'Micronesia', SOM: 'Somalia', CIV: 'Ivory Coast',
  VNM: 'Vietnam', TUR: 'Turkey', CZE: 'Czechia', PSE: 'Palestine', PRI: 'Puerto Rico',
};

export function shuffle<T>(list: readonly T[]): T[] {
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
  /** Got wrong and not yet won back */
  missed: string[];
}

/**
 * How ready a question is to be asked, lowest first: one missed some rounds ago (to be learnt),
 * then one never asked, then one already answered right, and last anything asked lately.
 */
function ranker({ correct, asked, missed }: History) {
  const right = new Set(correct);
  const due = new Set(missed);
  const at = new Map(asked.map((id, i) => [id, i]));
  return (id: string) => {
    const i = at.get(id);
    const ago = i === undefined ? Infinity : asked.length - i;
    // Among the lately asked, the longest ago first, for when a pool runs out
    if (ago <= HOLD) return 3 + (HOLD - ago) / HOLD;
    // Missed is due again even if it had been won before
    if (due.has(id)) return 0;
    if (right.has(id)) return 2;
    return i === undefined ? 1 : 0;
  };
}
export type Rank = ReturnType<typeof ranker>;

/**
 * The best one left for each level wanted, taken out as it goes. New ones come before ones already
 * answered, and lately asked ones last; within that, the level wanted or the nearest to it.
 */
export function pick<T>(list: T[], wanted: Level[], id: (x: T) => string, level: (x: T) => Level, rank: Rank): T[] {
  const left = shuffle(list);
  const out: T[] = [];
  for (const want of wanted) {
    const key = (x: T) => {
      const r = rank(id(x));
      // A missed one is wanted back, even a level away from the one asked for
      return Math.max(0, Math.floor(r) - 1) * 100 + Math.abs(level(x) - want) * 10 + r - (r === 0 ? 11 : 0);
    };
    let best = 0;
    for (let i = 1; i < left.length; i++) if (key(left[i]) < key(left[best])) best = i;
    out.push(...left.splice(best, 1));
  }
  return out;
}

export const choice = (id: string, level: Level, text: string, answer: string, others: string[]): ChoiceQuestion => ({
  kind: 'choice', id, level, text, answer, options: shuffle([answer, ...shuffle([...new Set(others)]).filter((o) => o !== answer).slice(0, 3)]),
});

function capitals(rank: Rank, wanted: Level[]): Question[] {
  const all = Object.values(countries);
  return pick(all, wanted, (c) => `capital:${c.id}`, (c) => tier(c.id), rank).map((c) => {
    const others = all.filter((o) => o.id !== c.id);
    const [id, level] = [`capital:${c.id}`, tier(c.id)];
    return Math.random() < 0.5
      ? choice(id, level, `What is the capital of ${c.name}?`, c.capital, others.map((o) => o.capital))
      : choice(id, level, `${c.capital} is the capital of which country?`, c.name, others.map((o) => o.name));
  });
}

/** How far ahead the winner of a comparison is tells how hard it is */
const gapLevel = (key: IndicatorKey, first: number, second: number): Level => {
  const [easy, medium] = key === 'lifeExpectancy' ? [6, 4.5] : [3, 1.7];
  const gap = key === 'lifeExpectancy' ? first - second : first / second;
  return gap >= easy ? 1 : gap >= medium ? 2 : 3;
};

function compare(data: IndicatorData, rank: Rank, wanted: Level[], asked: string[]): Question[] {
  const onMap = new Set(Object.values(NUMERIC_TO_ISO3));
  // Countries of at least a million people: nobody is asked to size up Tuvalu
  const pool = Object.keys(data.countries).filter(
    (iso) => onMap.has(iso) && (latest(data.indicators.population?.series[iso])?.[1] ?? 0) >= 1e6,
  );
  const name = (iso: string) => PLAIN[iso] ?? data.countries[iso].split(',')[0];
  const out: Question[] = [];
  const used = new Set<string>();
  const kinds = shuffle(COMPARE);
  // A missed comparison would hardly turn up again by chance, so its winner is set against three others
  const again = shuffle(asked.filter((id) => id.startsWith('most:') && rank(id) === 0));
  const TRIES_EACH = 20;
  for (let tries = 0; out.length < wanted.length && tries < 800; tries++) {
    const [, key, winner] = again[Math.floor(tries / TRIES_EACH)]?.split(':') ?? [];
    const q = COMPARE.find((c) => c.key === key) ?? kinds[out.length % kinds.length];
    const series = data.indicators[q.key]?.series;
    if (!series) continue;
    const newest = Math.max(...Object.values(series).map((s) => latest(s)?.[0] ?? 0));
    const most = winner ? latest(series[winner])?.[1] ?? 0 : Infinity;
    const four = [...(winner ? [winner] : []), ...shuffle(pool).filter((iso) => iso !== winner && (latest(series[iso])?.[1] ?? 0) < most)]
      .map((iso) => ({ iso, p: latest(series[iso]) }))
      // Old figures would set one decade against another
      .filter((x) => x.p && x.p[0] >= newest - 3)
      .slice(0, 4)
      .sort((a, b) => b.p![1] - a.p![1]);
    if (four.length < 4 || !q.clear(four[0].p![1], four[1].p![1])) continue;
    const level = gapLevel(q.key, four[0].p![1], four[1].p![1]);
    // Any gap will do if the one wanted is slow to turn up
    if (!winner && level !== wanted[out.length] && tries < 400) continue;
    const id = `most:${q.key}:${four[0].iso}`;
    // Settle for a known or lately asked one only when others are hard to find
    if (used.has(id) || (rank(id) >= 2 && tries < 600)) continue;
    used.add(id);
    out.push({
      ...choice(id, level, q.text, name(four[0].iso), four.slice(1).map((x) => name(x.iso))),
      figures: { unit: data.indicators[q.key].unit, of: Object.fromEntries(four.map((x) => [name(x.iso), x.p![1]])) },
    });
  }
  return out;
}

/** Names that give the answer away ("Irish stew") are never asked */
const TELLS = /alban|austri|wiener|belaru|belgi|bosni|bulgari|croat|cypr|czech|danish|denmark|eston|finnish|finland|french|france|german|greek|greece|hungar|iceland|irish|ireland|ital|latvia|lithuan|luxemb|malt(a|ese)|moldov|montenegr|dutch|netherland|macedon|norw|polish|poland|portug|romania|russia|serbia|slovak|sloven|spanish|spain|swed|swiss|switzerland|ukrain|brit|english|england|scot|welsh|wales|americ|united states|canad|mexic|brazil|brasil|chin(a|ese)|peking|japan|austral|argentin|korea|india|indonesi|saudi|arabia|africa|turk|andorr|monac|monegasq|liechtenstein|marino|sammarin|vatican|papal/i;

type Pictured = { name: string; image: string; credit?: string };
type PictureKind = 'dish' | 'site' | 'drink';
/** Drinks too widespread to belong to one country */
const ANYWHERE = /^(tea|green tea|coffee|lager|vodka|kefir|soy milk|shiraz|malbec|kvass|ayran|birch sap|jenever|šljivovica|horchata|california wine|mate|gahwa|arak|soju|chai|palm wine|milk tea|mint tea|karak tea|karkade|bissap)$/i;
const PICTURES: Record<PictureKind, { text: string; of: (c: CountryProfile) => Pictured[] }> = {
  dish: {
    text: 'Which country is this dish from?',
    of: (c) => c.culture.gastronomy.dishes.filter((d) => d.image).map((d) => ({ name: d.name, image: d.image!, credit: d.imageCredit })),
  },
  site: {
    text: 'Which country is this World Heritage site in?',
    of: (c) => (c.culture.heritage?.sites ?? []).filter((s) => s.image).map((s) => ({ name: s.name, image: s.image!, credit: s.imageCredit })),
  },
  drink: {
    text: 'Which country is this drink from?',
    of: (c) => (c.culture.gastronomy.drinks ?? []).slice(0, 1)
      .filter((d) => d.image && !ANYWHERE.test(d.name))
      .map((d) => ({ name: d.name, image: d.image!, credit: d.imageCredit })),
  },
};

const fair = (list: Pictured[]) => list.filter((p) => !TELLS.test(p.name));

/** The few ledgers a round draws on, some of each level, plus those of missed questions due again */
async function ledgers(rank: Rank, asked: string[]): Promise<CountryProfile[]> {
  const missed = shuffle(asked.filter((id) => /^(dish|site|drink|leader|year):/.test(id) && rank(id) === 0))
    .slice(0, 3)
    .map((id) => id.split(':')[1]);
  const all = Object.keys(countries);
  const some = ([1, 2, 3] as const).flatMap((n) => shuffle(all.filter((id) => tier(id) === n)).slice(0, 5));
  const ids = [...new Set([...missed, ...some])].filter((id) => countries[id]);
  return (await Promise.all(ids.map((id) => loadCountry(id).catch(() => null)))).filter((c): c is CountryProfile => !!c);
}

function picture(kind: PictureKind, from: CountryProfile[], rank: Rank, want: Level, used: Set<string>): Question | undefined {
  const { text, of } = PICTURES[kind];
  const all = from.filter((c) => !used.has(c.id)).flatMap((home) => fair(of(home)).map((item) => ({ home, item })));
  const id = (x: (typeof all)[number]) => `${kind}:${x.home.id}:${x.item.name}`;
  const [best] = pick(all, [want], id, (x) => tier(x.home.id), rank);
  if (!best) return;
  const { home, item } = best;
  // A dish or site two countries share would have two right answers
  const others = from.filter((c) => c !== home && !of(c).some((p) => p.name === item.name));
  if (others.length < 3) return;
  used.add(home.id);
  return {
    ...choice(id(best), tier(home.id), text, home.name, others.map((c) => c.name)),
    picture: { src: item.image, name: item.name, credit: item.credit },
  };
}

/** Where the world knows the head of state better than the head of government */
const BY_STATE = new Set(['156', '250', '410', '643', '804']);
/** Faces most people would place */
const FAMOUS = new Set(['840', '643', '156', '250', '804']);
const leaderLevel = (id: string): Level => (FAMOUS.has(id) ? 1 : tier(id) === 1 ? 2 : 3);
const leaderOf = (c: CountryProfile) => (BY_STATE.has(c.id) ? c.politics.headOfState : c.politics.headOfGovernment);

function leader(from: CountryProfile[], rank: Rank, want: Level, used: Set<string>): Question | undefined {
  const all = from.filter((c) => !used.has(c.id) && leaderOf(c).portrait);
  const id = (c: CountryProfile) => `leader:${c.id}:${leaderOf(c).name}`;
  const [home] = pick(all, [want], id, (c) => leaderLevel(c.id), rank);
  if (!home) return;
  const { name, portrait, portraitCredit } = leaderOf(home);
  // A shared monarch or the like would make two answers right
  const others = from.filter((c) => c !== home && ![c.politics.headOfState.name, c.politics.headOfGovernment.name].includes(name));
  used.add(home.id);
  return {
    ...choice(id(home), leaderLevel(home.id), 'Which country does this leader head?', home.name, others.map((c) => c.name)),
    picture: { src: portrait!, name, credit: portraitCredit, whole: true },
  };
}

/** How far, at least, the other years stand from the right one at each level */
const YEARS_APART: Record<Level, number> = { 1: 100, 2: 30, 3: 1 };
/** Dates historians argue over */
const DISPUTED = new Set(['392:1192', '410:668', '710:1806']);

function year(from: CountryProfile[], rank: Rank, want: Level, used: Set<string>): Question | undefined {
  const all = from.filter((c) => !used.has(c.id)).flatMap((home) => {
    const lines = home.culture.history.filter((h) => /^\d{3,4}$/.test(h.year));
    return lines
      // Not the latest news, and not a line that gives a date away
      .filter((h) => Number(h.year) < 2025 && !/\d{3}/.test(h.event) && h.event.length <= 100 && !DISPUTED.has(`${home.id}:${h.year}`))
      .map((h) => ({ home, h, years: [...new Set(lines.map((o) => o.year))].filter((y) => y !== h.year) }));
  });
  const gap = (a: string, b: string) => Math.abs(Number(a) - Number(b));
  const id = (x: (typeof all)[number]) => `year:${x.home.id}:${x.h.year}`;
  const apart = (x: (typeof all)[number], level: Level) => x.years.filter((y) => gap(y, x.h.year) >= YEARS_APART[level]);
  const able = all.filter((x) => apart(x, want).length >= 3);
  const [best] = pick(able, [want], id, () => want, rank);
  if (!best) return;
  const far = apart(best, want);
  // Hard ones offer the nearest dates there are
  const others = want === 3 ? far.sort((a, b) => gap(a, best.h.year) - gap(b, best.h.year)).slice(0, 4) : far;
  used.add(best.home.id);
  return choice(id(best), want, `${best.home.name}: in which year? “${best.h.event.replace(/\.$/, '')}”`, best.h.year, others);
}

/** Flags that are all but the same are never offered together */
const TWINS = ['360', '492'];

function flags(rank: Rank, wanted: Level[]): Question[] {
  const all = Object.values(countries);
  return pick(all, wanted, (c) => `flag:${c.id}`, (c) => tier(c.id), rank).map((c) => {
    const others = all.filter((o) => o.id !== c.id && !(TWINS.includes(c.id) && TWINS.includes(o.id)));
    return {
      ...choice(`flag:${c.id}`, tier(c.id), 'Which country flies this flag?', c.name, others.map((o) => o.name)),
      picture: { src: c.flag, whole: true },
    };
  });
}

function onMap(rank: Rank, wanted: Level[]): Question[] {
  const pool = Object.values(countries).filter((c) => !NOT_ON_MAP.has(c.id) && regionOf(c.id));
  return pick(pool, wanted, (c) => `map:${c.id}`, (c) => tier(c.id), rank)
    .map((c) => ({ kind: 'map', id: `map:${c.id}`, level: tier(c.id), text: `Tap ${c.name} on the map`, target: c.id }));
}

function fun(rank: Rank, wanted: Level[]): Question[] {
  const all = Object.values(countries);
  const pool = FUN.filter(([id]) => countries[id]);
  return pick(pool, wanted, (f) => `fun:${f[1]}`, (f) => f[2], rank).map(([home, text, level]) =>
    choice(`fun:${text}`, level, text, countries[home].name, all.filter((c) => c.id !== home).map((c) => c.name)));
}

/** Easy, medium and hard questions in a round, from the first ranks to the last */
const MIX: [rank: number, easy: number, medium: number, hard: number][] = [
  [6, 2, 4, 4], [4, 3, 4, 3], [2, 4, 4, 2], [0, 6, 3, 1],
];

/** The levels of a round at a rank, shuffled */
export function mix(rankIndex: number): Level[] {
  const [, easy, medium, hard] = MIX.find(([at]) => rankIndex >= at)!;
  return shuffle<Level>([...Array<Level>(easy).fill(1), ...Array<Level>(medium).fill(2), ...Array<Level>(hard).fill(3)]);
}

/** What a round asks about: the lands of the map, or what is out in space */
export type Topic = 'world' | 'space';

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

/**
 * One round, mixed, from easy to hard, and harder overall the higher the visitor's rank.
 * Capitals fill in for anything that could not be made (say, offline).
 */
export async function makeRound(history: History, rankIndex: number, topic: Topic = 'world'): Promise<Question[]> {
  const rank = ranker(history);
  if (topic === 'space') return (await import('./spaceQuiz')).makeSpaceRound(rank, rankIndex);
  const [data, from] = await Promise.all([inTime(loadIndicators(), null), inTime(ledgers(rank, history.asked), [])]);
  const levels = mix(rankIndex);
  const take = (n: number) => levels.splice(0, n);
  const used = new Set<string>();
  const photos = shuffle<PictureKind>(['dish', 'site', 'drink']).slice(0, 2)
    .map((kind) => picture(kind, from, rank, take(1)[0], used));
  const past = (Math.random() < 0.5 ? leader : year)(from, rank, take(1)[0], used);
  const made = [
    ...photos,
    past,
    ...(data ? compare(data, rank, take(1), history.asked) : []),
    ...onMap(rank, take(2)),
    ...fun(rank, take(2)),
    ...flags(rank, take(1)),
  ].filter((q): q is Question => !!q);
  // One capital, and more in the place of anything missing
  const rest = capitals(rank, [...levels, ...Array<Level>(ROUND)].slice(0, ROUND - made.length).map((l) => l ?? 2));
  return shuffle([...made, ...rest]).sort((a, b) => a.level - b.level);
}
