import type { CountryMeta } from '../../types';
import flag from './flag.svg';
import { facts } from './facts';

/** Loaded with the map (hover card, charted list). Keep it small: the full ledger is in index.ts. */
export const meta: CountryMeta = {
  id: '158',
  iso3: 'TWN',
  name: 'Taiwan',
  nativeName: '臺灣',
  capital: 'Taipei',
  flag,
  updated: '2026-12-28',
  facts,
};
