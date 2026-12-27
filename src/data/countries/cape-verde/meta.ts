import type { CountryMeta } from '../../types';
import flag from './flag.svg';
import { facts } from './facts';

/** Loaded with the map (hover card, charted list). Keep it small: the full ledger is in index.ts. */
export const meta: CountryMeta = {
  id: '132',
  iso3: 'CPV',
  name: 'Cape Verde',
  nativeName: 'Cabo Verde',
  capital: 'Praia',
  flag,
  updated: '2026-12-26',
  facts,
};
