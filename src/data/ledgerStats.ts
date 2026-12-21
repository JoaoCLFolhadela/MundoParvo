import type { IndicatorKey } from './indicators';
import type { CountryProfile, Stat } from './types';

/** Every stat in a ledger that can carry a world indicator (the overview tiles draw from these). */
export function ledgerStats(c: CountryProfile): Stat[] {
  return [...c.economy, ...c.population, ...c.geography.sections, c.culture.customs].flatMap((s) => s.stats ?? []);
}

/** The ledger's own figure for an indicator, so the hover card and the panel show the same number. */
export function ledgerStat(c: CountryProfile, key: IndicatorKey | string): Stat | undefined {
  return ledgerStats(c).find((s) => s.indicator === key);
}
