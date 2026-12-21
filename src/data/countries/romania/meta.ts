import type { CountryMeta } from '../../types';
import flag from './flag.svg';
import { facts } from './facts';

/** Loaded with the map (hover card, charted list). Keep it small: the full ledger is in index.ts. */
export const meta: CountryMeta = {
  id: '642',
  iso3: 'ROU',
  name: 'Romania',
  nativeName: 'România',
  capital: 'Bucharest',
  flag,
  updated: '2026-12-21',
  facts,
};
