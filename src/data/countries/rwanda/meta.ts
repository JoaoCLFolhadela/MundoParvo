import type { CountryMeta } from '../../types';
import flag from './flag.svg';
import { facts } from './facts';

/** Loaded with the map (hover card, charted list). Keep it small: the full ledger is in index.ts. */
export const meta: CountryMeta = {
  id: '646',
  iso3: 'RWA',
  name: 'Rwanda',
  nativeName: 'u Rwanda',
  capital: 'Kigali',
  flag,
  updated: '2026-12-28',
  facts,
};
