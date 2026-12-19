import type { CountryMeta } from '../../types';
import flag from './flag.svg';
import { facts } from './facts';

/** Loaded with the map (hover card, charted list). Keep it small: the full ledger is in index.ts. */
export const meta: CountryMeta = {
  id: '528',
  iso3: 'NLD',
  name: 'Netherlands',
  nativeName: 'Nederland',
  capital: 'Amsterdam',
  flag,
  updated: '2026-12-18',
  facts,
};
