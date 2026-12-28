import type { CountryMeta } from '../../types';
import flag from './flag.svg';
import { facts } from './facts';

/** Loaded with the map (hover card, charted list). Keep it small: the full ledger is in index.ts. */
export const meta: CountryMeta = {
  id: '051',
  iso3: 'ARM',
  name: 'Armenia',
  nativeName: 'Հայաստան',
  capital: 'Yerevan',
  flag,
  updated: '2026-12-28',
  facts,
};
