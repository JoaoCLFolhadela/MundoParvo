import type { CountryMeta } from '../../types';
import flag from './flag.svg';
import { facts } from './facts';

/** Loaded with the map (hover card, charted list). Keep it small: the full ledger is in index.ts. */
export const meta: CountryMeta = {
  id: '246',
  iso3: 'FIN',
  name: 'Finland',
  nativeName: 'Suomen tasavalta',
  capital: 'Helsinki',
  flag,
  updated: '2026-12-20',
  facts,
};
