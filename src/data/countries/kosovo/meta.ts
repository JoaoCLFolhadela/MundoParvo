import type { CountryMeta } from '../../types';
import flag from './flag.svg';
import { facts } from './facts';

/** Loaded with the map (hover card, charted list). Keep it small: the full ledger is in index.ts. */
export const meta: CountryMeta = {
  id: '983',
  iso3: 'XKX',
  name: 'Kosovo',
  nativeName: 'Kosova',
  capital: 'Pristina',
  flag,
  updated: '2026-12-26',
  facts,
};
