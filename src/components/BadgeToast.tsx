import { useEffect, useRef, useState } from 'react';
import { badges, METALS } from '../data/badges';
import { explorer, useExplorer } from '../hooks/useExplorer';
import { BadgeMedal } from './BadgeMedal';
import { Sapientia } from './Sapientia';

/**
 * A small banner for each badge or metal as it is won, one after another. Those already held on arrival
 * stay quiet, and one won inside the rank window (in the quiz) waits until that closes.
 */
export function BadgeToast({ hidden, onOpen }: { hidden: boolean; onOpen: () => void }) {
  const all = badges(useExplorer());
  // Each step of each badge is news once
  const got = all.flatMap((b) => Array.from({ length: b.level }, (_, i) => `${b.id}:${i + 1}`)).join(' ');
  // Kept here, since this is always on screen: a finished set stays finished
  const finished = all.filter((b) => b.whole && b.have >= b.steps[b.steps.length - 1]).map((b) => b.id).join(' ');
  useEffect(() => {
    if (finished) explorer.recordFull(finished.split(' '));
  }, [finished]);
  const known = useRef(new Set(got.split(' ')));
  const [queue, setQueue] = useState<string[]>([]);
  useEffect(() => {
    const fresh = got.split(' ').filter((id) => id && !known.current.has(id));
    if (!fresh.length) return;
    for (const id of fresh) known.current.add(id);
    // One banner a badge, at the highest of its new steps
    setQueue((q) => [...q, ...fresh.filter((key, i) => fresh[i + 1]?.split(':')[0] !== key.split(':')[0])]);
  }, [got]);
  const id = queue[0];
  // However many steps came at once, the banner shows where the badge stands now
  const next = all.find((b) => b.id === id?.split(':')[0]);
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
            <small>{next.level > 1 ? METALS[next.level - 1] : 'New badge'} · {next.worth.toLocaleString('en-GB')} <Sapientia /></small>
            <strong>{next.name}</strong>
          </span>
        </button>
      )}
    </div>
  );
}
