import { useEffect, useRef, useState } from 'react';
import { RANKS } from '../data/ranks';
import { RankMedal } from './RankMedal';

/** A small banner when a new rank is reached. It waits while the rank window is open, then fades by itself. */
export function RankToast({ index, hidden, onOpen }: { index: number; hidden: boolean; onOpen: () => void }) {
  const last = useRef(index);
  const [shown, setShown] = useState<number | null>(null);
  useEffect(() => {
    if (index > last.current) setShown(index);
    last.current = index;
  }, [index]);
  // The rank window already says it, so closing that window should not say it again
  useEffect(() => {
    if (hidden) setShown(null);
  }, [hidden, shown]);
  useEffect(() => {
    if (shown === null) return;
    const t = setTimeout(() => setShown(null), 5000);
    return () => clearTimeout(t);
  }, [shown]);

  return (
    <div className="rank-toast-slot" role="status">
      {shown !== null && !hidden && (
        <button className="rank-toast" onClick={() => { setShown(null); onOpen(); }}>
          <RankMedal index={shown} />
          <span>
            <small>New rank</small>
            <strong>{RANKS[shown].name}</strong>
          </span>
        </button>
      )}
    </div>
  );
}
