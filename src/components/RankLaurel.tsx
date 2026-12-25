import { useCallback, useId, useState, type MouseEvent, type PointerEvent } from 'react';
import { ordinal } from '../data/indicators';
import { useTapAway } from '../hooks/useTapAway';
import { LEAVES_LEFT, LEAVES_RIGHT } from './laurelLeaves';

/**
 * World-rank laurel: a metal coin with the rank, wrapped in a wreath that grows the higher a country stands.
 *   1st/2nd/3rd  a large gold / silver / bronze star overlapping the top of the coin
 *   1st          golden wreath
 *   2nd/3rd      full golden wreath, gold coin
 *   top 10%      full golden wreath
 *   top 25%      silver coin, green wreath to the shoulders
 *   top half     bronze coin, short green sprigs
 *   lower half   iron coin, no wreath
 * "Nth of M" shows in a small note on hover, focus or tap. `quiet` drops the note and the tap, for
 * places that already spell the rank out beside it or sit inside a button (the Trends window).
 */
type Tier = 'first' | 'gold' | 'silver' | 'bronze' | 'iron';

function tierOf(rank: number, of: number): Tier {
  if (rank === 1) return 'first';
  // A podium place is always gold-tier, however few countries are ranked (3rd of 27 is only top 11%)
  if (rank <= 3) return 'gold';
  const p = rank / of;
  return p <= 0.1 ? 'gold' : p <= 0.25 ? 'silver' : p <= 0.5 ? 'bronze' : 'iron';
}

// Leaves per side, counted from the bottom of the wreath (19 = full)
const LEAF_COUNT: Record<Tier, number> = { first: 19, gold: 19, silver: 14, bronze: 8, iron: 0 };

// Star metals for the podium: gold, silver, bronze (light, mid, dark)
const PODIUM = [
  ['#fff4c4', '#e1b13e', '#85600f'],
  ['#ffffff', '#c3c8ce', '#666c73'],
  ['#ffd9b0', '#b8743a', '#5e3412'],
];

// Coin and star, in the wreath's own coordinates
const CX = 297.6;
const CY = 418;
const STAR_Y = 200; // big enough that its lower points overlap the coin (top at y 250)
const STAR = (() => {
  const pts = [];
  for (let i = 0; i < 10; i++) {
    const r = i % 2 ? 58 : 142;
    const a = (Math.PI / 5) * i - Math.PI / 2;
    pts.push(`${(CX + r * Math.cos(a)).toFixed(1)},${(STAR_Y + r * Math.sin(a)).toFixed(1)}`);
  }
  return `M${pts.join('L')}Z`;
})();

export function RankLaurel({ rank, of, quiet, note }: { rank: number; of: number; quiet?: boolean; note?: string }) {
  const [open, setOpen] = useState(false);
  const ref = useTapAway<HTMLSpanElement>(open, useCallback(() => setOpen(false), []));
  const id = useId().replace(/:/g, '');
  const tier = tierOf(rank, of);
  const n = LEAF_COUNT[tier];
  const golden = tier === 'gold' || tier === 'first';
  const label = note ?? `${ordinal(rank)} of ${of}`;
  const long = String(rank).length >= 3;
  const cls = `laurel t-${tier}${rank <= 3 ? ' podium' : ''}${open ? ' open' : ''}${quiet ? ' quiet' : ''}`;
  const props = quiet
    ? { 'aria-hidden': true }
    : {
        tabIndex: 0,
        role: 'note',
        'aria-label': label,
        onClick: (e: MouseEvent) => {
          // A tap shows the note instead of folding the ledger line it sits in
          e.stopPropagation();
          setOpen((o) => !o);
        },
        onPointerLeave: (e: PointerEvent) => e.pointerType === 'mouse' && setOpen(false),
        onBlur: () => setOpen(false),
      };
  return (
    <span ref={ref} className={cls} {...props}>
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
          {rank <= 3 && (
            <radialGradient id={`${id}s`} cx="0.4" cy="0.35" r="0.7">
              <stop offset="0" stopColor={PODIUM[rank - 1][0]} />
              <stop offset="0.55" stopColor={PODIUM[rank - 1][1]} />
              <stop offset="1" stopColor={PODIUM[rank - 1][2]} />
            </radialGradient>
          )}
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
        {/* Podium star overlaps the top of the coin */}
        {rank <= 3 && <path className={`star podium-${rank}`} d={STAR} fill={`url(#${id}s)`} />}
      </svg>
      {!quiet && <span className="laurel-note" role="tooltip">{label}</span>}
    </span>
  );
}
