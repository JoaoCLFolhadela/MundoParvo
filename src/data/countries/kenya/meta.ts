import type { CountryMeta } from '../../types';
import flag from './flag.svg';
import { facts } from './facts';

/** Loaded with the map (hover card, charted list). Keep it small: the full ledger is in index.ts. */
export const meta: CountryMeta = {
  id: '404',
  iso3: 'KEN',
  name: 'Kenya',
  nativeName: 'Kenya',
  capital: 'Nairobi',
  flag,
  updated: '2026-12-27',
  facts,
};
