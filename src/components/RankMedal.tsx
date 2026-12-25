import { useId } from 'react';
import { RANKS } from '../data/ranks';
import { RANK_SYMBOLS } from './rankSymbols';

/**
 * A rank's coin: milled edge, raised rim with its ring of beads, and the symbol struck in relief.
 * Not earned yet: a plain blind stamp in parchment.
 */
export function RankMedal({ index, unearned }: { index: number; unearned?: boolean }) {
  const r = RANKS[index];
  const id = useId();
  const face = `url(#${id}f)`;
  const symbol = RANK_SYMBOLS[r.icon];
  return (
    <svg className={`medal ${unearned ? 'unearned' : r.metal}`} viewBox="0 0 100 100" aria-hidden>
      <defs>
        <linearGradient id={`${id}f`} x1="0.15" y1="0.05" x2="0.85" y2="0.95">
          <stop offset="0" className="hi" />
          <stop offset="0.5" className="mid" />
          <stop offset="1" className="lo" />
        </linearGradient>
        {/* The same light from the other side: a surface sunk below the rim */}
        <linearGradient id={`${id}s`} href={`#${id}f`} x1="0.85" y1="0.95" x2="0.15" y2="0.05" />
      </defs>
      <circle cx="50" cy="50" r="49.5" className="edge" />
      <circle cx="50" cy="50" r="47.5" fill={face} />
      <circle cx="50" cy="50" r="45.75" className="mill" />
      <circle cx="50" cy="50" r="43" fill={`url(#${id}s)`} />
      <circle cx="50" cy="50" r="40" className="field" />
      <circle cx="50" cy="50" r="36.5" className="beads" />
      <g transform="translate(21.2 21.2) scale(2.4)">
        <g className="relief-light" transform="translate(0.45 0.55)">{symbol}</g>
        <g className="relief">{symbol}</g>
      </g>
    </svg>
  );
}
