import type { CountryMeta } from '../../types';
import flag from './flag.svg';
import { facts } from './facts';

/** Loaded with the map (hover card, charted list). Keep it small: the full ledger is in index.ts. */
export const meta: CountryMeta = {
  id: '834',
  iso3: 'TZA',
  name: 'Tanzania',
  nativeName: 'Tanzania',
  capital: 'Dodoma',
  flag,
  updated: '2026-12-27',
  facts,
};
