import type { CountryMeta } from '../../types';
import flag from './flag.svg';
import { facts } from './facts';

/** Loaded with the map (hover card, charted list). Keep it small: the full ledger is in index.ts. */
export const meta: CountryMeta = {
  id: '496',
  iso3: 'MNG',
  name: 'Mongolia',
  nativeName: 'Монгол Улс',
  capital: 'Ulaanbaatar',
  flag,
  updated: '2026-12-28',
  facts,
};
