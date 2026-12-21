import type { CountryMeta } from '../../types';
import flag from './flag.svg';
import { facts } from './facts';

/** Loaded with the map (hover card, charted list). Keep it small: the full ledger is in index.ts. */
export const meta: CountryMeta = {
  id: '703',
  iso3: 'SVK',
  name: 'Slovakia',
  nativeName: 'Slovensko',
  capital: 'Bratislava',
  flag,
  updated: '2026-12-21',
  facts,
};
