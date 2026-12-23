import { RANKS } from '../data/ranks';
import { LayerIcon } from './LayerIcons';

/** A rank's coin. Not earned yet: pressed in parchment instead of metal. */
export function RankMedal({ index, unearned }: { index: number; unearned?: boolean }) {
  const r = RANKS[index];
  return (
    <span className={`medal ${unearned ? 'unearned' : r.metal}`} aria-hidden>
      <LayerIcon id={r.icon} />
    </span>
  );
}
