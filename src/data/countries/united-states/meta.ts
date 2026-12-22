import type { CountryMeta } from '../../types';
import flag from './flag.svg';
import { facts } from './facts';

/** Loaded with the map (hover card, charted list). Keep it small: the full ledger is in index.ts. */
export const meta: CountryMeta = {
  id: '840',
  iso3: 'USA',
  name: 'United States',
  nativeName: 'United States of America',
  capital: 'Washington, D.C.',
  flag,
  updated: '2026-12-22',
  facts,
};
