import type { CountryMeta } from '../../types';
import flag from './flag.svg';
import { facts } from './facts';

/** Loaded with the map (hover card, charted list). Keep it small: the full ledger is in index.ts. */
export const meta: CountryMeta = {
  id: '320',
  iso3: 'GTM',
  name: 'Guatemala',
  nativeName: 'Guatemala',
  capital: 'Guatemala City',
  flag,
  updated: '2026-12-28',
  facts,
};
