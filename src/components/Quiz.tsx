import { useCallback, useEffect, useRef, useState } from 'react';
import { makeRound, MAP_SECONDS, ROUND, SECONDS, type Question, type Topic } from '../data/quiz';
import { formatValue } from '../data/indicators';
import { EURO } from '../data/money';
import { POINTS, standing, WORTH } from '../data/ranks';
import worldSeal from '../assets/layers/land.webp';
import worldSealOpen from '../assets/layers/land-open.webp';
import spaceSeal from '../space/layers/seals/orbit.webp';
import spaceSealOpen from '../space/layers/seals/orbit-open.webp';
import { useCurrency } from '../hooks/useCurrency';
import { explorer, useExplorer } from '../hooks/useExplorer';
import { QuizMap } from './QuizMap';
import { RankMedal } from './RankMedal';
import { NextRank } from './RankWindow';
import { Sapientia } from './Sapientia';

const rightAnswer = (q: Question) => (q.kind === 'map' ? q.target : q.answer);

/** João's paintings over a question that has no picture: the menu's icons without their rims */
const ART = import.meta.glob<string>('../assets/quiz/*.webp', { eager: true, import: 'default' });
/** Which one, by what the question's id says it tests; a curiosity gets the jester */
const ICONS: [start: string, icon: string][] = [
  ['capital', 'land'], ['most:population', 'people'], ['most:area', 'land'], ['most:gdp', 'economy'], ['most:life', 'people'], ['year', 'culture'],
];
/** Out in space there is one for them all: the seal of what is in orbit */
const iconFor = (id: string) =>
  id.startsWith('space:') ? spaceSealOpen : ART[`../assets/quiz/${ICONS.find(([start]) => id.startsWith(start))?.[1] ?? 'laurel'}.webp`];

/** What a round can be about, each with its seal, resting and chosen */
const TOPICS: [Topic, string, string, string][] = [['world', 'The world', worldSeal, worldSealOpen], ['space', 'Space', spaceSeal, spaceSealOpen]];

const LEVELS = ['Easy', 'Medium', 'Hard'];

const verdict = (score: number) =>
  score === ROUND ? 'Not a parvo at all.' : score >= 7 ? 'The world holds few secrets.' : score >= 4 ? 'Wiser than before.' : 'Gloriously parvo.';

/** Counts down once `running`, and stands still when it stops. Remount (by key) for a new question. */
function Clock({ seconds, running, onEnd }: { seconds: number; running: boolean; onEnd: () => void }) {
  const [left, setLeft] = useState(seconds);
  useEffect(() => {
    if (!running) return;
    const end = performance.now() + seconds * 1000;
    const t = setInterval(() => {
      const s = Math.max(0, (end - performance.now()) / 1000);
      setLeft(s);
      if (s === 0) {
        clearInterval(t);
        onEnd();
      }
    }, 80);
    return () => clearInterval(t);
  }, [seconds, running, onEnd]);
  const whole = Math.ceil(left);
  return (
    <div className={`quiz-clock${whole <= 3 ? ' hurry' : ''}${!running && left < seconds ? ' stopped' : ''}`} role="timer" aria-label={`${whole} seconds left`}>
      <svg viewBox="0 0 44 44" aria-hidden>
        <circle cx="22" cy="22" r="19" />
        <circle cx="22" cy="22" r="19" pathLength={1} strokeDashoffset={1 - left / seconds} />
      </svg>
      {whole}
    </div>
  );
}

function Pips({ results, of }: { results: boolean[]; of: number }) {
  return (
    <div className="quiz-pips" role="img" aria-label={`${results.filter(Boolean).length} right of ${results.length} answered`}>
      {Array.from({ length: of }, (_, i) => (
        <i key={i} className={i < results.length ? (results[i] ? 'right' : 'wrong') : i === results.length ? 'now' : ''} />
      ))}
    </div>
  );
}

