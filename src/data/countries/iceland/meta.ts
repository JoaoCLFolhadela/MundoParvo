import type { CountryMeta } from '../../types';
import flag from './flag.svg';
import { facts } from './facts';

/** Loaded with the map (hover card, charted list). Keep it small: the full ledger is in index.ts. */
export const meta: CountryMeta = {
  id: '352',
  iso3: 'ISL',
  name: 'Iceland',
  nativeName: 'Ísland',
  capital: 'Reykjavík',
  flag,
  updated: '2026-12-20',
  facts,
};
