import type { CountryMeta } from '../../types';
import flag from './flag.svg';
import { facts } from './facts';

/** Loaded with the map (hover card, charted list). Keep it small: the full ledger is in index.ts. */
export const meta: CountryMeta = {
  id: '152',
  iso3: 'CHL',
  name: 'Chile',
  nativeName: 'Chile',
  capital: 'Santiago',
  flag,
  updated: '2026-12-27',
  facts,
};
