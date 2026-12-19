import type { CountryMeta } from '../../types';
import flag from './flag.svg';
import { facts } from './facts';

/** Loaded with the map (hover card, charted list). Keep it small: the full ledger is in index.ts. */
export const meta: CountryMeta = {
  id: '826',
  iso3: 'GBR',
  name: 'United Kingdom',
  nativeName: 'United Kingdom of Great Britain and Northern Ireland',
  capital: 'London',
  flag,
  updated: '2026-12-18',
  facts,
};
