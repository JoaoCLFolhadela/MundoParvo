import type { CountryMeta } from '../../types';
import flag from './flag.svg';
import { facts } from './facts';

/** Loaded with the map (hover card, charted list). Keep it small: the full ledger is in index.ts. */
export const meta: CountryMeta = {
  id: '674',
  iso3: 'SMR',
  name: 'San Marino',
  nativeName: 'San Marino',
  capital: 'City of San Marino',
  flag,
  updated: '2026-12-25',
  facts,
};
