import { useEffect, useRef, useState } from 'react';
import { badges, earned } from '../data/badges';
import { useExplorer } from '../hooks/useExplorer';
import { BadgeMedal } from './BadgeMedal';
import { Sapientia } from './Sapientia';

/**
 * A small banner for each badge as it is won, one after another. Those already earned on arrival stay
 * quiet, and one won inside the rank window (in the quiz) waits until that closes.
 */
export function BadgeToast({ hidden, onOpen }: { hidden: boolean; onOpen: () => void }) {
  const all = badges(useExplorer());
  const got = all.filter(earned).map((b) => b.id).join(' ');
  const known = useRef(new Set(got.split(' ')));
  const [queue, setQueue] = useState<string[]>([]);
  useEffect(() => {
    const fresh = got.split(' ').filter((id) => id && !known.current.has(id));
    if (!fresh.length) return;
    for (const id of fresh) known.current.add(id);
    setQueue((q) => [...q, ...fresh]);
  }, [got]);
  const next = all.find((b) => b.id === queue[0]);
  const id = next?.id;
  useEffect(() => {
    if (!id || hidden) return;
    const t = setTimeout(() => setQueue((q) => q.slice(1)), 5000);
    return () => clearTimeout(t);
  }, [id, hidden]);

  return (
    <div className="rank-toast-slot" role="status">
      {next && !hidden && (
        <button className="rank-toast" onClick={() => { setQueue([]); onOpen(); }}>
          <BadgeMedal badge={next} />
          <span>
            <small>New badge · {next.worth.toLocaleString('en-GB')} <Sapientia /></small>
            <strong>{next.name}</strong>
          </span>
        </button>
      )}
    </div>
  );
}
