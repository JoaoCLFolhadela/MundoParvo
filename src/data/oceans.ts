import type { GeoProjection } from 'd3-geo';

/** The oceans written on the map: three places (longitude, latitude) each name bends through, and its letter size in map units */
const OCEANS: { name: string; size: number; through: [[number, number], [number, number], [number, number]] }[] = [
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

export interface OceanName { name: string; size: number; d: string }

/** Each name with the curve it is written along */
export function oceanNames(projection: GeoProjection): OceanName[] {
  return OCEANS.map(({ name, size, through }) => {
    const [a, b, c] = through.map((p) => projection(p)!);
    // The bend that takes the curve through its middle place
    const bend = [2 * b[0] - (a[0] + c[0]) / 2, 2 * b[1] - (a[1] + c[1]) / 2];
    const at = (p: number[]) => p.map((v) => v.toFixed(1)).join(' ');
    return { name, size, d: `M${at(a)}Q${at(bend)} ${at(c)}` };
  });
}
