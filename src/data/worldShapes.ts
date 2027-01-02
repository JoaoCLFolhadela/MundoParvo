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

// The 50m atlas omits Tuvalu. Natural Earth 10m admin-0 via natural-earth-vector,
// quantized and delta-encoded with the same transform as countries-50m.json.
const tuvalu = [
  [[99774,46922],[3,7],[1,6],[-1,6],[-1,7],[0,9],[1,12],[2,-8],[0,-14],[2,-7],[1,-6],[-3,-5],[-5,-7]],
  [[99549,47194],[-2,1],[1,7],[2,10],[2,7],[-3,-25]],
  [[99208,47697],[0,1],[-1,3],[0,1],[1,-4],[0,-2],[0,-1],[0,2]],
  [[98975,48212],[2,8],[1,0],[-1,-4],[-2,-4]],
  [[99261,48317],[-1,3],[0,2],[-1,2],[4,-1],[2,-3],[0,-2],[-4,-1]],
  [[98925,48563],[-2,8],[1,1],[3,-5],[2,-12],[-4,8]],
  [[99973,46428],[0,-11],[0,-1],[-1,12],[-1,7],[1,0],[1,-7]],
  [[99962,46461],[2,-2],[1,-9],[0,-1],[-2,8],[-1,3],[0,1]],
  [[99633,47527],[-4,16],[-1,6],[7,-12],[0,0],[1,-5],[0,-6],[0,-3],[-3,4]],
];
world.objects.countries.geometries.push({
  type: 'MultiPolygon',
  id: '798',
  properties: { name: 'Tuvalu' },
  arcs: tuvalu.map((ring) => [[world.arcs.push(ring) - 1]]),
});
