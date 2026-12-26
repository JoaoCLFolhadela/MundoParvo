import { earned, type Badge } from '../data/badges';

/** João's paintings, one per badge: assets/badges/<id>.webp */
const ART = import.meta.glob<string>('../assets/badges/*.webp', { eager: true, import: 'default' });

/** A badge. Not earned: faded into the parchment like a rank, and a secret one shows nothing. */
export function BadgeMedal({ badge }: { badge: Badge }) {
  const got = earned(badge);
  if (!got && badge.secret) return <span className="badge-medal secret" aria-hidden><b>?</b></span>;
  return (
    <span className={`badge-medal${got ? '' : ' unearned'}`} aria-hidden>
      <img src={ART[`../assets/badges/${badge.id}.webp`]} alt="" draggable={false} />
    </span>
  );
}
