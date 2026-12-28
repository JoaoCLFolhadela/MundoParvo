/**
 * The "Climate zones" picture layer (scripts/fetch-land.mjs): Köppen–Geiger classes folded into the ledger's
 * climate words. Order and colours mirror ZONES and COLOURS in the script.
 */
export const CLIMATE_ZONES: [label: string, colour: string][] = [
  ['Tropical rainforest', '#1d5437'],
  ['Tropical monsoon', '#3b7a46'],
  ['Tropical savanna', '#9cb054'],
  ['Desert', '#deb062'],
  ['Semi-arid', '#e8d08a'],
  ['Mediterranean', '#b87440'],
  ['Subtropical', '#80aa70'],
  ['Oceanic', '#70948c'],
  ['Continental', '#8a7e9e'],
  ['Subarctic', '#52687a'],
  ['Tundra', '#bcb8aa'],
  ['Ice cap', '#eceae2'],
];
/** Beck et al.'s maps are CC BY 4.0, so they are credited */
export const CLIMATE_SOURCE = { name: 'Beck et al. 2023, Köppen–Geiger maps 1991–2020, CC BY 4.0', url: 'https://doi.org/10.1038/s41597-023-02549-6' };
export const RELIEF_SOURCE = { name: 'Terrain Tiles (SRTM and GMTED2010 from USGS, ETOPO1 from NOAA) and Natural Earth', url: 'https://registry.opendata.aws/terrain-tiles/' };
