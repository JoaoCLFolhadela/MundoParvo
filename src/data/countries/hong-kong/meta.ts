import type { CountryMeta } from '../../types';
import flag from './flag.svg';
import { facts } from './facts';

/** Loaded with the map (hover card, charted list). Keep it small: the full ledger is in index.ts. */
export const meta: CountryMeta = {
  id: '344',
  iso3: 'HKG',
  name: 'Hong Kong',
  nativeName: '香港',
  capital: 'Hong Kong',
  flag,
  updated: '2026-12-28',
  facts,
};
