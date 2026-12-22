import type { CountryMeta } from '../../types';
import flag from './flag.svg';
import { facts } from './facts';

/** Loaded with the map (hover card, charted list). Keep it small: the full ledger is in index.ts. */
export const meta: CountryMeta = {
  id: '578',
  iso3: 'NOR',
  name: 'Norway',
  nativeName: 'Norge / Noreg',
  capital: 'Oslo',
  flag,
  updated: '2026-12-22',
  facts,
};
