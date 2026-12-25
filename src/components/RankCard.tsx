import { useEffect } from 'react';
import { RANKS } from '../data/ranks';
import { RankMedal } from './RankMedal';
import { Sapientia } from './Sapientia';

const number = (n: number) => n.toLocaleString('en-GB');

/** One rank up close: its shield, who holds it and what it takes. A press outside it or Escape closes it. */
export function RankCard({ index, held, shut, mark, points, onClose }: {
  index: number;
  held: number;
  /** Waits for the trip into space */
  shut: boolean;
  mark: number;
  points: number;
  onClose: () => void;
}) {
  const r = RANKS[index];
  // Escape closes the card alone, not the window under it
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      e.stopPropagation();
      onClose();
    };
    window.addEventListener('keydown', onKey, true);
    return () => window.removeEventListener('keydown', onKey, true);
  }, [onClose]);

  const need = r.locked ? 'Locked' : mark ? <>{number(mark)} <Sapientia /></> : <>No <Sapientia /> needed</>;
  const status = r.locked ? 'Waits beyond the Earth'
    : shut ? 'Zoom all the way out into space to unlock'
    : index === held ? 'Your rank'
    : index < held ? 'Earned'
    : `${number(mark - points)} to go`;

  return (
    <div className="rank-card-back" onClick={(e) => { e.stopPropagation(); if (e.target === e.currentTarget) onClose(); }}>
      <div className="rank-card" role="dialog" aria-modal="true" aria-label={r.name}>
        <button className="close" onClick={onClose} aria-label="Close" autoFocus>✕</button>
        <RankMedal index={index} />
        <h3>{r.name}</h3>
        <div className="rank-card-rule" aria-hidden><i /></div>
        <p className="rank-card-about">{r.about}</p>
        <p className="rank-card-points">{need}</p>
        <p className="rank-card-status">{status}</p>
      </div>
    </div>
  );
}
