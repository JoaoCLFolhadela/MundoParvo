import type { GeoProjection } from 'd3-geo';

type Place = [lon: number, lat: number];

/** The oceans written on the map: three places each name bends through, and its letter size in map units */
const OCEANS: { name: string; size: number; through: [Place, Place, Place] }[] = [
  { name: 'Atlantic Ocean', size: 13, through: [[-67, 20], [-45, 31], [-20, 34]] },
  { name: 'South Atlantic', size: 9, through: [[-30, -33], [-12, -28], [6, -29]] },
  // The map's edges meet in the Pacific, so it is named on both sides
  { name: 'Pacific Ocean', size: 13, through: [[-166, 9], [-142, 16], [-116, 11]] },
  { name: 'Pacific Ocean', size: 13, through: [[141, 13], [162, 20], [186, 13]] },
  { name: 'South Pacific', size: 9.4, through: [[-136, -34], [-115, -31], [-90, -33]] },
  { name: 'Indian Ocean', size: 13, through: [[64, -26], [84, -20], [107, -26]] },
  { name: 'Southern Ocean', size: 9.4, through: [[-22, -58], [11, -56], [44, -58]] },
  { name: 'Arctic Ocean', size: 9.4, through: [[-28, 84.6], [11, 85.6], [50, 84.6]] },
];

/**
 * The main seas and gulfs, named only once zoomed in. A name fills the water between its first and
 * last place, which sets its letter size, so keep the curve clear of the coasts and of island capitals.
 */
const SEAS: [name: string, from: Place, middle: Place, to: Place][] = [
  // Europe
  ['Mediterranean Sea', [17.5, 34.6], [24, 33.4], [31.5, 33.2]],
  ['Balearic Sea', [1.6, 39.9], [2.6, 40.6], [3.8, 41.1]],
  ['Tyrrhenian Sea', [10.4, 40.7], [12, 39.9], [14.6, 39.3]],
  ['Adriatic Sea', [13.9, 43.9], [15.7, 42.9], [17.9, 41.7]],
  ['Ionian Sea', [17.3, 38.6], [18.6, 37.8], [19.9, 36.8]],
  ['Aegean Sea', [24.2, 39.7], [24.9, 39], [25.2, 38]],
  ['Black Sea', [30.6, 43], [34, 43.6], [37.8, 43.1]],
  ['Caspian Sea', [49.6, 44], [50.6, 41.5], [51.6, 38.4]],
  ['Bay of Biscay', [-8, 45], [-5.4, 45.7], [-2.4, 45.2]],
  ['North Sea', [0.6, 56.2], [3.3, 56.6], [6.6, 56.2]],
  ['Baltic Sea', [19.3, 55.2], [20.1, 56.8], [20.4, 58.6]],
  ['Gulf of Bothnia', [18.4, 60.8], [19, 61.8], [20.5, 62.8]],
  ['Norwegian Sea', [-3, 66], [3, 68], [10, 70]],
  ['Greenland Sea', [-11, 74], [-5, 76], [4, 77.5]],
  ['Barents Sea', [32, 73], [40, 74], [49, 73.6]],
  ['Kara Sea', [66, 73.4], [71.5, 75], [79, 75.8]],
  // Middle East and Africa
  ['Red Sea', [35.6, 25.6], [38, 21.6], [40.6, 17.2]],
  ['Persian Gulf', [49.2, 28.8], [51.2, 27.3], [53.8, 25.8]],
  ['Gulf of Aden', [45, 11.9], [47.6, 12.8], [50.6, 13.3]],
  ['Gulf of Guinea', [-4, 2], [1.5, 3], [7.5, 2]],
  ['Mozambique Channel', [38, -24], [40, -19.5], [42, -14]],
  // Asia
  ['Arabian Sea', [58, 15], [64, 17], [70.5, 15]],
  ['Bay of Bengal', [82.5, 13], [87.5, 15.4], [92, 13.5]],
  ['Andaman Sea', [94.5, 13], [95.8, 10.5], [97, 7.5]],
  ['Gulf of Thailand', [100.6, 11.8], [101.6, 9.8], [103.2, 7.8]],
  ['South China Sea', [110.5, 11], [114, 14.5], [118, 18]],
  ['Philippine Sea', [126, 17], [131, 20], [138, 19]],
  ['East China Sea', [122.6, 27], [124.8, 29], [126.4, 31.4]],
  ['Yellow Sea', [122.6, 33.6], [123.4, 35.4], [123.8, 38]],
  ['Sea of Japan', [131, 38], [134.5, 40], [138, 42.5]],
  ['Sea of Okhotsk', [145, 51], [149, 54], [153, 56.5]],
  ['Bering Sea', [172, 57], [178, 58.6], [186, 58.4]],
  ['Java Sea', [107.5, -5.2], [111, -4.6], [114.5, -5.2]],
  ['Banda Sea', [124.6, -5.8], [127, -5], [130.4, -5.6]],
  // Oceania
  ['Timor Sea', [122.6, -12.8], [125.6, -11.6], [128.8, -11.4]],
  ['Arafura Sea', [132.6, -9.6], [135.4, -9.2], [138, -9.8]],
  ['Coral Sea', [149, -16], [154, -15], [160, -17]],
  ['Tasman Sea', [153, -38], [160, -36.5], [168, -38]],
  ['Great Australian Bight', [124, -36], [130, -34.4], [136.5, -36.6]],
  // The Americas
  ['Caribbean Sea', [-80, 14.5], [-74, 15.6], [-65, 14.8]],
  ['Gulf of Mexico', [-95.5, 24.6], [-90.5, 25.8], [-84.8, 25]],
  ['Hudson Bay', [-92, 59], [-86.5, 60], [-80, 59]],
  ['Labrador Sea', [-58, 57], [-53, 58.6], [-47, 58]],
  ['Baffin Bay', [-72, 73], [-67, 73.6], [-61, 73.4]],
  ['Gulf of Alaska', [-151, 55.4], [-145, 57], [-138, 55.8]],
];

