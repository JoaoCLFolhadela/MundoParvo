import type { CountryMeta } from '../../types';
import flag from './flag.svg';
import { facts } from './facts';

/** Loaded with the map (hover card, charted list). Keep it small: the full ledger is in index.ts. */
export const meta: CountryMeta = {
  id: '854',
  iso3: 'BFA',
  name: 'Burkina Faso',
  nativeName: 'Burkina Faso',
  capital: 'Ouagadougou',
  flag,
  updated: '2026-12-28',
  facts,
};
