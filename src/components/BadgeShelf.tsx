import { useCallback, useEffect, useRef, useState, type CSSProperties } from 'react';
import { BADGE_GROUPS, badges, METALS, type Badge } from '../data/badges';
import { useExplorer } from '../hooks/useExplorer';
import { BadgeMedal } from './BadgeMedal';
import { Sapientia } from './Sapientia';

const number = (n: number) => n.toLocaleString('en-GB');

/** One badge up close. A press outside it or Escape closes it. */
function BadgeCard({ badge, onClose }: { badge: Badge; onClose: () => void }) {
  const got = badge.level > 0;
  const hidden = badge.secret && !got;
  const { have, steps, level, crown } = badge;
  // After the last counted step comes Laureatus, if the badge has one
  const next = steps[level] !== undefined ? { have, need: steps[level], of: '' } : crown && !crown.held ? crown : undefined;
  // What comes next: a count towards it, or for a single feat whether it is done
  const status = steps.length === 1 ? (got ? 'Earned' : 'Not yet')
    : !next ? 'The highest step'
    : `${number(next.have)} of ${number(next.need)}${next.of ? ` ${next.of}` : ''}${level ? ` for ${METALS[level].toLowerCase()}` : ''}`;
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
        {!hidden && <p className="rank-card-status">{status}</p>}
      </div>
    </div>
  );
}

/** Badges to a row: a group too long for one is split into even rows. A phone fits five, a wider window six */
const rows = (n: number) => ({ '--narrow': n > 5 ? Math.ceil(n / 2) : 5, '--wide': n > 6 ? Math.ceil(n / 2) : Math.max(n, 5) }) as CSSProperties;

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
      <div className="badge-groups">
        {BADGE_GROUPS.map(([group, label]) => {
          const own = all.filter((b) => b.group === group);
          return (
            <section key={group}>
              <h3 className="rank-earn-title">{label}</h3>
              <ul className="badge-grid" style={rows(own.length)}>
                {own.map((b) => {
                  const got = b.level > 0;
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
          );
        })}
      </div>
      <p className="badge-note">{all.filter((b) => b.level).length} of {all.length} found</p>
      {card && <BadgeCard badge={card} onClose={close} />}
    </>
  );
}
