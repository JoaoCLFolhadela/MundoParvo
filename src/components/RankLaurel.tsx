import { useState } from 'react';
import { ordinal } from '../data/indicators';

/**
 * World-rank laurel: a coin with the rank, wrapped in a wreath that grows the higher a country stands.
 *   1st          imperial: full golden wreath, closed by a star
 *   top 10%      gold: full golden wreath
 *   top 25%      silver coin, green wreath
 *   top half     bronze coin, short sprigs
 *   lower half   iron coin, no wreath
 * "of N" and the source sit in a small note shown on hover, focus or tap.
 */
export type LaurelTier = 'first' | 'gold' | 'silver' | 'bronze' | 'iron';

function laurelTier(rank: number, of: number): LaurelTier {
  if (rank === 1) return 'first';
  const p = rank / of;
  return p <= 0.1 ? 'gold' : p <= 0.25 ? 'silver' : p <= 0.5 ? 'bronze' : 'iron';
}

const LEAVES: Record<LaurelTier, number> = { first: 7, gold: 7, silver: 5, bronze: 3, iron: 0 };
const R = 11.9; // wreath radius in the 30×30 box

/** One branch of leaves, climbing from the bottom of the coin up one side. */
function Branch({ side, n }: { side: 1 | -1; n: number }) {
  const leaves = [];
  const step = n > 5 ? 22 : 24;
  for (let i = 0; i < n; i++) {
    const f = 28 + i * step; // degrees from straight down
    const rad = (f * Math.PI) / 180;
    const x = 15 + side * R * Math.sin(rad);
    const y = 15 + R * Math.cos(rad);
    leaves.push(
      <ellipse key={i} cx={x.toFixed(2)} cy={y.toFixed(2)} rx="1.65" ry="3.3" transform={`rotate(${(side * (90 - f)).toFixed(1)} ${x.toFixed(2)} ${y.toFixed(2)})`} />,
    );
  }
  const at = (deg: number) => {
    const a = (deg * Math.PI) / 180;
    return `${(15 + side * R * Math.sin(a)).toFixed(2)} ${(15 + R * Math.cos(a)).toFixed(2)}`;
  };
  // Stem follows the wreath circle from near the bottom to the last leaf
  const stem = `M${at(6)} A${R} ${R} 0 0 ${side === 1 ? 0 : 1} ${at(28 + (n - 1) * step)}`;
  return (
    <g>
      <path className="stem" d={stem} />
      {leaves}
    </g>
  );
}

export function RankLaurel({ rank, of, detail }: { rank: number; of: number; detail?: string }) {
  const [open, setOpen] = useState(false);
  const tier = laurelTier(rank, of);
  const n = LEAVES[tier];
  const label = `${ordinal(rank)} of ${of}`;
  return (
    <span
      className={`laurel t-${tier}${open ? ' open' : ''}`}
      tabIndex={0}
      role="note"
      aria-label={detail ? `${label}. ${detail}` : label}
      onClick={(e) => {
        // A tap shows the note instead of folding the ledger line it sits in
        e.stopPropagation();
        setOpen((o) => !o);
      }}
      onPointerLeave={(e) => e.pointerType === 'mouse' && setOpen(false)}
      onBlur={() => setOpen(false)}
    >
      <svg viewBox="0 0 30 30" aria-hidden>
        {n > 0 && (
          <g className="wreath">
            <Branch side={-1} n={n} />
            <Branch side={1} n={n} />
          </g>
        )}
        {tier === 'first' && <path className="star" d="M15 0.6l1.15 2.35 2.6.38-1.88 1.83.44 2.58L15 6.52l-2.31 1.22.44-2.58-1.88-1.83 2.6-.38z" />}
        <circle className="coin" cx="15" cy="15" r="8.5" />
        <circle className="coin-rim" cx="15" cy="15" r="7.2" />
      </svg>
      <b className={rank >= 100 ? 'long' : undefined}>{rank}</b>
      <span className="laurel-note" role="tooltip">
        <strong>{label}</strong>
        {detail && <small>{detail}</small>}
      </span>
    </span>
  );
}
