import { RANKS } from '../data/ranks';

/** João's shields, one per rank, all cropped alike so the shield itself is the same size in each. */
const ART = import.meta.glob<string>('../assets/ranks/*.webp', { eager: true, import: 'default' });

/** A rank's shield. Not earned yet: faded into the parchment. */
export function RankMedal({ index, unearned }: { index: number; unearned?: boolean }) {
  return <img className={`medal${unearned ? ' unearned' : ''}`} src={ART[`../assets/ranks/${RANKS[index].art}.webp`]} alt="" draggable={false} />;
}