export interface SeaName {
  name: string;
  /** Letter size in map units */
  size: number;
  /** The curve the name is written along, centred on it */
  d: string;
  ocean: boolean;
  /** Points along the curve, from its start (0) to its end (1), to keep the letters clear of other names */
  along: { t: number; x: number; y: number }[];
  /** The letter size at which the name takes up the whole curve */
  full: number;
}

/** Width of a letter with its spacing, for its size: the oceans are spaced wider (`.sea-names` in index.css) */
const LETTER = { ocean: 0.74, sea: 0.56 };
/** Seas are never written bigger than this, in map units: a small sea's name must not look like an ocean's */
const SEA_SIZE = 4.5;

/** Every ocean and sea with the curve its name is written along */
export function seaNames(projection: GeoProjection): SeaName[] {
  const lay = (name: string, through: Place[], fixed?: number): SeaName => {
    const [a, b, c] = through.map((p) => projection(p)!);
    // The bend that takes the curve through its middle place
    const bend = [2 * b[0] - (a[0] + c[0]) / 2, 2 * b[1] - (a[1] + c[1]) / 2];
    const at = (p: number[]) => p.map((v) => v.toFixed(2)).join(' ');
    const long = Math.hypot(b[0] - a[0], b[1] - a[1]) + Math.hypot(c[0] - b[0], c[1] - b[1]);
    // The curve runs straight on past both ends: a letter that falls off its line is not drawn at all,
    // and a stand-in font can be wider than ours (Firefox then dropped the first and last letters)
    const past = (end: number[]) => {
      const reach = (long * 0.4) / Math.hypot(end[0] - bend[0], end[1] - bend[1]);
      return [end[0] + (end[0] - bend[0]) * reach, end[1] + (end[1] - bend[1]) * reach];
    };
    const full = long / (name.length * (fixed ? LETTER.ocean : LETTER.sea));
    return {
      name,
      ocean: fixed !== undefined,
      size: fixed ?? Math.min(SEA_SIZE, full),
      full,
      d: `M${at(past(a))}L${at(a)}Q${at(bend)} ${at(c)}L${at(past(c))}`,
      along: Array.from({ length: 13 }, (_, i) => {
        const t = i / 12;
        const mix = (k: 0 | 1) => (1 - t) ** 2 * a[k] + 2 * t * (1 - t) * bend[k] + t ** 2 * c[k];
        return { t, x: mix(0), y: mix(1) };
      }),
    };
  };
  return [...OCEANS.map((o) => lay(o.name, o.through, o.size)), ...SEAS.map(([name, ...through]) => lay(name, through))];
}
