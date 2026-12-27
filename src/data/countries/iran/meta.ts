import type { CountryMeta } from '../../types';
import flag from './flag.svg';
import { facts } from './facts';

/** Loaded with the map (hover card, charted list). Keep it small: the full ledger is in index.ts. */
export const meta: CountryMeta = {
  id: '364',
  iso3: 'IRN',
  name: 'Iran',
  nativeName: 'ایران',
  capital: 'Tehran',
  flag,
  updated: '2026-12-27',
  facts,
};
