import { useEffect, useRef } from 'react';
// Inline, not an <img>: index.css brings the Sun round it, afresh each time the window opens
import wordmark from '../assets/wordmark.svg?raw';
import compass from '../assets/intro/compass.webp';
import planet from '../assets/intro/planet.webp';
import { RankMedal } from './RankMedal';
import { Sapientia } from './Sapientia';
import { SwayingEarth } from './SwayingEarth';

/** What the game is, told to a newcomer before their first move (hooks/useIntro). */
export function IntroWindow({ onClose }: { onClose: () => void }) {
  // The window takes the focus, not its button, which would arrive wearing a focus ring
  const box = useRef<HTMLDivElement>(null);
  useEffect(() => box.current?.focus(), []);
  return (
    <div className="modal-backdrop intro-backdrop" onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}>
      <div ref={box} tabIndex={-1} className="rank-window intro-window panel-inner" role="dialog" aria-modal="true" aria-labelledby="intro-title">
        <h2 id="intro-title" className="intro-head" aria-label="Mundo Parvo">
          <span className="intro-logo">
            <span dangerouslySetInnerHTML={{ __html: wordmark }} />
            <SwayingEarth look="ivory" />
          </span>
        </h2>
        <div className="intro-body">
          <p className="intro-lede">
            <em>Mundo</em> is world. <em>Parvo</em> is small, or foolish. This is an atlas of our small, foolish world.
          </p>
          <ul>
            <li>
              <img src={compass} alt="" />
              <div>
                <strong>Explore the world</strong>
                Discover the people, politics, economies and cultures of nations.
              </div>
            </li>
            <li>
              <RankMedal index={0} />
              <div>
                <strong>Earn <Sapientia /></strong>
                Explore countries, answer quizzes and rise through the ranks.
              </div>
            </li>
            {/* Hints only: space and God mode are for the visitor to find */}
            <li>
              <img src={planet} alt="" />
              <div>
                <strong>Beyond the Earth</strong>
                Some journeys lead beyond our world. A chosen few reach Olympus.
              </div>
            </li>
          </ul>
          <button className="gold-btn" onClick={onClose}>Open the atlas</button>
        </div>
      </div>
    </div>
  );
}
