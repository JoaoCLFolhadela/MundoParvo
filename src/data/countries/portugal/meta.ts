import type { CountryMeta } from '../../types';
import flag from './flag.svg';
import { facts } from './facts';

/** Loaded with the map (hover card, charted list). Keep it small: the full ledger is in index.ts. */
export const meta: CountryMeta = {
  id: '620',
  iso3: 'PRT',
  name: 'Portugal',
  nativeName: 'República Portuguesa',
  capital: 'Lisbon',
  flag,
  updated: '2026-12-22',
  facts,
};
