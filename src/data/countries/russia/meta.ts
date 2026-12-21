import type { CountryMeta } from '../../types';
import flag from './flag.svg';
import { facts } from './facts';

/** Loaded with the map (hover card, charted list). Keep it small: the full ledger is in index.ts. */
export const meta: CountryMeta = {
  id: '643',
  iso3: 'RUS',
  name: 'Russia',
  nativeName: 'Россия',
  capital: 'Moscow',
  flag,
  updated: '2026-12-21',
  facts,
};
