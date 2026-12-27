import type { CountryMeta } from '../../types';
import flag from './flag.svg';
import { facts } from './facts';

/** Loaded with the map (hover card, charted list). Keep it small: the full ledger is in index.ts. */
export const meta: CountryMeta = {
  id: '458',
  iso3: 'MYS',
  name: 'Malaysia',
  nativeName: 'Malaysia',
  capital: 'Kuala Lumpur',
  flag,
  updated: '2026-12-27',
  facts,
};
