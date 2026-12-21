import type { CountryMeta } from '../../types';
import flag from './flag.svg';
import { facts } from './facts';

/** Loaded with the map (hover card, charted list). Keep it small: the full ledger is in index.ts. */
export const meta: CountryMeta = {
  id: '008',
  iso3: 'ALB',
  name: 'Albania',
  nativeName: 'Republika e Shqipërisë',
  capital: 'Tirana',
  flag,
  updated: '2026-12-21',
  facts,
};
