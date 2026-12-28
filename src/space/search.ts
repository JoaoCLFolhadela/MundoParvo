import { plain } from '../data/nations';
import { WORLDS } from './bodies';
import { FAMOUS } from './craft';
import { LEVELS, PLANETS } from './levels';

/** Something out here that can be found by name, and where it is seen */
export interface Find {
  id: string;
  name: string;
  /** What it is, in a few words */
  kind: string;
  /** Other names people type */
  also: string[];
  /** The stop it is seen at, and for the first two which planet or moon lies below */
  stop: number;
  planet: string;
  moon: string | null;
  /** What happens on arrival: a world shows its ledger or card, a thing is pressed, a view is simply there */
  what: 'world' | 'thing' | 'view';
}

const find = (what: Find['what'], id: string, name: string, kind: string, stop: number, planet = 'earth', moon: string | null = null, also: string[] = []): Find =>
  ({ what, id, name, kind, stop, planet, moon, also });

const VIEW_NAMES = ['', 'Earth and Moon', 'Solar System', 'Milky Way', 'Local Group', 'Web of galaxies', 'Oldest light'];
const VIEW_ALSO = [[], [], ['planets'], ['our galaxy'], ['nearby galaxies'], ['cosmic web', 'universe'], ['cosmic microwave background', 'Big Bang', 'universe']];

const title = (id: string) => (id === 'sun' ? 'Sun' : PLANETS.find((p) => p.id === id)!.name);

/** In the order they are listed when a name fits several alike: worlds first */
export const FINDS: Find[] = [
  ...Object.keys(WORLDS).map((id) => find('world', id, title(id), id === 'sun' ? 'Our star' : 'Planet', 0, id)),
  ...Object.entries(WORLDS).flatMap(([id, w]) => w.moons.map((m) =>
    find('world', m.id, m.name, id === 'earth' ? 'Our moon' : `Moon of ${title(id)}`, 0, id, m.id))),
  ...VIEW_NAMES.flatMap((name, stop) => (name ? [find('view', `view-${stop}`, name, 'View', stop, 'earth', null, VIEW_ALSO[stop])] : [])),
  ...FAMOUS.map((c) => find('thing', c.id, c.name, c.id === 'hubble' ? 'Telescope' : 'Space station', 0, 'earth', null, [c.full])),
  ...Object.entries(WORLDS).flatMap(([id, w]) => [
    ...w.probes.map((p) => find('thing', p.id, p.name, id === 'earth' ? 'Telescope' : `Spacecraft, ${title(id)}`, 1, id, null, [p.full])),
    ...w.sites.map((s) => find('thing', s.id, s.name, `Landing on ${title(id)}`, 0, id, null, [s.full])),
    ...w.moons.flatMap((m) => (m.sites ?? []).map((s) => find('thing', s.id, s.name, m.id === 'moon' ? 'Landing on the Moon' : `Landing on ${m.name}`, 0, id, m.id, [s.full]))),
  ]),
  find('thing', 'voyager', 'Voyager 1', 'Spacecraft', 2),
  find('thing', 'here', 'The Sun’s place', 'In the Milky Way', 3, 'earth', null, ['You are here']),
  find('thing', 'sgr', 'Sagittarius A*', 'Black hole', 3, 'earth', null, ['black hole']),
  ...LEVELS.slice(4, 6).flatMap((level, i) => level.places.filter((p) => p.id !== 'milky-way').map((p) =>
    find('thing', p.id, p.full, i ? 'Galaxy cluster' : p.id === 'magellanic' ? 'Two galaxies' : 'Galaxy', 4 + i))),
];

/** The farthest stop that must have been reached before something can be flown to: the way there is not skipped */
export const needs = (f: Find) => (f.stop > 1 || f.planet === 'earth' ? f.stop : 2);

/** Whether it can be flown to, by what the visitor has found so far */
export const reached = (f: Find, found: string[]) =>
  found.includes(`view:${needs(f)}`) || needs(f) === 0 || (f.stop < 2 && f.planet !== 'earth' && found.includes(`world:${f.moon ?? f.planet}`));

/** Those that fit what was typed: names that begin with it, then words that do, then anything holding it */
export function searchSpace(query: string, found: string[], most = 8): Find[] {
  const q = plain(query).trim();
  if (!q) return [];
  const rank = (f: Find) => Math.min(...[f.name, ...f.also].map((n, i) => {
    const name = plain(n);
    const at = name.indexOf(q);
    return at < 0 ? 99 : (at === 0 ? 0 : name[at - 1] === ' ' ? 2 : 4) + (i ? 1 : 0);
  }));
  return FINDS.map((f) => ({ f, r: rank(f) })).filter((x) => x.r < 99)
    .sort((a, b) => Number(reached(b.f, found)) - Number(reached(a.f, found)) || a.r - b.r)
    .slice(0, most).map((x) => x.f);
}
