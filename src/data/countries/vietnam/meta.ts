import type { CountryMeta } from '../../types';
import flag from './flag.svg';
import { facts } from './facts';

/** Loaded with the map (hover card, charted list). Keep it small: the full ledger is in index.ts. */
export const meta: CountryMeta = {
  id: '704',
  iso3: 'VNM',
  name: 'Vietnam',
  nativeName: 'Việt Nam',
  capital: 'Hanoi',
  flag,
  updated: '2026-12-26',
  facts,
};
