import type { CountryMeta } from '../../types';
import flag from './flag.svg';
import { facts } from './facts';

/** Loaded with the map (hover card, charted list). Keep it small: the full ledger is in index.ts. */
export const meta: CountryMeta = {
  id: '112',
  iso3: 'BLR',
  name: 'Belarus',
  nativeName: 'Беларусь',
  capital: 'Minsk',
  flag,
  updated: '2026-12-21',
  facts,
};
