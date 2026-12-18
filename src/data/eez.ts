import { useEffect, useState } from 'react';

/**
 * Each nation's sea zone (Exclusive Economic Zone): the sea within 200 nautical miles of its coasts where it
 * alone may fish, drill and mine. Built by `npm run eez` from Marine Regions EEZ v11 (CC BY 4.0): one
 * projected outline and an area per ISO3. Loaded only once a country is opened (the file is large).
 */
export interface SeaZone {
  km2: number;
  /** Set on sovereign states, which are ranked against each other */
  sov?: 1;
  /** SVG path in the map's frame */
  d: string;
}
export type SeaZones = Record<string, SeaZone>;

/** UN-listed landlocked states: no coast, so no sea zone. */
const LANDLOCKED = new Set('AFG AND ARM AUT AZE BLR BTN BOL BWA BFA BDI CAF TCD CZE ETH HUN KAZ XKX KGZ LAO LSO LIE LUX MWI MLI MDA MNG NPL NER MKD PRY RWA SMR SRB SVK SSD SWZ CHE TJK UGA VAT UZB ZMB ZWE'.split(' '));
export const isLandlocked = (iso3: string) => LANDLOCKED.has(iso3);

let cache: Promise<SeaZones | null> | null = null;
export function loadSeaZones(): Promise<SeaZones | null> {
  cache ??= import('./generated/eez.json').then((m) => m.default as SeaZones).catch(() => null);
  return cache;
}

/** The sea zones once loaded; nothing is fetched until `enabled` is first true. */
export function useSeaZones(enabled = true): SeaZones | null {
  const [zones, setZones] = useState<SeaZones | null>(null);
  useEffect(() => {
    if (!enabled || zones) return;
    let live = true;
    loadSeaZones().then((z) => live && setZones(z));
    return () => {
      live = false;
    };
  }, [enabled, zones]);
  return zones;
}

/** Rank by area among sovereign states (1 = largest). */
export function seaZoneRank(zones: SeaZones, iso3: string): { rank: number; of: number } | null {
  const mine = zones[iso3];
  if (!mine?.sov) return null;
  const states = Object.values(zones).filter((z) => z.sov);
  return { rank: 1 + states.filter((z) => z.km2 > mine.km2).length, of: states.length };
}

/** "1.73M km²", "56,500 km²" */
export function formatKm2(km2: number): string {
  if (km2 >= 1e6) return `${(km2 / 1e6).toFixed(2)}M km²`;
  if (km2 >= 1e4) return `${(Math.round(km2 / 100) * 100).toLocaleString('en')} km²`;
  return `${km2.toLocaleString('en')} km²`;
}
