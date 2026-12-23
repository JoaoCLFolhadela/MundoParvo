import type { CountryMeta } from '../../types';
import flag from './flag.svg';
import { facts } from './facts';

/** Loaded with the map (hover card, charted list). Keep it small: the full ledger is in index.ts. */
export const meta: CountryMeta = {
  id: '710',
  iso3: 'ZAF',
  name: 'South Africa',
  nativeName: 'South Africa',
  capital: 'Pretoria',
  flag,
  updated: '2026-12-22',
  facts,
};
