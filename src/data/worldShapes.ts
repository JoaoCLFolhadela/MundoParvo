import type { GeometryCollection, Topology } from 'topojson-specification';
import url from 'world-atlas/countries-50m.json?url';

/*
 * The country shapes (750 KB), kept out of the app's JS: fetched as plain JSON, which parses
 * faster, downloads alongside the JS (index.html preloads it, see vite.config.ts) and stays
 * cached between deploys because the file itself never changes.
 * Top-level await: modules that import this wait for the shapes, so the map code stays simple.
 */
export const world: Topology<{ countries: GeometryCollection<{ name: string }> }> = await fetch(url).then((r) => r.json());

// The map file gives Kosovo no code, having no official ISO number: '983' is from the range left for own use
for (const g of world.objects.countries.geometries) {
  if (g.id === undefined && (g.properties as { name?: string }).name === 'Kosovo') g.id = '983';
}
