import type { CountryMeta } from './types';

/** Picks one fact per calendar day (local time), offset per country so neighbours differ. */
export function factOfTheDay(country: Pick<CountryMeta, 'id' | 'facts'>): string | null {
  if (!country.facts.length) return null;
  const now = new Date();
  const day = Math.floor(Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()) / 86_400_000);
  return country.facts[(day + Number(country.id)) % country.facts.length];
}
