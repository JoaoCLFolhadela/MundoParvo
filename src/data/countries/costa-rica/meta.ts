import type { CountryMeta } from '../../types';
import flag from './flag.svg';
import { facts } from './facts';

/** Loaded with the map (hover card, charted list). Keep it small: the full ledger is in index.ts. */
export const meta: CountryMeta = {
  id: '188',
  iso3: 'CRI',
  name: 'Costa Rica',
  nativeName: 'Costa Rica',
  capital: 'San José',
  flag,
  updated: '2026-12-28',
  facts,
};
