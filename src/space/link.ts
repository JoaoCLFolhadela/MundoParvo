/*
 * Each view out in space has its own address, so a refresh comes back to it: #/space/earth (the close-up),
 * #/space/mars/moons (a planet among its moons), #/space/earth/moon (a moon), #/space/solar-system and on to
 * #/space/oldest-light. "@iss" on the end is up close at a spacecraft. This part ships with the map.
 */
export interface SpacePlace {
  /** The stop: 0 the close-up, 1 the planet with its moons, then on outwards */
  stop: number;
  planet: string;
  moon: string | null;
  craft: string | null;
}

const ROOT = '#/space/';
const FAR_STOPS = ['solar-system', 'milky-way', 'local-group', 'galaxy-web', 'oldest-light'];

export const isSpaceLink = (hash = window.location.hash) => hash.startsWith(ROOT);

/** The view in an address, or null. Only one the visitor has been to opens: the way there is not skipped */
export function readSpaceLink(found: string[], hash = window.location.hash): SpacePlace | null {
  if (!isSpaceLink(hash)) return null;
  const [path, craft = null] = hash.slice(ROOT.length).split('@');
  const [first, second] = path.split('/');
  const far = FAR_STOPS.indexOf(first);
  const place: SpacePlace = far >= 0
    ? { stop: far + 2, planet: 'earth', moon: null, craft }
    : { stop: second === 'moons' ? 1 : 0, planet: first, moon: second && second !== 'moons' ? second : null, craft };
  const world = place.moon ?? place.planet;
  const seen = place.stop > 1 || world === 'earth' ? `view:${place.stop}` : `world:${world}`;
  return found.includes(seen) && (!craft || found.includes(`thing:${craft}`)) ? place : null;
}

/** Puts the view in the address, or takes it out (null). No new history: "back" doesn't walk through space */
export function writeSpaceLink(place: SpacePlace | null) {
  let hash = '';
  if (place) {
    const { stop, planet, moon, craft } = place;
    hash = ROOT + (stop > 1 ? FAR_STOPS[stop - 2] : `${planet}${stop ? '/moons' : moon ? `/${moon}` : ''}`) + (craft ? `@${craft}` : '');
  } else if (!isSpaceLink()) return;
  if (hash !== window.location.hash) window.history.replaceState(null, '', hash || window.location.pathname + window.location.search);
}
