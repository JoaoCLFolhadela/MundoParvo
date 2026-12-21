import type { CountryMeta } from '../../types';
import flag from './flag.svg';
import { facts } from './facts';

/** Loaded with the map (hover card, charted list). Keep it small: the full ledger is in index.ts. */
export const meta: CountryMeta = {
  id: '498',
  iso3: 'MDA',
  name: 'Moldova',
  nativeName: 'Moldova',
  capital: 'Chișinău',
  flag,
  updated: '2026-12-21',
  facts,
};
