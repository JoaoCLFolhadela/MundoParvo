import { useId, useState } from 'react';
import { ordinal } from '../data/indicators';
import { LEAVES_LEFT, LEAVES_RIGHT } from './laurelLeaves';

/**
 * World-rank laurel: a metal coin with the rank, wrapped in a wreath that grows the higher a country stands.
 *   1st          golden wreath, star in its crown
 *   top 10%      full golden wreath
 *   top 25%      silver coin, green wreath to the shoulders
 *   top half     bronze coin, short green sprigs
 *   lower half   iron coin, no wreath
 * "Nth of M" shows in a small note on hover, focus or tap.
 */
type Tier = 'first' | 'gold' | 'silver' | 'bronze' | 'iron';

function tierOf(rank: number, of: number): Tier {
  if (rank === 1) return 'first';
  const p = rank / of;
  return p <= 0.1 ? 'gold' : p <= 0.25 ? 'silver' : p <= 0.5 ? 'bronze' : 'iron';
}

// Leaves per side, counted from the bottom of the wreath (19 = full)
const LEAF_COUNT: Record<Tier, number> = { first: 19, gold: 19, silver: 14, bronze: 8, iron: 0 };

// Coin and star, in the wreath's own coordinates
const CX = 297.6;
const CY = 418;
const STAR = (() => {
  const pts = [];
  for (let i = 0; i < 10; i++) {
    const r = i % 2 ? 31 : 76;
    const a = (Math.PI / 5) * i - Math.PI / 2;
    pts.push(`${(CX + r * Math.cos(a)).toFixed(1)},${(196 + r * Math.sin(a)).toFixed(1)}`);
  }
  return `M${pts.join('L')}Z`;
})();

export function RankLaurel({ rank, of }: { rank: number; of: number }) {
  const [open, setOpen] = useState(false);
  const id = useId().replace(/:/g, '');
  const tier = tierOf(rank, of);
  const n = LEAF_COUNT[tier];
  const golden = tier === 'gold' || tier === 'first';
  const label = `${ordinal(rank)} of ${of}`;
  const long = String(rank).length >= 3;
  return (
    <span
      className={`laurel t-${tier}${open ? ' open' : ''}`}
      tabIndex={0}
      role="note"
      aria-label={label}
      onClick={(e) => {
        // A tap shows the note instead of folding the ledger line it sits in
        e.stopPropagation();
        setOpen((o) => !o);
      }}
      onPointerLeave={(e) => e.pointerType === 'mouse' && setOpen(false)}
      onBlur={() => setOpen(false)}
    >
      <svg viewBox="-20 140 635 560" aria-hidden>
        <defs>
          <linearGradient id={`${id}l`} x1="0" y1="0" x2="1" y2="1">
            {golden ? (
              <>
                <stop offset="0" stopColor="#fff0a8" />
                <stop offset="0.45" stopColor="#e2b23c" />
                <stop offset="1" stopColor="#9a6b12" />
              </>
            ) : (
              <>
                <stop offset="0" stopColor="#9cc25a" />
                <stop offset="0.5" stopColor="#5e8a2c" />
                <stop offset="1" stopColor="#35561a" />
              </>
            )}
          </linearGradient>
          <radialGradient id={`${id}c`} cx="0.38" cy="0.32" r="0.75">
            <stop offset="0" stopColor="var(--c1)" />
            <stop offset="0.55" stopColor="var(--c2)" />
            <stop offset="1" stopColor="var(--c3)" />
          </radialGradient>
        </defs>
        {n > 0 && (
          <g className="wreath" fill={`url(#${id}l)`}>
            {LEAVES_LEFT.slice(0, n).map((d, i) => <path key={`l${i}`} d={d} />)}
            {LEAVES_RIGHT.slice(0, n).map((d, i) => <path key={`r${i}`} d={d} />)}
          </g>
        )}
        <circle className="coin" cx={CX} cy={CY} r="168" fill={`url(#${id}c)`} />
        <circle className="coin-rim" cx={CX} cy={CY} r="146" />
        <text
          x={CX}
          y={CY}
          dy="0.36em"
          textAnchor="middle"
          className="coin-num"
          fontSize={long ? 162 : 196}
          {...(long ? { textLength: 250, lengthAdjust: 'spacingAndGlyphs' } : {})}
        >
          {rank}
        </text>
        {/* The star sits over the coin's rim, like a crest on a medal */}
        {tier === 'first' && <path className="star" d={STAR} fill={`url(#${id}c)`} />}
      </svg>
      <span className="laurel-note" role="tooltip">{label}</span>
    </span>
  );
}
