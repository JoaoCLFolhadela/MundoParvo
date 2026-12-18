/**
 * God mode's "Time zones" map: Natural Earth's time zone areas, projected to the map's SVG frame by
 * `npm run timezones` (one merged path per UTC offset). Loaded only when the layer is opened.
 */
export interface TimeZone {
  /** Hours from UTC: 5.5 for India, −3.5 for Newfoundland */
  offset: number;
  /** "+5:30", "−3", "0" */
  label: string;
  d: string;
  /** Where its label sits along the top of the map (whole-hour zones only) */
  x?: number;
  y?: number;
}

export const ZONES_SOURCE = { name: 'Natural Earth', url: 'https://www.naturalearthdata.com/downloads/10m-cultural-vectors/timezones/' };

/** Alternate bands, like a wall map; zones off the whole hour get their own rose tint. */
export function zoneTint(offset: number) {
  if (!Number.isInteger(offset)) return 'var(--zone-odd-hour)';
  return Math.abs(offset) % 2 === 0 ? 'var(--zone-even)' : 'var(--zone-odd)';
}

let cache: Promise<TimeZone[] | null> | null = null;
export function loadZones(): Promise<TimeZone[] | null> {
  cache ??= import('./generated/timezones.json').then((m) => m.default as TimeZone[]).catch(() => null);
  return cache;
}
