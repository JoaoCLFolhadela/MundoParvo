import type { CountryMeta } from '../../types';
import flag from './flag.svg';
import { facts } from './facts';

/** Loaded with the map (hover card, charted list). Keep it small: the full ledger is in index.ts. */
export const meta: CountryMeta = {
  id: '440',
  iso3: 'LTU',
  name: 'Lithuania',
  nativeName: 'Lietuva',
  capital: 'Vilnius',
  flag,
  updated: '2026-12-20',
  facts,
};
