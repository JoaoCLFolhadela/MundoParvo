import type { CountryMeta } from '../../types';
import flag from './flag.svg';
import { facts } from './facts';

/** Loaded with the map (hover card, charted list). Keep it small: the full ledger is in index.ts. */
export const meta: CountryMeta = {
  id: '214',
  iso3: 'DOM',
  name: 'Dominican Republic',
  nativeName: 'República Dominicana',
  capital: 'Santo Domingo',
  flag,
  updated: '2026-12-27',
  facts,
};
