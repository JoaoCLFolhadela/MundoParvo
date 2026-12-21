import type { CountryMeta } from '../../types';
import flag from './flag.svg';
import { facts } from './facts';

/** Loaded with the map (hover card, charted list). Keep it small: the full ledger is in index.ts. */
export const meta: CountryMeta = {
  id: '380',
  iso3: 'ITA',
  name: 'Italy',
  nativeName: 'Italia',
  capital: 'Rome',
  flag,
  updated: '2026-12-20',
  facts,
};
