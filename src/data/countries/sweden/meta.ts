import type { CountryMeta } from '../../types';
import flag from './flag.svg';
import { facts } from './facts';

/** Loaded with the map (hover card, charted list). Keep it small: the full ledger is in index.ts. */
export const meta: CountryMeta = {
  id: '752',
  iso3: 'SWE',
  name: 'Sweden',
  nativeName: 'Sverige',
  capital: 'Stockholm',
  flag,
  updated: '2026-12-20',
  facts,
};
