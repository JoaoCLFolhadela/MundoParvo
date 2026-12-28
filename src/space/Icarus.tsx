import { useEffect, useRef, useState } from 'react';
import feathers from './feathers.webp';
import { loadFigure } from './icarusBody';
import { makeIcarus } from './icarusScene';
import { compose, play } from './score';
import './icarus.css';

/** How long the flash that hides the way back takes to clear, in milliseconds */
const CLEAR_MS = 1100;

export function preload() {
  new Image().src = feathers;
  loadFigure().catch(() => {});
  compose('icarus')?.catch(() => {});
}

/**
 * Flown too far into the Sun: the picture keeps falling into it (see `burning` in SpaceView) until Icarus flies over us
 * and the film of his fall begins (icarusScene.ts). It ends in a flash that throws us back. One tap goes straight to the
 * flash. Without motion, or where it can't be drawn, there is only the growing light and the words.
 */
export default function Icarus({ lasts, onCover, onThrown, onOut }: { lasts: number; onCover: () => void; onThrown: () => void; onOut: () => void }) {
  const [thrown, setThrown] = useState(false);
  const stage = useRef<HTMLSpanElement>(null);
  const to = useRef({ onCover, onThrown, onOut });
  useEffect(() => {
    to.current = { onCover, onThrown, onOut };
  });
  const music = useRef<ReturnType<typeof play>>(null);
  useEffect(() => {
    const playing = (music.current = play('icarus', 0));
    // The last chord is left to ring after the picture has gone
    return () => playing.stop(2.5);
  }, []);
  useEffect(() => {
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    // A canvas of its own each time: one whose graphics were let go of can't be drawn on again
    const canvas = document.createElement('canvas');
    const scene = calm ? null : makeIcarus(canvas);
    stage.current!.classList.toggle('still', !scene);
    if (!scene) return;
    stage.current!.append(canvas);
    const fit = () => scene.resize(window.innerWidth, window.innerHeight);
    fit();
    window.addEventListener('resize', fit);
    const start = performance.now();
    let raf = requestAnimationFrame(function frame(now) {
      raf = requestAnimationFrame(frame);
      const t = Math.max(0, now - start) / 1000;
      scene.draw(t);
      // Nothing shows through any more
      if (t > 1) to.current.onCover();
    });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', fit);
      scene.dispose();
      canvas.remove();
    };
  }, []);
  useEffect(() => {
    if (!thrown) {
      const wait = setTimeout(() => setThrown(true), lasts);
      return () => clearTimeout(wait);
    }
    to.current.onThrown();
    const wait = setTimeout(() => to.current.onOut(), CLEAR_MS);
    return () => clearTimeout(wait);
  }, [thrown, lasts]);
  return (
    <button type="button" className={`space-icarus${thrown ? ' thrown' : ''}`} style={{ '--lasts': `${lasts}ms` } as React.CSSProperties} onClick={() => { if (!thrown) music.current?.seek(9.8); setThrown(true); }} autoFocus>
      <span ref={stage} className="icarus-stage" aria-hidden />
      <span className="icarus-words" role="status">Icarus tried this too.</span>
      <span className="icarus-flash" aria-hidden />
    </button>
  );
}
