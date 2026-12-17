import { geoArea, geoCentroid } from 'd3-geo';
import { feature } from 'topojson-client';
import type { FeatureCollection, Geometry, Polygon } from 'geojson';
import type { GeometryCollection, Topology } from 'topojson-specification';
import world from 'world-atlas/countries-50m.json';

export type SeasonKind = 'winter' | 'spring' | 'summer' | 'autumn' | 'wet' | 'dry' | 'equatorial';

export interface Season {
  kind: SeasonKind;
  /** Short label for the panel, e.g. "Late autumn" */
  label: string;
  /** One or two plain sentences shown on hover/tap */
  detail: string;
}

/** The tropics: beyond these latitudes the year turns on warm and cold; inside them, on rain. */
const TROPIC = 23.44;
/** Close to the equator neither temperature nor a single rainy season defines the year. */
const EQUATORIAL = 8;
/** A month with at least this much rain counts as wet (the usual climatology threshold). */
const WET_MM = 60;

const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

let latitudes: Map<string, number> | null = null;

/**
 * Latitude of each country's main landmass (centre of its largest polygon), so overseas islands
 * (French Guiana, Alaska, the Azores) don't drag the heartland's season.
 */
export function countryLatitude(id: string): number | null {
  if (!latitudes) {
    latitudes = new Map();
    const topo = world as unknown as Topology<{ countries: GeometryCollection }>;
    const fc = feature(topo, topo.objects.countries) as FeatureCollection<Geometry>;
    // Some ids name two shapes (Australia and the Ashmore reefs), so keep the largest polygon per id
    const best = new Map<string, number>();
    for (const f of fc.features) {
      const g = f.geometry;
      if (!g || f.id == null) continue;
      const polys = g.type === 'Polygon' ? [g.coordinates] : g.type === 'MultiPolygon' ? g.coordinates : [];
      for (const coordinates of polys) {
        const p: Polygon = { type: 'Polygon', coordinates };
        // A ring wound the other way measures as the whole globe minus itself
        const raw = geoArea(p);
        const area = Math.min(raw, 4 * Math.PI - raw);
        const key = String(f.id);
        if (area > (best.get(key) ?? -1)) {
          best.set(key, area);
          latitudes.set(key, geoCentroid(p)[1]);
        }
      }
    }
  }
  return latitudes.get(id) ?? null;
}

// Astronomical seasons start on the equinoxes and solstices: [month (0-based), day]
const STARTS: [number, number][] = [[2, 20], [5, 21], [8, 22], [11, 21]];
const NORTH: SeasonKind[] = ['spring', 'summer', 'autumn', 'winter'];
const SOUTH: SeasonKind[] = ['autumn', 'winter', 'spring', 'summer'];

const cap = (s: string) => s[0].toUpperCase() + s.slice(1);
const DAY = 86_400_000;

/** Warm/cold seasons outside the tropics, with early/mid/late by thirds. */
function temperate(lat: number, date: Date): Season {
  const y = date.getFullYear();
  const t = Date.UTC(y, date.getMonth(), date.getDate());
  // Every season start from last year to next year, in order; today sits between two of them
  const starts = [y - 1, y, y + 1].flatMap((yr) => STARTS.map(([mo, d], i) => ({ i, at: Date.UTC(yr, mo, d) })));
  const k = starts.findLastIndex((s) => s.at <= t);
  const { i, at: start } = starts[k];
  const { i: nextIdx, at: next } = starts[k + 1];
  const order = lat >= 0 ? NORTH : SOUTH;
  const kind = order[i];
  const upcoming = order[nextIdx];
  const part = (t - start) / (next - start);
  const phase = part < 1 / 3 ? 'Early' : part < 2 / 3 ? 'Mid' : 'Late';
  const nextDate = new Date(next);
  const daysLeft = Math.round((next - t) / DAY);
  const half = lat >= 0 ? 'northern' : 'southern';
  return {
    kind,
    label: `${phase} ${kind}`,
    detail: `${cap(kind)} in the ${half} half of the world. ${cap(upcoming)} begins on ${nextDate.getUTCDate()} ${MONTHS[nextDate.getUTCMonth()]}, in ${daysLeft} day${daysLeft === 1 ? '' : 's'}.`,
  };
}

/** Wet or dry season inside the tropics, from the country's rainfall chart when it has one, else a rough rule by latitude. */
function tropical(lat: number, date: Date, rainMm?: number[]): Season {
  const m = date.getMonth();
  if (rainMm?.length === 12) {
    const wet = rainMm[m] >= WET_MM;
    const run = (w: boolean) => MONTHS.filter((_, k) => rainMm[k] >= WET_MM === w);
    const months = run(wet);
    return {
      kind: wet ? 'wet' : 'dry',
      label: wet ? 'Rainy season' : 'Dry season',
      detail: `Warm all year: here the seasons are wet and dry, not hot and cold. ${months.length === 12 ? 'Every month' : `${months.length} months`} of the year ${wet ? 'bring' : 'are'} ${wet ? 'heavy rain' : 'dry'}.`,
    };
  }
  if (Math.abs(lat) < EQUATORIAL) {
    return {
      kind: 'equatorial',
      label: 'Warm all year',
      detail: 'Close to the equator there is no summer or winter: days stay near twelve hours and warm. Rains come in one or two rainy seasons that differ from place to place.',
    };
  }
  // The tropical rain belt follows the overhead sun: wet roughly May–October north of the equator, November–April south of it
  const northWet = m >= 4 && m <= 9;
  const wet = lat >= 0 ? northWet : !northWet;
  const span = wet === lat >= 0 ? 'May to October' : 'November to April';
  return {
    kind: wet ? 'wet' : 'dry',
    label: wet ? 'Rainy season' : 'Dry season',
    detail: `Warm all year: here the seasons are wet and dry, not hot and cold. The ${wet ? 'rains' : 'dry months'} usually run from ${span}; a rough guide, since coasts and mountains shift it.`,
  };
}

/** The season a country is in on a given day (today by default). */
export function seasonFor(id: string, rainMm?: number[], date = new Date()): Season | null {
  const lat = countryLatitude(id);
  if (lat == null) return null;
  return Math.abs(lat) >= TROPIC ? temperate(lat, date) : tropical(lat, date, rainMm);
}
