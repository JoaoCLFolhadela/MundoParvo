// Inline, not an <img>: index.css brings the Sun round it, afresh each time the window opens
import wordmark from '../assets/wordmark.svg?raw';
import { LayerIcon } from './LayerIcons';
import { RankMedal } from './RankMedal';
import { Sapientia } from './Sapientia';

/** What the game is, told to a newcomer before their first move (hooks/useIntro). */
export function IntroWindow({ onClose }: { onClose: () => void }) {
  return (
    <div className="modal-backdrop intro-backdrop" onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}>
      <div className="rank-window intro-window panel-inner" role="dialog" aria-modal="true" aria-labelledby="intro-title">
        <button className="close" onClick={onClose} aria-label="Close">✕</button>
        <h2 id="intro-title" className="intro-head" aria-label="Mundo Parvo" dangerouslySetInnerHTML={{ __html: wordmark }} />
        <div className="intro-body">
          <p className="intro-lede">
            <em>Mundo</em> is world. <em>Parvo</em> is small, or foolish. This is an atlas of our small, foolish world.
          </p>
          <ul>
            <li>
              <LayerIcon id="compass" />
              <div>
                <strong>Explore the map</strong>
                Open a coloured country for its economy, politics, society, land and culture.
              </div>
            </li>
            <li>
              <RankMedal index={0} />
              <div>
                <strong>Earn <Sapientia /></strong>
                Exploring and solving quizzes raise your standing.
              </div>
            </li>
            <li>
              <LayerIcon id="book" />
              <div>
                <strong>There is much to learn</strong>
                Trends, trivia and a fact of the day.
              </div>
            </li>
          </ul>
          {/* Hints only: space and God mode are for the visitor to find */}
          <p className="intro-hint">Some wander beyond the Earth. A few are called to Olympus, to see as the gods do.</p>
          <button className="gold-btn" onClick={onClose} autoFocus>Start exploring</button>
        </div>
      </div>
    </div>
  );
}
