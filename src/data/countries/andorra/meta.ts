import type { CountryMeta } from '../../types';
import flag from './flag.svg';
import { facts } from './facts';

/** Loaded with the map (hover card, charted list). Keep it small: the full ledger is in index.ts. */
export const meta: CountryMeta = {
  id: '020',
  iso3: 'AND',
  name: 'Andorra',
  nativeName: 'Principat d’Andorra',
  capital: 'Andorra la Vella',
  flag,
  updated: '2026-12-25',
  facts,
};
