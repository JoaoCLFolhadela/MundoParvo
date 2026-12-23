import { useState } from 'react';
import { useExplorer } from '../hooks/useExplorer';
import { POINTS, RANKS, standing } from '../data/ranks';
import { ROUND, SECONDS } from '../data/quiz';
import { Quiz } from './Quiz';

const number = (n: number) => n.toLocaleString('en-GB');

/** Your rank, how to climb, and the quiz. Everything is kept on this device. */
export function RankWindow({ onClose }: { onClose: () => void }) {
  const ex = useExplorer();
  const { points, marks, done, index, rank, next } = standing(ex);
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
              {number(points)} points{ex.best > 0 && <> · best round {ex.best} of {ROUND}</>}
            </p>
            <div className="rank-progress" aria-hidden>
              <i style={{ width: `${next ? Math.min(100, (points / next.mark) * 100) : 100}%` }} />
            </div>
            <p className="rank-next">
              {next ? `${number(next.mark - points)} more points to ${next.name}.` : 'The highest rank on Earth. Parvo God waits for the levels beyond it.'}
            </p>
            <dl className="rank-tally">
              <div>
                <dt>Countries</dt>
                <dd>{done.countries.have} of {done.countries.of}</dd>
              </div>
              <div>
                <dt>Tabs</dt>
                <dd>{done.tabs.have} of {done.tabs.of}</dd>
              </div>
              <div>
                <dt>Layers</dt>
                <dd>{done.layers.have} of {done.layers.of}</dd>
              </div>
              <div>
                <dt>Quiz answers</dt>
                <dd>{number(done.quiz)}</dd>
              </div>
            </dl>
            <button className="quiz-start" onClick={() => setPlaying(true)}>Take the quiz</button>
            <p className="rank-hint">{ROUND} questions, {SECONDS} seconds each.</p>
            <ol className="rank-ladder">
              {RANKS.map((r, i) => (
                <li key={r.name} className={i === index ? 'current' : i < index ? 'done' : ''} aria-current={i === index ? 'step' : undefined}>
                  <span>{r.name}</span>
                  <small>{r.locked ? 'Locked: needs space' : marks[i] ? `${number(marks[i])} points` : 'Start'}</small>
                </li>
              ))}
            </ol>
            <p className="rank-hint">
              Open a country {POINTS.country}, read each of its tabs {POINTS.tab}, try a layer {POINTS.layer}, answer a new question {POINTS.answer}. Kept on this device.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
