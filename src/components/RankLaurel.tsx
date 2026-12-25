import { useCallback, useState, type MouseEvent, type PointerEvent } from 'react';
import { ordinal } from '../data/indicators';
import { useTapAway } from '../hooks/useTapAway';
import goldLaurel from '../assets/medals/gold-laurel.svg';
import silverLaurel from '../assets/medals/silver-laurel.svg';
import bronzeLaurel from '../assets/medals/bronze-laurel.svg';
import goldCoin from '../assets/medals/plain-coin.svg';
import silverCoin from '../assets/medals/plain-silver.svg';
import bronzeCoin from '../assets/medals/plain-bronze.svg';
import ironCoin from '../assets/medals/plain-iron.svg';

/**
 * World-rank medal: João's coin art with the rank written on it in the app's font.
 *   1st / 2nd / 3rd  gold coin with a gold / silver / bronze laurel
 *   rest of top 10%  plain gold coin
 *   top 25%          plain silver
 *   top half         plain bronze
 *   lower half       plain iron
 * "Nth of M" shows in a small note on hover, focus or tap. `quiet` drops the note and the tap, for
 * places that already spell the rank out beside it or sit inside a button (the Trends window).
 */
type Tier = 'first' | 'second' | 'third' | 'gold' | 'silver' | 'bronze' | 'iron';

function tierOf(rank: number, of: number): Tier {
  // A podium place keeps its laurel, however few are ranked
  if (rank <= 3) return (['first', 'second', 'third'] as const)[rank - 1];
  const p = rank / of;
  return p <= 0.1 ? 'gold' : p <= 0.25 ? 'silver' : p <= 0.5 ? 'bronze' : 'iron';
}

// All seven share one 138×100 box with the coin in the middle
const ART: Record<Tier, string> = {
  first: goldLaurel, second: silverLaurel, third: bronzeLaurel,
  gold: goldCoin, silver: silverCoin, bronze: bronzeCoin, iron: ironCoin,
};

export function RankLaurel({ rank, of, quiet, note }: { rank: number; of: number; quiet?: boolean; note?: string }) {
  const [open, setOpen] = useState(false);
  const ref = useTapAway<HTMLSpanElement>(open, useCallback(() => setOpen(false), []));
  const tier = tierOf(rank, of);
  const label = note ?? `${ordinal(rank)} of ${of}`;
  const cls = `laurel t-${tier}${String(rank).length >= 3 ? ' long' : ''}${open ? ' open' : ''}${quiet ? ' quiet' : ''}`;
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
      <img src={ART[tier]} alt="" draggable={false} />
      <span className="laurel-num" aria-hidden>{rank}</span>
      {!quiet && <span className="laurel-note" role="tooltip">{label}</span>}
    </span>
  );
}
