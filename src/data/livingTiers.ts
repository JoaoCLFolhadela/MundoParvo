/**
 * Standard of living tiers: one overall score from 0 to 100 (the Human Development Index × 100),
 * placed in one of eight tiers, each with its own medallion. The metal climbs with the tier:
 * iron, bronze, silver, gold, two tiers each.
 */
export const LIVING_TIERS = [
  { name: 'Destitute', from: 0, metal: 'iron' },
  { name: 'Hard-pressed', from: 45, metal: 'iron' },
  { name: 'Getting by', from: 55, metal: 'bronze' },
  { name: 'Modest', from: 65, metal: 'bronze' },
  { name: 'Comfortable', from: 73, metal: 'silver' },
  { name: 'Well-off', from: 80, metal: 'silver' },
  { name: 'Affluent', from: 87, metal: 'gold' },
  { name: 'Gilded', from: 94, metal: 'gold' },
] as const;

export const tierOfScore = (score: number) => LIVING_TIERS.reduce((t, x, i) => (score >= x.from ? i : t), 0);
