import type { Stat } from './types';

/** So small that many series skip them: their ledgers leave out a row with no figure instead of showing it empty. */
const MICROSTATES = new Set(['AND', 'LIE', 'MCO', 'SMR']);

export const hasFigure = (iso3: string, stat: Stat) => !(MICROSTATES.has(iso3) && stat.value === 'No comparable figure');
