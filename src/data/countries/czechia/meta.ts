import type { CountryMeta } from '../../types';
import flag from './flag.svg';
import { facts } from './facts';

/** Loaded with the map (hover card, charted list). Keep it small: the full ledger is in index.ts. */
export const meta: CountryMeta = {
  id: '203',
  iso3: 'CZE',
  name: 'Czechia',
  nativeName: 'Česko',
  capital: 'Prague',
  flag,
  updated: '2026-12-21',
  facts,
};
