import type { TemperamentId } from './types';

/** One plain sentence per Temperament axis, shown on hover over its name. */
export const TEMPERAMENT_INFO: Record<TemperamentId, string> = {
  powerDistance: 'How much people accept rank, and expect bosses and elders to be obeyed.',
  individualism: 'Whether people put themselves first, or their family and group.',
  achievement: 'Whether winning and success drive people, or consensus and quality of life.',
  uncertainty: 'How much people dislike the unknown and lean on rules and security.',
  longTerm: 'Whether people plan and save for the future, or hold to tradition and quick results.',
  indulgence: 'How freely people let themselves enjoy life and have fun.',
  trust: 'Share of people who say "most people can be trusted".',
};
