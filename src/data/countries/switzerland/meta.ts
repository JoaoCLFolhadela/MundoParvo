import type { CountryMeta } from '../../types';
import flag from './flag.svg';
import { facts } from './facts';

/** Loaded with the map (hover card, charted list). Keep it small: the full ledger is in index.ts. */
export const meta: CountryMeta = {
  id: '756',
  iso3: 'CHE',
  name: 'Switzerland',
  nativeName: 'Schweizerische Eidgenossenschaft',
  capital: 'Bern',
  flag,
  updated: '2026-12-18',
  facts,
};
