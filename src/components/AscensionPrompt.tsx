import { explorer, type UnlockReason } from '../hooks/useExplorer';

/** What the explorer did to earn it, in the prompt's opening line. */
const DEED: Record<UnlockReason, string> = {
  countries: 'You have walked many lands, explorer, and seen more of the world than most mortals ever will.',
  trends: 'You have read the tides of nations, explorer, and seen further than most mortals ever will.',
  secret: 'You have spoken the old word, explorer. Few mortals know it.',
};

/** The scroll offering God mode, shown once when it is earned (or when the secret word is typed). */
export function AscensionPrompt({ reason }: { reason: UnlockReason }) {
  return (
    <div className="modal-backdrop ascension-backdrop">
      <div className="ascension panel-inner" role="dialog" aria-modal="true" aria-labelledby="ascension-title">
        <div className="ascension-sun" aria-hidden>☼</div>
        <h2 id="ascension-title">Olympus Beckons</h2>
        <p>{DEED[reason]}</p>
        <p className="ascension-ask">The gates stand open. Will you ascend, and see all things at once?</p>
        <div className="ascension-choices">
          <button className="ascend" onClick={explorer.ascend} autoFocus>Ascend. I am a God.</button>
          <button className="stay" onClick={explorer.decline}>Not yet. I am but an observer.</button>
        </div>
        <p className="ascension-note">Choose again any time from the crown in the top bar.</p>
      </div>
    </div>
  );
}
