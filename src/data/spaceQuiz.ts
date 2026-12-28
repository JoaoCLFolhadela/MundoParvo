import { WORLDS } from '../space/bodies';
import { FIGURES, type PlanetFigures } from '../space/ledger/planets';
import { choice, mix, pick, ROUND, shuffle, type ChoiceQuestion, type Level, type Rank } from './quiz';
import FACTS from './spaceFacts.json';

/**
 * The space half of the quiz, asked only about what can be read out there: the planets' figures (`ledger/planets.ts`),
 * the moons and surfaces of `bodies.ts`, and handwritten curiosities (`spaceFacts.json`), each resting on a card, a
 * ledger or a room of the station. A new thing in space that is worth a question gets one there. It comes on the way,
 * like space itself. Ids start with `space:`, and count towards rank and badges like any other.
 */

/** Comparisons of the planets; `by` says how much of each, and the winner must be clearly ahead */
const COMPARE: { key: string; text: string; by: (p: PlanetFigures) => number; show: (p: PlanetFigures) => string; level: Level; clear: (first: number, second: number) => boolean }[] = [
  { key: 'across', text: 'Which of these planets is the widest?', by: (p) => p.across, show: (p) => `${p.across.toLocaleString('en-US')} km`, level: 1, clear: (a, b) => a >= b * 1.15 },
  { key: 'moons', text: 'Which of these planets has the most known moons?', by: (p) => p.moons, show: (p) => `${p.moons} moons`, level: 2, clear: (a, b) => a > b },
  { key: 'year', text: 'On which of these planets does a year last longest?', by: (p) => p.year, show: (p) => `${Math.round(p.year).toLocaleString('en-US')} days`, level: 1, clear: (a, b) => a >= b * 1.3 },
  { key: 'day', text: 'On which of these planets is it longest from one sunrise to the next?', by: (p) => p.day, show: (p) => `${Math.round(p.day).toLocaleString('en-US')} hours`, level: 3, clear: (a, b) => a >= b * 1.3 },
  { key: 'gravity', text: 'On which of these planets would you weigh the most?', by: (p) => p.gravity, show: (p) => `${p.gravity} × Earth`, level: 3, clear: (a, b) => a >= b * 1.2 },
  { key: 'warm', text: 'Which of these planets is the coldest?', by: (p) => -p.warm, show: (p) => `${p.warm < 0 ? '−' : ''}${Math.abs(p.warm)} °C`, level: 2, clear: (a, b) => a - b >= 30 },
];

function compare(rank: Rank, n: number): ChoiceQuestion[] {
  const out: ChoiceQuestion[] = [];
  for (const c of shuffle(COMPARE)) {
    if (out.length === n) break;
    // A few draws, to find four with a clear winner that was not asked lately
    for (let tries = 0; tries < 30; tries++) {
      const four = shuffle(FIGURES).slice(0, 4).sort((a, b) => c.by(b) - c.by(a));
      const id = `space:most:${c.key}:${four[0].id}`;
      if (!c.clear(c.by(four[0]), c.by(four[1])) || (rank(id) >= 2 && tries < 20)) continue;
      out.push({
        ...choice(id, c.level, c.text, four[0].name, four.slice(1).map((p) => p.name)),
        notes: Object.fromEntries(four.map((p) => [p.name, c.show(p)])),
      });
      break;
    }
  }
  return out;
}

const PLANET_NAMES = FIGURES.map((p) => p.name);

/** "Which planet does this moon go round?", for every moon but our own */
function moons(rank: Rank, want: Level): ChoiceQuestion[] {
  const easy = new Set(['phobos', 'io', 'europa', 'titan']);
  const all = Object.entries(WORLDS).filter(([id]) => id !== 'earth').flatMap(([id, w]) => w.moons.map((m) => ({ planet: id, moon: m })));
  const level = (x: (typeof all)[number]): Level => (easy.has(x.moon.id) ? 2 : 3);
  return pick(all, [want], (x) => `space:moon:${x.moon.id}`, level, rank).map((x) => {
    const home = PLANET_NAMES.find((n) => n.toLowerCase() === x.planet)!;
    return choice(`space:moon:${x.moon.id}`, level(x), `Which planet does ${x.moon.name} go round?`, home, PLANET_NAMES.filter((n) => n !== 'Mercury' && n !== 'Venus'));
  });
}

/** Surfaces that can be told apart by eye, and how hard each is */
const SURFACES: [id: string, name: string, level: Level][] = [
  ['jupiter', 'Jupiter', 1], ['mars', 'Mars', 1], ['moon', 'The Moon', 1], ['saturn', 'Saturn', 2], ['sun', 'The Sun', 2],
  ['io', 'Io', 3], ['europa', 'Europa', 3], ['mercury', 'Mercury', 3], ['venus', 'Venus', 3], ['titan', 'Titan', 3],
];
/** Grey and cratered, all of them: never offered against each other */
const ALIKE = ['The Moon', 'Mercury'];

function surface(rank: Rank, want: Level): ChoiceQuestion[] {
  const mapOf = (id: string) => WORLDS[id]?.map ?? Object.values(WORLDS).flatMap((w) => w.moons).find((m) => m.id === id)?.map;
  return pick(SURFACES, [want], (s) => `space:surface:${s[0]}`, (s) => s[2], rank).map(([id, name, level]) => {
    const others = SURFACES.map((s) => s[1]).filter((n) => !(ALIKE.includes(name) && ALIKE.includes(n)));
    return {
      ...choice(`space:surface:${id}`, level, 'Whose surface is mapped here?', name, others),
      picture: { src: mapOf(id)!, whole: true },
    };
  });
}

function curiosities(rank: Rank, wanted: Level[]): ChoiceQuestion[] {
  return pick(FACTS, wanted, (f) => `space:q:${f.q}`, (f) => f.level as Level, rank)
    .map((f) => choice(`space:q:${f.q}`, f.level as Level, f.q, f.a, f.o));
}

export function makeSpaceRound(rank: Rank, rankIndex: number): ChoiceQuestion[] {
  const levels = mix(rankIndex);
  const take = () => levels.splice(0, 1)[0];
  const made = [...compare(rank, 2), ...moons(rank, take()), ...surface(rank, take())];
  // The comparisons bring their own levels, so two of those wanted are dropped for them
  levels.splice(0, 2);
  const rest = curiosities(rank, [...levels, ...Array<Level>(ROUND).fill(2)].slice(0, ROUND - made.length));
  return shuffle([...made, ...rest]).sort((a, b) => a.level - b.level);
}
