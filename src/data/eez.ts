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

/** Territories measured apart from their state in the land figures, though their sea is counted in its zone. */
const TERRITORIES: Record<string, string[]> = {
  DNK: ['GRL', 'FRO'], FRA: ['PYF', 'NCL', 'MAF'], GBR: ['BMU', 'VGB', 'CYM', 'TCA'],
  NLD: ['ABW', 'CUW', 'SXM'], USA: ['PRI', 'GUM', 'VIR', 'ASM', 'MNP'],
};

export interface Realm {
  /** Land of territories the state's own figure leaves out */
  overseas: number;
  /** 0 for landlocked states */
  sea: number;
  rank: number;
  of: number;
}

/** A state's realm: its land, its territories' land and its sea zone, ranked among all states. `land` is km² by ISO3. */
export function realmOf(zones: SeaZones, land: (iso3: string) => number | undefined, iso3: string): Realm | null {
  const overseas = (id: string) => (TERRITORIES[id] ?? []).reduce((sum, t) => sum + (land(t) ?? 0), 0);
  const total = (id: string) => {
    const own = land(id);
    return own === undefined ? undefined : own + overseas(id) + (zones[id]?.km2 ?? 0);
  };
  const states = [...Object.keys(zones).filter((id) => zones[id].sov), ...LANDLOCKED].filter((id) => land(id) !== undefined);
  const mine = total(iso3);
  if (mine === undefined || !states.includes(iso3)) return null;
  return {
    overseas: overseas(iso3), sea: zones[iso3]?.km2 ?? 0,
    rank: 1 + states.filter((id) => total(id)! > mine).length, of: states.length,
  };
}

/** "1.73M km²", "56,500 km²" */
export function formatKm2(km2: number): string {
  if (km2 >= 1e6) return `${(km2 / 1e6).toFixed(2)}M km²`;
  if (km2 >= 1e4) return `${(Math.round(km2 / 100) * 100).toLocaleString('en')} km²`;
  return `${km2.toLocaleString('en')} km²`;
}
