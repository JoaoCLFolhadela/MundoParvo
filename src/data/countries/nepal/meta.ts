import type { CountryMeta } from '../../types';
import flag from './flag.svg';
import { facts } from './facts';

/** Loaded with the map (hover card, charted list). Keep it small: the full ledger is in index.ts. */
export const meta: CountryMeta = {
  id: '524',
  iso3: 'NPL',
  name: 'Nepal',
  nativeName: 'नेपाल',
  capital: 'Kathmandu',
  flag,
  updated: '2026-12-28',
  facts,
};
