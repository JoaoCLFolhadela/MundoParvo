import { useState } from 'react';
import { useExplorer } from '../hooks/useExplorer';
import { POINTS, RANKS, standing } from '../data/ranks';
import { ROUND, SECONDS } from '../data/quiz';
import { Quiz } from './Quiz';

/** Your rank, how to climb, and the quiz. Everything is kept on this device. */
export function RankWindow({ onClose }: { onClose: () => void }) {
  const ex = useExplorer();
  const { total, quiz, index, rank, next } = standing(ex);
  const [playing, setPlaying] = useState(false);
  const needTotal = next ? Math.max(0, next.total - total) : 0;
  const needQuiz = next ? Math.max(0, next.quiz - quiz) : 0;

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
              {total} points{ex.best > 0 && <> · best round {ex.best} of {ROUND}</>}
            </p>
            {next ? (
              <>
                <div className="rank-progress" aria-hidden>
                  <i style={{ width: `${Math.min(100, (total / next.total) * 100)}%` }} />
                </div>
                <p className="rank-next">
                  To {next.name}:{needTotal > 0 && ` ${needTotal} more points`}
                  {needTotal > 0 && needQuiz > 0 && ','}
                  {needQuiz > 0 && ` ${needQuiz} ${needTotal > 0 ? 'of them ' : 'more points '}from the quiz`}
                </p>
              </>
            ) : (
              <p className="rank-next">The highest rank on Earth. God of Olympus waits for the levels beyond it.</p>
            )}
            <button className="quiz-start" onClick={() => setPlaying(true)}>Take the quiz</button>
            <p className="rank-hint">{ROUND} questions, {SECONDS} seconds each.</p>
            <ol className="rank-ladder">
              {RANKS.map((r, i) => (
                <li key={r.name} className={i === index ? 'current' : i < index ? 'done' : ''} aria-current={i === index ? 'step' : undefined}>
                  <span>{r.name}</span>
                  <small>{r.locked ? 'Locked: needs space' : r.total ? `${r.total} points` : 'Start'}</small>
                </li>
              ))}
            </ol>
            <p className="rank-hint">
              Points, first time only: open a country {POINTS.country}, try a map layer {POINTS.layer}, read a fact of the day {POINTS.fact},
              answer a question right {POINTS.answer}. Kept on this device.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
