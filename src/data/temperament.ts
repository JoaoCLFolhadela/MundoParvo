import type { TemperamentId } from './types';

/**
 * Plain-language explanation of each Temperament axis, shared by every country.
 * `what` says what the axis measures; `low` and `high` describe everyday life at each end.
 */
export const TEMPERAMENT_INFO: Record<TemperamentId, { what: string; low: string; high: string }> = {
  powerDistance: {
    what: 'How much people accept that power is shared unequally, and expect bosses, elders and officials to be obeyed.',
    low: 'Bosses are approachable and called by first name, staff speak up, and status symbols matter little.',
    high: 'Titles and rank matter, decisions come from the top, and contradicting a superior in public is rare.',
  },
  individualism: {
    what: 'Whether people see themselves first as individuals or as members of a family, clan or group.',
    low: 'Loyalty to family and close circle comes first; jobs, favours and trust often run through personal networks.',
    high: 'People are expected to look after themselves; personal opinion, privacy and self-reliance are valued.',
  },
  achievement: {
    what: 'What drives people: winning and standing out, or caring for others and quality of life. Hofstede called it "masculinity".',
    low: 'Consensus, modesty and free time are valued; showing off is frowned on and work is a means to live.',
    high: 'Ambition, competition and visible success are admired; people live to work and want to be the best.',
  },
  uncertainty: {
    what: 'How uncomfortable people feel with the unknown, and how much they rely on rules, plans and experts to avoid it.',
    low: 'People are relaxed about ambiguity, change jobs easily, and dislike more rules than strictly needed.',
    high: 'Detailed rules, paperwork and security are wanted, even if not always followed; change and risk cause stress.',
  },
  longTerm: {
    what: 'Whether people focus on the future (saving, adapting) or on the past and present (tradition, quick results).',
    low: 'Respect for tradition and a sense of fixed truths; people want quick results and spend rather than save.',
    high: 'Pragmatic and adaptable; people save, invest in education and accept slow, steady reward.',
  },
  indulgence: {
    what: 'How freely people allow themselves to enjoy life and have fun, versus keeping desires in check under strict social norms.',
    low: 'A sense that leisure should be earned; people can seem cynical or pessimistic and feel their time is not their own.',
    high: 'Optimism, leisure and treating oneself are seen as normal and good; people feel in control of their lives.',
  },
  trust: {
    what: 'The share of people who say "most people can be trusted" rather than "you need to be very careful" in a large survey.',
    low: 'Strangers are met with caution; deals lean on contracts, guarantees and people you already know.',
    high: 'People assume good faith: lost wallets come back, doors stay unlocked and business runs on a handshake.',
  },
};

/** One phrase placing a score on its axis, e.g. "leans clearly toward Hierarchical". */
export function temperamentReading(score: number, low: string, high: string) {
  if (score >= 45 && score <= 55) return 'sits in the middle of the scale';
  const end = score > 50 ? high : low;
  const far = Math.abs(score - 50);
  const strength = far >= 35 ? 'very strongly' : far >= 20 ? 'clearly' : 'slightly';
  return `leans ${strength} toward "${end}"`;
}
