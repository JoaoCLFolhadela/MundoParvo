import type { Confidence } from './types';

/** How a dot reads. "fact" is a name, a law or a recorded measure: nobody estimated it. */
export type Grade = Confidence | 'fact';

export const GRADE_TEXT: Record<Grade, string> = {
  official: 'Official figure',
  computed: 'Calculated from official figures',
  estimate: 'Estimate',
  fact: 'Reference fact',
};

/**
 * Ledger rows that hold a classification, a name or a recorded measure. The data grades some of them
 * "estimate" only because their source is not a national office; the word would mislead on screen.
 */
const FACTS = new Set([
  'Type', 'Mean temperature', 'Record high', 'Record low', 'Rainfall', 'Main hazard',
  'Area', 'Coastline', 'Land border', 'Neighbours', 'Sea zone', 'Highest point', 'Lowest point', 'Mean elevation',
  'Longest river', 'Commonest tree', 'Forest cover', 'Agricultural land', 'Protected land',
  'Languages', 'National day', 'UNESCO World Heritage sites', 'Credit rating',
]);

export const gradeOf = (c: Confidence, label?: string, law?: boolean): Grade =>
  c === 'estimate' && (law || (label !== undefined && FACTS.has(label))) ? 'fact' : c;
