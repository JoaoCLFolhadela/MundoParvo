import type { CountryMeta } from '../../types';
import flag from './flag.svg';
import { facts } from './facts';

/** Loaded with the map (hover card, charted list). Keep it small: the full ledger is in index.ts. */
export const meta: CountryMeta = {
  id: '233',
  iso3: 'EST',
  name: 'Estonia',
  nativeName: 'Eesti',
  capital: 'Tallinn',
  flag,
  updated: '2026-12-20',
  facts,
};
