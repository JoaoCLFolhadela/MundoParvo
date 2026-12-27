import type { CountryMeta } from '../../types';
import flag from './flag.svg';
import { facts } from './facts';

/** Loaded with the map (hover card, charted list). Keep it small: the full ledger is in index.ts. */
export const meta: CountryMeta = {
  id: '566',
  iso3: 'NGA',
  name: 'Nigeria',
  nativeName: 'Nigeria',
  capital: 'Abuja',
  flag,
  updated: '2026-12-26',
  facts,
};
