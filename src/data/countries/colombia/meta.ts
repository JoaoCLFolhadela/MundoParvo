import type { CountryMeta } from '../../types';
import flag from './flag.svg';
import { facts } from './facts';

/** Loaded with the map (hover card, charted list). Keep it small: the full ledger is in index.ts. */
export const meta: CountryMeta = {
  id: '170',
  iso3: 'COL',
  name: 'Colombia',
  nativeName: 'Colombia',
  capital: 'Bogotá',
  flag,
  updated: '2026-12-26',
  facts,
};
