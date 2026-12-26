import type { CountryLedger } from '../../types';
import { economy } from './economy';
import { politics } from './politics';
import { population } from './population';
import { culture } from './culture';
import { geography } from './geography';

/** The full ledger; its header (name, flag, facts) is in meta.ts. */
export const andorra: CountryLedger = {
  economy,
  politics,
  population,
  culture,
  geography,
  unusual: [
    { title: "Two visitors as heads", text: "Its two princes are a Spanish bishop and the President of France, and neither lives there." },
    { title: "Two post offices", text: "France and Spain each run their own postal service in the country, side by side." },
    { title: "No plane, no train", text: "It has no airport and no working railway: nearly everyone arrives by road." },
    { title: "Catalan alone", text: "It is the only state where Catalan is the one official language." },
  ],
};
