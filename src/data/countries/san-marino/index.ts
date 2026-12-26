import type { CountryLedger } from '../../types';
import { economy } from './economy';
import { politics } from './politics';
import { population } from './population';
import { culture } from './culture';
import { geography } from './geography';

/** The full ledger; its header (name, flag, facts) is in meta.ts. */
export const sanMarino: CountryLedger = {
  economy,
  politics,
  population,
  culture,
  geography,
  unusual: [
    { title: "An assembly of fathers", text: "Before parliament, the republic was run by the Arengo, a gathering of the heads of every family." },
    { title: "Salt from Italy", text: "Old conventions with Italy gave the republic a yearly allowance of sea salt, tobacco and matches in return for limits on what it produced." },
    { title: "Protected trees", text: "Cutting down any tree more than about 10 cm across is forbidden, so most trees are legally protected." },
    { title: "No formal prime minister", text: "The Secretary for Foreign Affairs acts much like a head of government without holding that title." },
  ],
};
