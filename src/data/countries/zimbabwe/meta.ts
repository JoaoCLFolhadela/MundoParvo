import type { CountryMeta } from '../../types';
import flag from './flag.svg';
import { facts } from './facts';

/** Loaded with the map (hover card, charted list). Keep it small: the full ledger is in index.ts. */
export const meta: CountryMeta = {
  id: '716',
  iso3: 'ZWE',
  name: 'Zimbabwe',
  nativeName: 'Zimbabwe',
  capital: 'Harare',
  flag,
  updated: '2026-12-28',
  facts,
};
