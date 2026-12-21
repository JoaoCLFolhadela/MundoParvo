import type { CountryMeta } from '../../types';
import flag from './flag.svg';
import { facts } from './facts';

/** Loaded with the map (hover card, charted list). Keep it small: the full ledger is in index.ts. */
export const meta: CountryMeta = {
  id: '428',
  iso3: 'LVA',
  name: 'Latvia',
  nativeName: 'Latvija',
  capital: 'Riga',
  flag,
  updated: '2026-12-20',
  facts,
};
