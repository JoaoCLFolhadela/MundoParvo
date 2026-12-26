import type { CountryLedger } from '../../types';
import { economy } from './economy';
import { politics } from './politics';
import { population } from './population';
import { culture } from './culture';
import { geography } from './geography';

/** The full ledger; its header (name, flag, facts) is in meta.ts. */
export const liechtenstein: CountryLedger = {
  economy,
  politics,
  population,
  culture,
  geography,
  unusual: [
    { title: "A village may leave", text: "The constitution lets any of its communes start the process of leaving the state." },
    { title: "Voters can end the monarchy", text: "A people’s initiative can force a vote on abolishing the princely house." },
    { title: "A prince who can sack", text: "The Prince can dismiss the whole government and veto any law." },
    { title: "Borrowed money and border", text: "It uses the Swiss franc and shares a customs union with Switzerland." },
  ],
};
