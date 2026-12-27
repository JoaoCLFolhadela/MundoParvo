import type { Badge } from '../data/badges';

/** João's paintings: assets/badges/<art>.webp */
const ART = import.meta.glob<string>('../assets/badges/*.webp', { eager: true, import: 'default' });

/** A badge. Not earned: faded into the parchment like a rank, and a secret one shows nothing. */
export function BadgeMedal({ badge }: { badge: Badge }) {
  const got = badge.level > 0;
  if (!got && badge.secret) return <span className="badge-medal secret" aria-hidden><b>?</b></span>;
  const art = ART[`../assets/badges/${badge.art}.webp`];
  return (
    <span className={`badge-medal${art ? '' : ' unpainted'}${got ? '' : ' unearned'}${badge.art.endsWith('-6') ? ' crowned' : ''}`} aria-hidden>
      {art ? <img src={art} alt="" draggable={false} /> : (
        // Stands in until the painting is made: a falling feather
        <svg viewBox="0 0 24 24"><path d="M5 20C7 12 11 6 20 3c0 9-5 14-12 14M4 22l9-12" /></svg>
      )}
    </span>
  );
}
