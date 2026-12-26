import compass from '../assets/intro/compass.webp';
import planet from '../assets/intro/planet.webp';
import { earned, type Badge } from '../data/badges';
import { RankMedal } from './RankMedal';

/** A badge's painting is assets/badges/<id>.webp: dropping one in is all it takes */
const ART = import.meta.glob<string>('../assets/badges/*.webp', { eager: true, import: 'default' });

/** A badge. Not earned: faded into the parchment like a rank, and a secret one shows nothing. */
export function BadgeMedal({ badge }: { badge: Badge }) {
  const got = earned(badge);
  if (!got && badge.secret) return <span className="badge-medal secret" aria-hidden><b>?</b></span>;
  const art = ART[`../assets/badges/${badge.id}.webp`];
  return (
    <span className={`badge-medal${art ? '' : ' blank'}${got ? '' : ' unearned'}`} aria-hidden>
      {art ? <img src={art} alt="" draggable={false} />
        : badge.group === 'mind' ? <RankMedal index={0} />
        : <img src={badge.group === 'earth' ? compass : planet} alt="" draggable={false} />}
    </span>
  );
}
