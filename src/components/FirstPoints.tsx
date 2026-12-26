import { useEffect, useRef, useState } from 'react';
import { RankMedal } from './RankMedal';
import { Sapientia } from './Sapientia';

/**
 * A newcomer's first points get one banner, leading to their rank (the intro window has said what they are). Anyone who arrives with points never sees it,
 * and points are never lost, so it cannot come back. It waits while the rank window is open.
 */
export function FirstPoints({ points, hidden, onOpen }: { points: number; hidden: boolean; onOpen: () => void }) {
  const newcomer = useRef(points === 0);
  /** The sum on the banner, fixed when it goes up */
  const [sum, setSum] = useState<number | null>(null);
  const [done, setDone] = useState(false);
  useEffect(() => {
    if (newcomer.current && !hidden && points > 0 && sum === null) setSum(points);
  }, [points, hidden, sum]);
  useEffect(() => {
    if (sum === null || done) return;
    const t = setTimeout(() => setDone(true), 8000);
    return () => clearTimeout(t);
  }, [sum, done]);

  return (
    <div className="rank-toast-slot" role="status">
      {sum !== null && !done && !hidden && (
        <button className="rank-toast first-points" onClick={() => { setDone(true); onOpen(); }}>
          <RankMedal index={0} />
          <span>
            <strong>+{sum} <Sapientia /></strong>
            <small>Tap to see your rank.</small>
          </span>
        </button>
      )}
    </div>
  );
}
