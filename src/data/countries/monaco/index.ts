import type { CountryLedger } from '../../types';
import { economy } from './economy';
import { politics } from './politics';
import { population } from './population';
import { culture } from './culture';
import { geography } from './geography';

/** The full ledger; its header (name, flag, facts) is in meta.ts. */
export const monaco: CountryLedger = {
  economy,
  politics,
  population,
  culture,
  geography,
  unusual: [
    { title: "A prince who says no", text: "The monarch still governs, and in 2025 he stopped a parliament proposal to legalise abortion." },
    { title: "Citizens first", text: "Citizens, only about a quarter of residents, get priority for jobs and for state-owned flats." },
    { title: "No debt", text: "The state borrows nothing and puts its surpluses into a reserve fund." },
    { title: "A casino state company", text: "The government owns most of the company that runs the famous casino and grand hotels." },
  ],
};
