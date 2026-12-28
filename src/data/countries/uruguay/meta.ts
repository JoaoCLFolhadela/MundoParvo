import type { CountryMeta } from '../../types';
import flag from './flag.svg';
import { facts } from './facts';

/** Loaded with the map (hover card, charted list). Keep it small: the full ledger is in index.ts. */
export const meta: CountryMeta = {
  id: '858',
  iso3: 'URY',
  name: 'Uruguay',
  nativeName: 'Uruguay',
  capital: 'Montevideo',
  flag,
  updated: '2026-12-28',
  facts,
};
