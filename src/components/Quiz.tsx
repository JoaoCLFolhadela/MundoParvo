import { useCallback, useEffect, useRef, useState } from 'react';
import { makeRound, SECONDS, type Question } from '../data/quiz';
import { standing } from '../data/ranks';
import { explorer, useExplorer } from '../hooks/useExplorer';
import { QuizMap } from './QuizMap';

/** The answer given: an option's text or a country id; '' when time ran out */
type Given = string | null;

const rightAnswer = (q: Question) => (q.kind === 'map' ? q.target : q.answer);

export function Quiz({ onDone }: { onDone: () => void }) {
  const ex = useExplorer();
  const [round, setRound] = useState<Question[] | null>(null);
  const [at, setAt] = useState(0);
  const [score, setScore] = useState(0);
  const [given, setGiven] = useState<Given>(null);
  /** False while a picture loads: the clock waits for it */
  const [ready, setReady] = useState(false);
  const [rankBefore, setRankBefore] = useState(() => standing(ex).index);
  const answered = useRef(false);

  const start = useCallback(() => {
    setRound(null);
    setAt(0);
    setScore(0);
    setGiven(null);
    setReady(false);
    answered.current = false;
    makeRound(explorer.get().correct).then(setRound);
  }, []);
  useEffect(start, [start]);

  const q = round?.[at];

  const answer = useCallback(
    (a: string) => {
      if (!q || answered.current) return;
      answered.current = true;
      setGiven(a);
      if (a === rightAnswer(q)) {
        setScore((s) => s + 1);
        explorer.recordAnswer(q.id);
      }
    },
    [q],
  );

  const waiting = !!q && q.kind === 'choice' && !!q.picture && !ready;
  useEffect(() => {
    if (!q || waiting || given !== null) return;
    const t = setTimeout(() => answer(''), SECONDS * 1000);
    return () => clearTimeout(t);
  }, [q, waiting, given, answer]);

  const next = () => {
    if (round && at + 1 === round.length) explorer.recordRound(score);
    answered.current = false;
    setGiven(null);
    setReady(false);
    setAt(at + 1);
  };

  if (!round) return <div className="rank-body"><p className="rank-hint">Drawing up the questions…</p></div>;

  if (!q) {
    const now = standing(ex);
    return (
      <div className="rank-body">
        <h2>{score} of {round.length}</h2>
        {now.index > rankBefore && <p className="quiz-rise">You are now {now.rank.name}.</p>}
        <p className="rank-points">{now.percent}%{now.percent <= 100 ? ' of the way' : ' and counting'}</p>
        <button className="quiz-start" onClick={() => { setRankBefore(now.index); start(); }} autoFocus>Another round</button>
        <button className="quiz-back" onClick={onDone}>Back to ranks</button>
      </div>
    );
  }

  const done = given !== null;
  const right = done && given === rightAnswer(q);
  return (
    <div className="rank-body quiz">
      <p className="quiz-count">Question {at + 1} of {round.length}</p>
      <div className="quiz-clock" aria-hidden>
        <i key={at} className={waiting ? '' : done ? 'stopped' : 'running'} style={{ animationDuration: `${SECONDS}s` }} />
      </div>
      <h3>{q.text}</h3>
      {q.kind === 'map' ? (
        <QuizMap target={q.target} given={given} onPick={answer} />
      ) : (
        <>
          {q.picture && (
            <figure className="quiz-picture" key={q.id}>
              <img src={q.picture.src} alt="" onLoad={() => setReady(true)} onError={() => setReady(true)} />
              <figcaption>
                {q.picture.name}
                {done && q.picture.credit && <small>Photo: {q.picture.credit}</small>}
              </figcaption>
            </figure>
          )}
          <div className="quiz-options">
            {q.options.map((o) => {
              const state = !done ? '' : o === q.answer ? 'right' : o === given ? 'wrong' : 'other';
              return (
                <button key={o} className={state} disabled={done || waiting} onClick={() => answer(o)}>
                  {o}
                  {state === 'right' && <span aria-label="correct"> ✓</span>}
                  {state === 'wrong' && <span aria-label="wrong"> ✗</span>}
                </button>
              );
            })}
          </div>
        </>
      )}
      <div className="quiz-foot" aria-live="polite">
        {done && (
          <>
            <span className={right ? 'right' : 'wrong'}>{right ? 'Correct' : given === '' ? 'Time is up' : 'Not quite'}</span>
            <button className="quiz-next" onClick={next} autoFocus>{at + 1 === round.length ? 'See score' : 'Next'}</button>
          </>
        )}
      </div>
    </div>
  );
}
