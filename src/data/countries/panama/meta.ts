import type { CountryMeta } from '../../types';
import flag from './flag.svg';
import { facts } from './facts';

/** Loaded with the map (hover card, charted list). Keep it small: the full ledger is in index.ts. */
export const meta: CountryMeta = {
  id: '591',
  iso3: 'PAN',
  name: 'Panama',
  nativeName: 'Panamá',
  capital: 'Panama City',
  flag,
  updated: '2026-12-28',
  facts,
};
