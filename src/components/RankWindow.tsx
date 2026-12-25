import { useCallback, useRef, useState } from 'react';
import { useExplorer } from '../hooks/useExplorer';
import { POINTS, RANKS, SPACE_GATE, standing, TABS_PER_COUNTRY } from '../data/ranks';
import { ROUND, SECONDS } from '../data/quiz';
import { Quiz } from './Quiz';
import { RankCard } from './RankCard';
import { RankMedal } from './RankMedal';

const number = (n: number) => n.toLocaleString('en-GB');

/** The bar to the next rank and what is still missing. */
export function NextRank() {
  const { points, progress, next, gated } = standing(useExplorer());
  return (
    <>
      <span className="meter" aria-hidden><i style={{ width: `${progress * 100}%` }} /></span>
      <p className="rank-next">
        {!next ? 'The highest rank on Earth. Parvo God waits beyond it.'
          : !gated ? `${number(next.mark - points)} points to ${next.name}`
          : points < next.mark ? `${number(next.mark - points)} points to ${next.name}, then zoom all the way out into space`
          : 'Zoom all the way out into space to rise further'}
      </p>
    </>
  );
}

/** Your rank and how to climb, or the quiz. Everything is kept on this device. */
export function RankWindow({ start, onClose }: { start: 'ranks' | 'quiz'; onClose: () => void }) {
  const ex = useExplorer();
  const { points, marks, done, index, rank } = standing(ex);
  const [view, setView] = useState<'ranks' | 'ready' | 'playing'>(start === 'quiz' ? 'ready' : 'ranks');
  const playing = view === 'playing';
  /** The rank whose card is up */
  const [card, setCard] = useState<number | null>(null);
  const pressed = useRef<HTMLButtonElement>(null);
  const closeCard = useCallback(() => {
    setCard(null);
    pressed.current?.focus();
  }, []);
  const earn: [label: string, have: string, each: number][] = [
    ['Countries explored', `${done.explored} of ${done.countries.of}`, POINTS.country + TABS_PER_COUNTRY * POINTS.tab],
    ['Maps explored', `${done.layers.have} of ${done.layers.of}`, POINTS.layer],
    ['Trivia', number(done.quiz), POINTS.answer],
  ];

  return (
    <div className="modal-backdrop rank-backdrop" onClick={(e) => { if (e.target === e.currentTarget && !playing) onClose(); }}>
      <div className={`rank-window panel-inner${playing ? ' playing' : ''}`} role="dialog" aria-modal="true" aria-label={view === 'ranks' ? 'Your rank' : 'Quiz'}>
        <button className="close" onClick={onClose} aria-label="Close">✕</button>
        {playing ? (
          <Quiz onDone={() => setView('ranks')} />
        ) : view === 'ready' ? (
          <div className="rank-body quiz-ready">
            <h2>Quiz</h2>
            <p className="rank-next">{ROUND} questions, {SECONDS} seconds each</p>
            <button className="gold-btn wide" onClick={() => setView('playing')} autoFocus>Start</button>
          </div>
        ) : (
          <div className="rank-body">
            <RankMedal index={index} />
            <h2>{rank.name}</h2>
            <p className="rank-points">
              <b>{number(points)}</b> points{ex.best > 0 && <> · best round {ex.best} of {ROUND}</>}
            </p>
            <NextRank />
            <button className="gold-btn wide" onClick={() => setView('playing')} autoFocus>Take the quiz</button>
            <p className="rank-next">{ROUND} questions, {SECONDS} seconds each</p>
            <ol className="rank-path" aria-label="All ranks">
              {RANKS.map((r, i) => (
                <li key={r.name} className={`${i <= index ? 'earned' : ''}${i === index ? ' current' : ''}`}>
                  <button onClick={(e) => { pressed.current = e.currentTarget; setCard(i); }} aria-haspopup="dialog" aria-label={r.name} title={r.name}>
                    <RankMedal index={i} unearned={i > index} />
                  </button>
                </li>
              ))}
            </ol>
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
        {card !== null && <RankCard index={card} held={index} shut={!ex.space && card > SPACE_GATE} mark={marks[card]} points={points} onClose={closeCard} />}
      </div>
    </div>
  );
}
