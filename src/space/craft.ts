import { seeded } from './clouds';

/*
 * What circles the Earth. Tilts and lap times are the real ones; heights keep their real order but are drawn many
 * times higher, or everything would hug the ground (the ISS flies at 420 km, 7% of the way out from the centre).
 * Where each one is along its orbit is not live, and the Starlink and debris dots are a sample
 * (Dec 2026: about 11,100 Starlink satellites, about 40,000 tracked objects).
 * Figures: Wikipedia, Dec 2026; Hubble has been sinking and was at 470-475 km in 2026.
 */
const DEG = Math.PI / 180;
export type Vec = [number, number, number];

export interface Orbit {
  /** Drawn distance from the Earth's centre, 1 = the ground */
  r: number;
  /** Laps, in radians per second of animation */
  speed: number;
  start: number;
  /** Where it is at the start of its lap and a quarter of a lap later */
  p: Vec;
  q: Vec;
}

function orbit(r: number, tilt: number, node: number, start: number, lap: number): Orbit {
  const turn = ([x, y, z]: Vec): Vec => [x * Math.cos(node) + z * Math.sin(node), y, z * Math.cos(node) - x * Math.sin(node)];
  // A lap of 93 minutes takes about a minute here
  return { r, start, speed: 9.7 / lap, p: turn([0, 0, 1]), q: turn([Math.cos(tilt), Math.sin(tilt), 0]) };
}

export interface Craft {
  id: string;
  name: string;
  full: string;
  about: string;
  facts: [string, string][];
  orbit: Orbit;
}

export const FAMOUS: Craft[] = [
  {
    id: 'iss', name: 'ISS', full: 'International Space Station',
    about: 'A laboratory as long as a football pitch, run by the United States, Russia, Europe, Japan and Canada.',
    facts: [['In orbit since', '1998'], ['Height', '420 km'], ['One lap', '93 minutes'], ['Crew', '7']],
    orbit: orbit(1.3, 51.6 * DEG, 0.5, 0.5, 92.9),
  },
  {
    id: 'tiangong', name: 'Tiangong', full: 'Tiangong space station',
    about: 'China’s own space station. The name means “heavenly palace”.',
    facts: [['In orbit since', '2021'], ['Height', '390 km'], ['One lap', '92 minutes'], ['Crew', '3']],
    orbit: orbit(1.2, 41.5 * DEG, 2.5, 4.1, 92.3),
  },
  {
    id: 'hubble', name: 'Hubble', full: 'Hubble Space Telescope',
    about: 'The telescope that showed us distant galaxies from above the air.',
    facts: [['In orbit since', '1990'], ['Height', '470 km'], ['One lap', '94 minutes'], ['Length', '13 m']],
    orbit: orbit(1.42, 28.5 * DEG, 4.4, 2.6, 94),
  },
];

const r = seeded(97);
const TAU = Math.PI * 2;
/** Starlink flies in shells, most of it tilted 43 or 53 degrees, so it bunches up north and south */
export const STARLINK = Array.from({ length: 700 }, () => {
  const s = r();
  const tilt = s < 0.42 ? 53 : s < 0.85 ? 43 : s < 0.95 ? 70 : 97.6;
  return orbit(1.4 + r() * 0.03, tilt * DEG, r() * TAU, r() * TAU, 94);
});
/** Debris sits at every height, much of it on orbits over the poles */
export const DEBRIS = Array.from({ length: 450 }, () => {
  const tilt = r() < 0.6 ? 74 + r() * 28 : 25 + r() * 50;
  return orbit(1.12 + r() ** 1.4 * 0.5, tilt * DEG, r() * TAU, r() * TAU, 90 + r() * 25);
});
