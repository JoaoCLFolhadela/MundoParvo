import type { CountryMeta } from '../../types';
import flag from './flag.svg';
import { facts } from './facts';

/** Loaded with the map (hover card, charted list). Keep it small: the full ledger is in index.ts. */
export const meta: CountryMeta = {
  id: '554',
  iso3: 'NZL',
  name: 'New Zealand',
  nativeName: 'Aotearoa',
  capital: 'Wellington',
  flag,
  updated: '2026-12-26',
  facts,
};
