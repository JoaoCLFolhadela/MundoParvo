import { useState } from 'react';
import { useExplorer } from '../hooks/useExplorer';
import { RANKS, SHARE, standing } from '../data/ranks';
import { ROUND, SECONDS } from '../data/quiz';
import { Quiz } from './Quiz';

const TALLY = { countries: 'Countries', layers: 'Layers', quiz: 'Quiz answers' };

/** Your rank, how to climb, and the quiz. Everything is kept on this device. */
export function RankWindow({ onClose }: { onClose: () => void }) {
  const ex = useExplorer();
  const { percent, done, index, rank, next } = standing(ex);
  const [playing, setPlaying] = useState(false);

  return (
    <div className="modal-backdrop rank-backdrop" onClick={(e) => { if (e.target === e.currentTarget && !playing) onClose(); }}>
      <div className="rank-window panel-inner" role="dialog" aria-modal="true" aria-label={playing ? 'Quiz' : 'Your rank'}>
        <button className="close" onClick={onClose} aria-label="Close" autoFocus>✕</button>
        {playing ? (
          <Quiz onDone={() => setPlaying(false)} />
        ) : (
          <div className="rank-body">
            <h2>{rank.name}</h2>
            <p className="rank-points">
              {percent}%{percent <= 100 ? ' of the way' : ' and counting'}{ex.best > 0 && <> · best round {ex.best} of {ROUND}</>}
            </p>
            <div className="rank-progress" aria-hidden>
              <i style={{ width: `${Math.min(100, percent)}%` }} />
            </div>
            <p className="rank-next">
              {next ? `${next.at - percent}% more to ${next.name}.` : 'The highest rank on Earth. Parvo God waits for the levels beyond it.'}
            </p>
            <dl className="rank-tally">
              {(['countries', 'layers', 'quiz'] as const).map((k) => (
                <div key={k}>
                  <dt>{TALLY[k]}</dt>
                  <dd>{done[k].have > done[k].of ? done[k].have : `${done[k].have} of ${done[k].of}`}</dd>
                </div>
              ))}
            </dl>
            <button className="quiz-start" onClick={() => setPlaying(true)}>Take the quiz</button>
            <p className="rank-hint">{ROUND} questions, {SECONDS} seconds each.</p>
            <ol className="rank-ladder">
              {RANKS.map((r, i) => (
                <li key={r.name} className={i === index ? 'current' : i < index ? 'done' : ''} aria-current={i === index ? 'step' : undefined}>
                  <span>{r.name}</span>
                  <small>{r.locked ? 'Locked: needs space' : r.at ? `${r.at}%` : 'Start'}</small>
                </li>
              ))}
            </ol>
            <p className="rank-hint">
              Exploring takes you to {100 - SHARE.quiz}% at most. The quiz takes you further, even past 100%. Kept on this device.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