export function Quiz({ inSpace, onDone }: { inSpace: boolean; onDone: () => void }) {
  const ex = useExplorer();
  const money = useCurrency().current ?? EURO;
  // Space is not asked about, or even named, until the visitor has been there
  const flown = ex.space || ex.found.some((k) => k.startsWith('view:'));
  const [topic, setTopic] = useState<Topic>(inSpace ? 'space' : 'world');
  const [round, setRound] = useState<Question[] | null>(null);
  /** The clock only runs once the visitor says so; playing again is saying so */
  const [going, setGoing] = useState(false);
  const [at, setAt] = useState(0);
  const [results, setResults] = useState<boolean[]>([]);
  /** The answer given: an option's text or a country id; '' when time ran out */
  const [given, setGiven] = useState<string | null>(null);
  /** Points this answer earned: none if the question was already won in an earlier round */
  const [earned, setEarned] = useState(0);
  /** What this round earned from questions missed before */
  const [learnt, setLearnt] = useState(0);
  /** False while a picture loads: the clock waits for it */
  const [ready, setReady] = useState(false);
  const [before, setBefore] = useState(() => standing(ex));
  const answered = useRef(false);
  const asking = useRef(0);

  const start = useCallback(() => {
    setRound(null);
    setAt(0);
    setResults([]);
    setLearnt(0);
    setGiven(null);
    setReady(false);
    answered.current = false;
    const me = explorer.get();
    const mine = ++asking.current;
    // A round asked for before the topic was changed may arrive late
    makeRound(me, standing(me).index, topic)
      .catch(() => makeRound(me, standing(me).index))
      .then((r) => { if (mine === asking.current) setRound(r); });
  }, [topic]);
  useEffect(start, [start]);

  const q = round?.[at];

  useEffect(() => {
    if (q && going) explorer.recordAsked(q.id);
  }, [q, going]);

  // A picture that stalls must not hold the question for ever: its name is enough to answer by
  useEffect(() => {
    if (ready || !going) return;
    const t = setTimeout(() => setReady(true), 6000);
    return () => clearTimeout(t);
  }, [q, ready, going]);

  const answer = useCallback(
    (a: string) => {
      if (!q || answered.current) return;
      answered.current = true;
      const right = a === rightAnswer(q);
      setGiven(a);
      setResults((r) => [...r, right]);
      const worth = WORTH[q.level - 1];
      if (right) {
        const won = explorer.recordAnswer(q.id, worth);
        setEarned(won.earned);
        if (won.learnt) setLearnt((n) => n + won.earned);
      } else {
        // A wrong answer earns a little too, for the time spent
        setEarned(POINTS.miss);
        explorer.recordMiss(q.id);
      }
    },
    [q],
  );
  const timeUp = useCallback(() => answer(''), [answer]);

  const score = results.filter(Boolean).length;
  const next = () => {
    if (round && at + 1 === round.length) {
      explorer.recordRound(score);
      if (score === ROUND) explorer.recordPerfect(round.reduce((sum, q) => sum + WORTH[q.level - 1], 0));
      if (score === 0) explorer.recordBlank();
    }
    answered.current = false;
    setGiven(null);
    setReady(false);
    setAt(at + 1);
  };

  if (!going) {
    return (
      <div className="rank-body quiz-end">
        <RankMedal index={standing(ex).index} />
        <h2>Ready?</h2>
        {flown && (
          <div className="quiz-topics" role="group" aria-label="What to be asked about">
            {TOPICS.map(([t, name, resting, chosen]) => (
              <button key={t} aria-pressed={topic === t} onClick={() => setTopic(t)}>
                <img src={topic === t ? chosen : resting} alt="" draggable={false} />
                {name}
              </button>
            ))}
          </div>
        )}
        <div className="quiz-buttons one">
          <button className="gold-btn" onClick={() => setGoing(true)} autoFocus>Start</button>
        </div>
      </div>
    );
  }

  if (!round) return <div className="rank-body quiz-end"><p className="rank-next">Drawing up the questions…</p></div>;

  if (!q) {
    const now = standing(ex);
    const gained = now.points - before.points;
    return (
      <div className="rank-body quiz-end">
        <RankMedal index={now.index} />
        <h2>{score} of {round.length}</h2>
        <p className="quiz-says">{verdict(score)}</p>
        <Pips results={results} of={round.length} />
        {now.index > before.index && <p className="quiz-rise">You are now {now.rank.name}</p>}
        <p className="rank-points"><b>{gained ? `+${gained}` : 'No new'}</b> <Sapientia /></p>
        {learnt > 0 && <p className="quiz-learnt">+{learnt} learned from mistakes</p>}
        <NextRank since={before.points} />
        <div className="quiz-buttons">
          <button className="plain-btn" onClick={onDone}>My rank</button>
          <button className="gold-btn" onClick={() => { setBefore(now); start(); }} autoFocus>Play again</button>
        </div>
      </div>
    );
  }

  const done = given !== null;
  const right = done && given === rightAnswer(q);
  const picture = q.kind === 'choice' ? q.picture : undefined;
  const waiting = !!picture && !ready;
  return (
    <div className="rank-body quiz">
      <div className="quiz-head">
        <Clock key={at} seconds={q.kind === 'map' ? MAP_SECONDS : SECONDS} running={!done && !waiting} onEnd={timeUp} />
        <Pips results={results} of={round.length} />
      </div>
      <div className={`quiz-ask${q.kind === 'choice' && !picture ? ' plain' : ''}`}>
        {q.kind === 'choice' && !picture && <img className="quiz-icon" src={iconFor(q.id)} alt="" draggable={false} />}
        <h3>{q.text}</h3>
        {q.kind === 'map' && <QuizMap key={q.id} target={q.target} given={given} onPick={answer} />}
        {picture && (
          <figure className={`quiz-picture${picture.whole ? ' whole' : ''}`} key={q.id}>
            <img src={picture.src} alt="" onLoad={() => setReady(true)} onError={() => setReady(true)} />
            {picture.name && (
              <figcaption>
                {picture.name}
                {done && picture.credit && <small>Photo: {picture.credit}</small>}
              </figcaption>
            )}
          </figure>
        )}
      </div>
      {q.kind === 'choice' && (
        <div className="quiz-options">
          {q.options.map((o) => {
            const state = !done ? '' : o === q.answer ? 'right' : o === given ? 'wrong' : 'other';
            return (
              <button key={o} className={state} disabled={done || waiting} onClick={() => answer(o)}>
                {o}
                {done && q.figures && <small>{formatValue(q.figures.of[o], q.figures.unit, false, money)}</small>}
                {done && q.notes && <small>{q.notes[o]}</small>}
              </button>
            );
          })}
        </div>
      )}
      <div className="quiz-foot" aria-live="polite">
        {done ? (
          <>
            <div>
              <b className={right ? 'right' : 'wrong'}>{right ? 'Correct' : given === '' ? 'Time is up' : 'Not quite'}</b>
              <span>{earned ? <>+{earned} <Sapientia /></> : 'already counted'}</span>
            </div>
            <button className="gold-btn" onClick={next} autoFocus>{at + 1 === round.length ? 'See score' : 'Next'}</button>
          </>
        ) : (
          <span>Question {at + 1} of {round.length} · {LEVELS[q.level - 1]}</span>
        )}
      </div>
    </div>
  );
}
