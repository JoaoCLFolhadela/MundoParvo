import type { CountryMeta } from '../../types';
import flag from './flag.svg';
import { facts } from './facts';

/** Loaded with the map (hover card, charted list). Keep it small: the full ledger is in index.ts. */
export const meta: CountryMeta = {
  id: '040',
  iso3: 'AUT',
  name: 'Austria',
  nativeName: 'Republik Österreich',
  capital: 'Vienna',
  flag,
  updated: '2026-12-18',
  facts,
};
