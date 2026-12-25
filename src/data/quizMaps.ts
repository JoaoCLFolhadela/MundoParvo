import { geoArea, geoConicConformal, geoMercator, geoPath, type GeoProjection } from 'd3-geo';
import { feature } from 'topojson-client';
import { world } from './worldShapes';

/*
 * The nameless maps of the quiz's "Tap … on the map". They are a few fixed regions, never
 * centred on the country asked for, so the frame does not point at the answer.
 */
export const W = 600;
export const H = 540;

export const shapes = feature(world, world.objects.countries).features;

interface Region {
  name: string;
  projection: () => GeoProjection;
  /** Points (lon, lat) the frame is drawn around */
  corners: [number, number][];
}

/** A country is shown on the first of these that holds its mainland */
const REGIONS: Region[] = [
  {
    name: 'Europe',
    projection: () => geoConicConformal().rotate([-10, 0]).parallels([40, 62]),
    corners: [[-23, 65], [-10, 36], [28, 35], [40, 48], [31, 71]],
  },
  { name: 'Africa and the Middle East', projection: () => geoMercator().rotate([-20, 0]), corners: [[-19, 43], [60, -36]] },
  {
    name: 'East Asia',
    projection: () => geoConicConformal().rotate([-108, 0]).parallels([20, 45]),
    corners: [[73, 39], [80, 48], [122, 54], [148, 45], [125, 16], [95, 16]],
  },
  { name: 'South Asia and Oceania', projection: () => geoMercator().rotate([-118, 0]), corners: [[62, 38], [179, -47]] },
  {
    name: 'North America',
    projection: () => geoConicConformal().rotate([100, 0]).parallels([30, 60]),
    corners: [[-135, 68], [-118, 18], [-82, 12], [-55, 46], [-70, 73]],
  },
  { name: 'South America', projection: () => geoMercator().rotate([60, 0]), corners: [[-86, 13], [-34, -56]] },
];

export const fitted = (r: Region) =>
  r.projection().fitExtent([[6, 6], [W - 6, H - 6]], { type: 'MultiPoint', coordinates: r.corners });

/** The largest piece of a country: France is framed without Guiana, the US without Alaska */
function mainland(id: string) {
  const g = shapes.find((f) => String(f.id) === id)?.geometry;
  if (g?.type !== 'MultiPolygon') return g;
  return g.coordinates
    .map((coordinates) => ({ type: 'Polygon' as const, coordinates }))
    .reduce((a, b) => (geoArea(b) > geoArea(a) ? b : a));
}

/** How far over the frame's edge a mainland may reach (in viewBox units) */
const SLACK = 10;

const found = new Map<string, Region | undefined>();

/** The map a country is asked for on, if any holds it: without one it is not asked */
export function regionOf(id: string): Region | undefined {
  if (!found.has(id)) {
    const land = mainland(id);
    found.set(id, land && REGIONS.find((r) => {
      const [[x0, y0], [x1, y1]] = geoPath(fitted(r)).bounds(land);
      return x0 >= -SLACK && y0 >= -SLACK && x1 <= W + SLACK && y1 <= H + SLACK;
    }));
  }
  return found.get(id);
}
