import type { CountryMeta } from '../../types';
import flag from './flag.svg';
import { facts } from './facts';

/** Loaded with the map (hover card, charted list). Keep it small: the full ledger is in index.ts. */
export const meta: CountryMeta = {
  id: '504',
  iso3: 'MAR',
  name: 'Morocco',
  nativeName: 'المغرب',
  capital: 'Rabat',
  flag,
  updated: '2026-12-26',
  facts,
};
