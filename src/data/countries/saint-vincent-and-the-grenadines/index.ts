import type { CountryLedger } from '../../types';
import { economy } from './economy';
import { politics } from './politics';
import { population } from './population';
import { culture } from './culture';
import { geography } from './geography';

/** The full ledger; its header (name, flag, facts) is in meta.ts. */
export const saintvincentandthegrenadines: CountryLedger = {
  economy,
  politics,
  population,
  culture,
  geography,
};
