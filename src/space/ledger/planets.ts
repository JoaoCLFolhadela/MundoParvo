/*
 * The same six figures for all eight planets, so each ledger's overview can compare with the Earth and rank among them.
 * NASA planetary fact sheets, as in ../levels.ts (same diameters, temperatures and moon counts). `day` is sunrise to
 * sunrise, not one spin. Gravity of the giant planets is where their air is as thick as ours.
 */
export interface PlanetFigures {
  id: string;
  name: string;
  /** km */
  across: number;
  /** Earth = 1 */
  gravity: number;
  /** Hours from sunrise to sunrise */
  day: number;
  /** Earth days */
  year: number;
  /** Mean, °C */
  warm: number;
  moons: number;
}
const p = (name: string, across: number, gravity: number, day: number, year: number, warm: number, moons: number): PlanetFigures =>
  ({ id: name.toLowerCase(), name, across, gravity, day, year, warm, moons });

export const FIGURES: PlanetFigures[] = [
  p('Mercury', 4879, 0.38, 4222.6, 88, 167, 0),
  p('Venus', 12104, 0.91, 2802, 224.7, 464, 0),
  p('Earth', 12756, 1, 24, 365.25, 15, 1),
  p('Mars', 6792, 0.38, 24.66, 687, -65, 2),
  p('Jupiter', 142984, 2.53, 9.93, 4331, -110, 115),
  p('Saturn', 120536, 1.07, 10.66, 10747, -140, 293),
  p('Uranus', 51118, 0.9, 17.24, 30589, -195, 29),
  p('Neptune', 49528, 1.14, 16.11, 59800, -200, 16),
];

type Key = 'across' | 'gravity' | 'day' | 'year' | 'warm' | 'moons';
const num = (v: number) => v.toLocaleString('en-GB');
const times = (v: number) => num(Number(v >= 10 ? v.toFixed(0) : v.toFixed(1)));
const minus = (s: string) => s.replace('-', '−');

export interface Tile {
  key: Key;
  label: string;
  value: (f: PlanetFigures) => string;
  /** Beside the Earth, in words */
  versus: (f: PlanetFigures, earth: PlanetFigures) => string;
  /** What being first in rank means: 'largest', 'warmest'… */
  most: string;
}

/** "0.53 × Earth" under one, "11 × Earth" over */
const ratio = (a: number, b: number) => (Math.abs(a / b - 1) < 0.03 ? 'Like Earth’s' : `${a < b ? num(Number((a / b).toFixed(2))) : times(a / b)} × Earth’s`);
const hours = (h: number) => (h >= 72 ? `${num(Math.round(h / 24))} days` : `${Math.floor(h)} h ${Math.round((h % 1) * 60)} min`);

export const TILES: Tile[] = [
  { key: 'across', label: 'Size', value: (f) => `${num(f.across)} km`, versus: (f, e) => ratio(f.across, e.across), most: 'largest' },
  { key: 'gravity', label: 'Gravity', value: (f) => `${num(f.gravity)} g`, versus: (f, e) => ratio(f.gravity, e.gravity), most: 'strongest' },
  { key: 'day', label: 'Day', value: (f) => hours(f.day), versus: (f, e) => ratio(f.day, e.day), most: 'longest' },
  { key: 'year', label: 'Year', value: (f) => (f.year > 1000 ? `${times(f.year / e365)} years` : `${num(Math.round(f.year))} days`), versus: (f, e) => ratio(f.year, e.year), most: 'longest' },
  { key: 'warm', label: 'Temperature', value: (f) => minus(`${f.warm} °C`), versus: (f, e) => (f === e ? 'Home' : minus(`${Math.abs(e.warm - f.warm)} °C ${f.warm < e.warm ? 'colder' : 'hotter'}`)), most: 'warmest' },
  { key: 'moons', label: 'Moons', value: (f) => num(f.moons), versus: (f) => (f.moons === 0 ? 'Earth has one' : f.moons === 1 ? 'Just the one' : `${num(f.moons)} to Earth’s one`), most: 'most' },
];
const e365 = 365.25;

const ORDINAL = ['', '2nd ', '3rd ', '4th ', '5th ', '6th ', '7th ', '8th '];
/** "7th largest of 8". Equal figures share the better place */
export function rankOf(f: PlanetFigures, t: Tile) {
  const place = FIGURES.filter((o) => o[t.key] > f[t.key]).length;
  return `${ORDINAL[place]}${t.most} of ${FIGURES.length}`;
}
