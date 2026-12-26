import { useCallback, useRef, useState } from 'react';
import { useExplorer } from '../hooks/useExplorer';
import { POINTS, RANKS, SPACE_GATE, standing, TABS_PER_COUNTRY, WORTH } from '../data/ranks';
import { Quiz } from './Quiz';
import { RankCard } from './RankCard';
import { RankMedal } from './RankMedal';
import { Sapientia } from './Sapientia';

const number = (n: number) => n.toLocaleString('en-GB');

/** The points so far and the way to the next rank. Given the points from `since` a round, the bar shows the gain in red */
export function NextRank({ since }: { since?: number }) {
  const { progress, next, points, marks, index, gated } = standing(useExplorer());
  if (!next) return <p className="rank-next">The highest rank on Earth. Parvo God waits beyond it.</p>;
  const short = next.mark - points;
  // Where the bar stood before. On a new rank that is its start, so all of it is new
  const was = since === undefined ? progress : Math.min(1, Math.max(0, (since - marks[index]) / (next.mark - marks[index])));
  const gain = progress - was;
  return (
    <div className="rank-goal">
      <RankMedal index={index + 1} />
      <div>
        <p className="rank-goal-name"><small>Next rank</small> {next.name}</p>
        <span className={`meter${gain > 0 ? ' gained' : ''}`} aria-hidden>
          <i style={{ width: `${was * 100}%` }} />
          {gain > 0 && <b style={{ left: `min(${was * 100}%, 100% - 4px)`, width: `${gain * 100}%` }} />}
        </span>
        <p className="rank-goal-need">
          {short > 0 && <>{number(short)} <Sapientia /> to go{gated && ', and '}</>}
          {gated && (short > 0 ? 'a zoom all the way out into space' : 'Zoom all the way out into space')}
        </p>
      </div>
    </div>
  );
}

/** Your rank, every rank and its points, or the quiz. Everything is kept on this device. */
export function RankWindow({ start, onClose }: { start: 'ranks' | 'quiz'; onClose: () => void }) {
  const ex = useExplorer();
  const { points, marks, done, index, rank } = standing(ex);
  const [playing, setPlaying] = useState(start === 'quiz');
  const [tab, setTab] = useState<'mine' | 'all'>('mine');
  /** The rank whose card is up */
  const [card, setCard] = useState<number | null>(null);
  const pressed = useRef<HTMLButtonElement>(null);
  const closeCard = useCallback(() => {
    setCard(null);
    pressed.current?.focus();
  }, []);
  const earn: [label: string, have: string, each: number | string][] = [
    ['Countries explored', `${done.explored} of ${done.countries.of}`, POINTS.country + TABS_PER_COUNTRY * POINTS.tab],
    ['Maps explored', `${done.layers.have} of ${done.layers.of}`, POINTS.layer],
    ['Pins read', number(done.pins), POINTS.pin],
    ['Trivia', number(done.quiz), `${WORTH[0]} to ${WORTH[2]}`],
  ];

  return (
    <div className="modal-backdrop rank-backdrop" onClick={(e) => { if (e.target === e.currentTarget && !playing) onClose(); }}>
      <div className={`rank-window panel-inner${playing ? ' playing' : ''}`} role="dialog" aria-modal="true" aria-label={playing ? 'Quiz' : 'Your rank'}>
        <button className="close" onClick={onClose} aria-label="Close">✕</button>
        {playing ? (
          <Quiz onDone={() => setPlaying(false)} />
        ) : (
          <div className="rank-body">
            <div className="rank-tabs" role="tablist">
              <button role="tab" aria-selected={tab === 'mine'} onClick={() => setTab('mine')}>Your rank</button>
              <button role="tab" aria-selected={tab === 'all'} onClick={() => setTab('all')}>All ranks</button>
            </div>
            {/* Both pages share one cell, so the window keeps its size from tab to tab */}
            <div className="rank-pages">
              <div className="rank-page" role="tabpanel" hidden={tab !== 'mine'}>
                <RankMedal index={index} />
                <h2>{rank.name}</h2>
                <p className="rank-points"><b>{number(points)}</b> <small><Sapientia /></small></p>
                <NextRank />
                <button className="gold-btn wide" onClick={() => setPlaying(true)} autoFocus>Take the quiz</button>
              </div>
              <div className="rank-page" role="tabpanel" hidden={tab !== 'all'}>
                <ol className="rank-grid" aria-label="All ranks">
                  {RANKS.map((r, i) => (
                    <li key={r.name} className={i === index ? 'current' : undefined}>
                      <button onClick={(e) => { pressed.current = e.currentTarget; setCard(i); }} aria-haspopup="dialog" aria-label={r.name} title={r.name}>
                        <RankMedal index={i} unearned={i > index} />
                      </button>
                    </li>
                  ))}
                </ol>
                <h3 className="rank-earn-title"><Sapientia /></h3>
                <dl className="rank-earn">
                  {earn.map(([label, have, each]) => (
                    <div key={label}>
                      <dt>{label}</dt>
                      <dd>{have}</dd>
                      <dd>+{each} each</dd>
                    </div>
                  ))}
                </dl>
                {/* Accounts and the leaderboard are still to be built */}
                <button className="plain-btn rank-board" disabled>Leaderboard <small>Coming soon</small></button>
              </div>
            </div>
          </div>
        )}
        {card !== null && <RankCard index={card} held={index} shut={!ex.space && card > SPACE_GATE} mark={marks[card]} points={points} onClose={closeCard} />}
      </div>
    </div>
  );
}
