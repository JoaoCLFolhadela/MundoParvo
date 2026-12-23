import { useState } from 'react';
import { useExplorer } from '../hooks/useExplorer';
import { POINTS, RANKS, standing } from '../data/ranks';
import { ROUND, SECONDS } from '../data/quiz';
import { Quiz } from './Quiz';
import { RankMedal } from './RankMedal';

const number = (n: number) => n.toLocaleString('en-GB');

/** The bar to the next rank and what is still missing. */
export function NextRank() {
  const { points, progress, next } = standing(useExplorer());
  return (
    <>
      <span className="meter" aria-hidden><i style={{ width: `${progress * 100}%` }} /></span>
      <p className="rank-next">
        {next ? `${number(next.mark - points)} points to ${next.name}` : 'The highest rank on Earth. Parvo God waits beyond it.'}
      </p>
    </>
  );
}

/** Your rank, how to climb, and the quiz. Everything is kept on this device. */
export function RankWindow({ onClose }: { onClose: () => void }) {
  const ex = useExplorer();
  const { points, marks, done, index, rank } = standing(ex);
  const [playing, setPlaying] = useState(false);
  /** The medal on the path being looked at */
  const [look, setLook] = useState<number | null>(null);
  const seen = look ?? index;
  const earn: [label: string, have: string, each: number][] = [
    ['Countries opened', `${done.countries.have} of ${done.countries.of}`, POINTS.country],
    ['Ledger tabs read', `${done.tabs.have} of ${done.tabs.of}`, POINTS.tab],
    ['Map layers tried', `${done.layers.have} of ${done.layers.of}`, POINTS.layer],
    ['Questions answered right', number(done.quiz), POINTS.answer],
  ];

  return (
    <div className="modal-backdrop rank-backdrop" onClick={(e) => { if (e.target === e.currentTarget && !playing) onClose(); }}>
      <div className={`rank-window panel-inner${playing ? ' playing' : ''}`} role="dialog" aria-modal="true" aria-label={playing ? 'Quiz' : 'Your rank'}>
        <button className="close" onClick={onClose} aria-label="Close">✕</button>
        {playing ? (
          <Quiz onDone={() => setPlaying(false)} />
        ) : (
          <div className="rank-body">
            <RankMedal index={index} />
            <h2>{rank.name}</h2>
            <p className="rank-points">
              <b>{number(points)}</b> points{ex.best > 0 && <> · best round {ex.best} of {ROUND}</>}
            </p>
            <NextRank />
            <button className="gold-btn wide" onClick={() => setPlaying(true)} autoFocus>Take the quiz</button>
            <p className="rank-next">{ROUND} questions, {SECONDS} seconds each</p>
            <ol className="rank-path" aria-label="All ranks">
              {RANKS.map((r, i) => (
                <li key={r.name} className={`${i <= index ? 'earned' : ''}${i === index ? ' current' : ''}`}>
                  <button onClick={() => setLook(i)} onMouseEnter={() => setLook(i)} aria-pressed={i === seen} aria-label={r.name}>
                    <RankMedal index={i} unearned={i > index} />
                  </button>
                </li>
              ))}
            </ol>
            <p className="rank-look" aria-live="polite">
              <b>{RANKS[seen].name}</b>{' '}
              {RANKS[seen].locked ? 'waits beyond the Earth' : marks[seen] ? `at ${number(marks[seen])} points` : 'where everyone starts'}
            </p>
            <dl className="rank-earn">
              {earn.map(([label, have, each]) => (
                <div key={label}>
                  <dt>{label}</dt>
                  <dd>{have}</dd>
                  <dd>+{each} each</dd>
                </div>
              ))}
            </dl>
          </div>
        )}
      </div>
    </div>
  );
}
