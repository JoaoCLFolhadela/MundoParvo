import { useCallback, useRef, useState } from 'react';
import { useExplorer } from '../hooks/useExplorer';
import { POINTS, RANKS, SPACE_GATE, standing, TABS_PER_COUNTRY, WORTH } from '../data/ranks';
import { BadgeShelf } from './BadgeShelf';
import { Quiz } from './Quiz';
import { RankCard } from './RankCard';
import { RankMedal } from './RankMedal';
import { Sapientia } from './Sapientia';

const number = (n: number) => n.toLocaleString('en-GB');

/** The points so far and the way to the next rank. Given the points from `since` a round, the bar shows the gain in red */
export function NextRank({ since }: { since?: number }) {
  const { progress, next, points, marks, index, gated } = standing(useExplorer());
  if (!next) return <p className="rank-next">The highest rank there is. Still a parvo.</p>;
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
export function RankWindow({ start, inSpace, onClose }: { start: 'ranks' | 'quiz' | 'badges'; inSpace: boolean; onClose: () => void }) {
  const ex = useExplorer();
  const { points, marks, done, index, rank } = standing(ex);
  const [playing, setPlaying] = useState(start === 'quiz');
  const [tab, setTab] = useState<'mine' | 'all' | 'badges'>(start === 'badges' ? 'badges' : 'mine');
  /** The rank whose card is up */
  const [card, setCard] = useState<number | null>(null);
  const pressed = useRef<HTMLButtonElement>(null);
  const closeCard = useCallback(() => {
    setCard(null);
    pressed.current?.focus();
  }, []);
  const of = (c: { have: number; of: number }) => `${c.have} of ${c.of}`;
  const each = (n: number | string) => `+${n} each`;
  const { space } = done;
  const earn: [label: string, have: string, gain: string][] = [
    ['Countries explored', of({ have: done.explored, of: done.countries.of }), each(POINTS.country + TABS_PER_COUNTRY * POINTS.tab)],
    ['Maps and layers', of(done.layers), each(POINTS.layer)],
    ['Pins read', number(done.pins), each(POINTS.pin)],
    ['Views of space', of(space.views), each(POINTS.view)],
    ['Planets and moons', of(space.worlds), each(POINTS.world)],
    ['Space discoveries', of(space.things), each(POINTS.thing)],
    ['Space ledger tabs', of(space.tabs), each(POINTS.tab)],
    ['ISS modules', of(space.modules), each(POINTS.module)],
    ['Trivia', number(done.quiz), each(`${WORTH[0]} to ${WORTH[2]}`)],
    ['Wrong answers', number(done.misses), each(POINTS.miss)],
  ];
  // The secrets are named only once found
  if (space.fall) earn.push(['Into the black hole', 'Once', `+${POINTS.fall}`]);
  if (space.icarus) earn.push(['Too close to the Sun', 'Once', `+${POINTS.icarus}`]);
  if (space.ending) earn.push(['The end of it all', 'Once', `+${number(POINTS.ending)}`]);

  return (
    <div className="modal-backdrop rank-backdrop" onClick={(e) => { if (e.target === e.currentTarget && !playing) onClose(); }}>
      <div className={`rank-window panel-inner${playing ? ' playing' : ''}`} role="dialog" aria-modal="true" aria-label={playing ? 'Quiz' : 'Your rank'}>
        <button className="close" onClick={onClose} aria-label="Close">✕</button>
        {playing ? (
          <Quiz inSpace={inSpace} onDone={() => setPlaying(false)} />
        ) : (
          <div className="rank-body">
            <div className="rank-tabs" role="tablist">
              <button role="tab" aria-selected={tab === 'mine'} onClick={() => setTab('mine')}>Your rank</button>
              <button role="tab" aria-selected={tab === 'all'} onClick={() => setTab('all')}>All ranks</button>
              <button role="tab" aria-selected={tab === 'badges'} onClick={() => setTab('badges')}>Badges</button>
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
                  {earn.map(([label, have, gain]) => (
                    <div key={label}>
                      <dt>{label}</dt>
                      <dd>{have}</dd>
                      <dd>{gain}</dd>
                    </div>
                  ))}
                </dl>
                {/* Accounts and the leaderboard are still to be built */}
                <button className="plain-btn rank-board" disabled>Leaderboard <small>Coming soon</small></button>
              </div>
              <div className="rank-page" role="tabpanel" hidden={tab !== 'badges'}>
                <BadgeShelf />
              </div>
            </div>
          </div>
        )}
        {card !== null && <RankCard index={card} held={index} shut={!ex.space && card > SPACE_GATE} mark={marks[card]} points={points} onClose={closeCard} />}
      </div>
    </div>
  );
}
