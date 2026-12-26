import type { Badge } from '../data/badges';

/** João's paintings, assets/badges/<art>.webp, and the laurels that go round them, 1 (bronze) to 4 (crowned) */
const ART = import.meta.glob<string>('../assets/badges/**/*.webp', { eager: true, import: 'default' });

/** A badge. Not earned: faded into the parchment like a rank, and a secret one shows nothing. */
export function BadgeMedal({ badge }: { badge: Badge }) {
  const got = badge.level > 0;
  if (!got && badge.secret) return <span className="badge-medal secret" aria-hidden><b>?</b></span>;
  return (
    <span className={`badge-medal${got ? '' : ' unearned'}`} aria-hidden>
      <img src={ART[`../assets/badges/${badge.art}.webp`]} alt="" draggable={false} />
      {badge.laurel > 0 && <img className="laurels" src={ART[`../assets/badges/wreaths/${badge.laurel}.webp`]} alt="" draggable={false} />}
    </span>
  );
}
