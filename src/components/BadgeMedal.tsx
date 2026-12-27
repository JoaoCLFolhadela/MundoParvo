import type { Badge } from '../data/badges';

/** João's paintings: assets/badges/<art>.webp */
const ART = import.meta.glob<string>('../assets/badges/*.webp', { eager: true, import: 'default' });

/** A badge. Not earned: faded into the parchment like a rank, and a secret one shows nothing. */
export function BadgeMedal({ badge }: { badge: Badge }) {
  const got = badge.level > 0;
  if (!got && badge.secret) return <span className="badge-medal secret" aria-hidden><b>?</b></span>;
  return (
    <span className={`badge-medal${got ? '' : ' unearned'}${badge.art.endsWith('-6') ? ' crowned' : ''}`} aria-hidden>
      {/* A page left open over an update asks for paintings that are gone: it offers to reload (Catch.tsx) */}
      <img src={ART[`../assets/badges/${badge.art}.webp`]} alt="" draggable={false} onError={() => window.dispatchEvent(new Event('atlas:missing'))} />
    </span>
  );
}
