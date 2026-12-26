import { useCallback, useEffect, useRef, useState } from 'react';
import { BADGE_GROUPS, badges, earned, type Badge } from '../data/badges';
import { useExplorer } from '../hooks/useExplorer';
import { BadgeMedal } from './BadgeMedal';
import { Sapientia } from './Sapientia';

const number = (n: number) => n.toLocaleString('en-GB');

/** One badge up close. A press outside it or Escape closes it. */
function BadgeCard({ badge, onClose }: { badge: Badge; onClose: () => void }) {
  const got = earned(badge);
  const hidden = badge.secret && !got;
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

  return (
    <div className="rank-card-back" onClick={(e) => { e.stopPropagation(); if (e.target === e.currentTarget) onClose(); }}>
      <div className="rank-card" role="dialog" aria-modal="true" aria-label={hidden ? 'Secret badge' : badge.name}>
        <button className="close" onClick={onClose} aria-label="Close" autoFocus>✕</button>
        <BadgeMedal badge={badge} />
        <h3>{hidden ? 'Secret' : badge.name}</h3>
        <div className="rank-card-rule" aria-hidden><i /></div>
        <p className="rank-card-about">{hidden ? 'Some things are only found by wandering.' : badge.how}</p>
        {got && <p className="rank-card-points">{number(badge.worth)} <Sapientia /></p>}
        {!hidden && <p className="rank-card-status">{got ? 'Earned' : badge.of > 1 ? `${number(badge.have)} of ${number(badge.of)}` : 'Not yet'}</p>}
      </div>
    </div>
  );
}

/** Every badge by group, with what each earned one's discoveries brought in */
export function BadgeShelf() {
  const all = badges(useExplorer());
  const [open, setOpen] = useState<string | null>(null);
  const pressed = useRef<HTMLButtonElement>(null);
  const close = useCallback(() => {
    setOpen(null);
    pressed.current?.focus();
  }, []);
  const card = all.find((b) => b.id === open);

  return (
    <>
      <p className="badge-note">{all.filter(earned).length} of {all.length} found. Each shows the <Sapientia /> its discoveries earned you.</p>
      {BADGE_GROUPS.map(([group, label]) => (
        <section key={group}>
          <h3 className="rank-earn-title">{label}</h3>
          <ul className="badge-grid">
            {all.filter((b) => b.group === group).map((b) => {
              const got = earned(b);
              const name = b.secret && !got ? 'Secret badge' : b.name;
              return (
                <li key={b.id}>
                  <button onClick={(e) => { pressed.current = e.currentTarget; setOpen(b.id); }} aria-haspopup="dialog" aria-label={got ? `${name}, earned` : name} title={name}>
                    <BadgeMedal badge={b} />
                    <small>{got ? number(b.worth) : ''}</small>
                  </button>
                </li>
              );
            })}
          </ul>
        </section>
      ))}
      {card && <BadgeCard badge={card} onClose={close} />}
    </>
  );
}
