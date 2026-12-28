/**
 * The places Settings can leave out of world rankings: fewer than 100,000 people on less than 5,000 km²
 * (territories are in no ranking anyway: counted.ts). Written out by hand from the
 * population and area series, so nobody drops in or out of the ranks when a count crosses the line.
 * The Vatican is in no ranking anyway.
 */
export const TINY: ReadonlySet<string> = new Set([
  'AND', 'ATG', 'DMA', 'KNA', 'LIE', 'MCO', 'MHL', 'NRU', 'PLW', 'SMR', 'TUV', 'VCT',
]);
