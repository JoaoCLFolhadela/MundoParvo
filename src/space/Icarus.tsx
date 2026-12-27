import { useEffect, useRef, useState } from 'react';
import './icarus.css';

/** Threads of melting wax: where across the screen (%), how wide (px), how far down (vh), and when (s) */
const DRIPS = [[4, 20, 30, 0.5], [11, 11, 15, 1.1], [19, 26, 42, 0.3], [30, 13, 20, 1.4], [38, 18, 27, 0.8], [51, 12, 14, 1.6], [60, 23, 34, 0.6], [70, 12, 19, 1.2], [79, 28, 46, 0.2], [88, 14, 24, 1], [96, 20, 33, 0.7]];
/** Feathers: where (%), how long (px), when and how long they fall (s), and which way they lean */
const FEATHERS = [[7, 92, 0.3, 4.4, 1], [16, 58, 1.3, 5, -1], [27, 120, 0, 3.9, -1], [36, 66, 1.8, 4.6, 1], [45, 84, 0.7, 4.8, 1], [57, 54, 0.2, 5.2, -1], [66, 108, 1.1, 4, 1], [75, 70, 0.5, 4.7, -1], [85, 96, 1.5, 4.2, -1], [94, 62, 0.8, 5, 1]];
/** When we are thrown back, and how long the flash that hides it takes to clear, in milliseconds */
const THROWN_AT = 5200;
const CLEAR_MS = 1100;

/**
 * Flown too far into the Sun: the picture keeps falling into it (see `burning` in SpaceView) while the light grows,
 * wax runs down and feathers come loose, until a flash throws us back. One tap goes straight to the flash.
 */
export default function Icarus({ onThrown, onOut }: { onThrown: () => void; onOut: () => void }) {
  const [thrown, setThrown] = useState(false);
  const to = useRef({ onThrown, onOut });
  useEffect(() => {
    to.current = { onThrown, onOut };
  });
  useEffect(() => {
    if (!thrown) {
      const wait = setTimeout(() => setThrown(true), THROWN_AT);
      return () => clearTimeout(wait);
    }
    to.current.onThrown();
    const wait = setTimeout(() => to.current.onOut(), CLEAR_MS);
    return () => clearTimeout(wait);
  }, [thrown]);
  return (
    <button type="button" className={`space-icarus${thrown ? ' thrown' : ''}`} onClick={() => setThrown(true)} autoFocus>
      <span className="icarus-heat" aria-hidden />
      <span className="icarus-feathers" aria-hidden>
        {FEATHERS.map(([x, long, wait, fall, way]) => (
          <span key={x} style={{ left: `${x}%`, animationDelay: `${wait}s`, animationDuration: `${fall}s` }}>
            <svg viewBox="0 0 40 120" height={long} style={{ animationDelay: `${wait - 2}s`, scale: `${way} 1` }}>
              <defs>
                <linearGradient id={`singed-${x}`} x2="0" y2="1">
                  <stop offset="0" stopColor="#5a1c06" /><stop offset="0.1" stopColor="#ff8a2a" /><stop offset="0.24" stopColor="#ffe3ae" /><stop offset="0.5" stopColor="#fffaf0" /><stop offset="1" stopColor="#f1dfbd" />
                </linearGradient>
              </defs>
              <path fill={`url(#singed-${x})`} d="M27 2C36 16 38 36 34 54l-5-1 4 6c-2 9-6 18-11 27l-4-3 1 8-4 5C8 88 4 76 4 62l6 1-6-7C4 34 13 14 27 2z" />
              <path className="quill" d="M27 3C18 34 15 66 14 118" />
              <path className="barbs" d="M23 20l9-7M20 34l14-9M18 48l17-10M17 62l15-9M16 76l10-7M21 27l-6-6M18 42l-10-6M17 56L5 48M16 70L5 63M15 84l-8-6" />
            </svg>
          </span>
        ))}
      </span>
      <span className="icarus-wax" aria-hidden>
        {DRIPS.map(([x, wide, long, wait]) => <i key={x} style={{ left: `${x}%`, width: wide, height: `${long}vh`, animationDelay: `${wait}s` }} />)}
        <svg viewBox="0 0 1200 60" preserveAspectRatio="none">
          <path d="M0 0H1200V30C1180 52 1160 56 1140 34S1090 22 1064 36 1000 58 960 56 900 24 860 26 800 40 760 32 720 50 700 46 640 18 600 22 520 34 480 30 440 48 420 40 380 24 350 24 270 58 220 54 170 26 140 28 90 30 70 42 20 54 0 40z" />
        </svg>
      </span>
      <span className="icarus-words" role="status">Icarus tried this too.</span>
      <span className="icarus-flash" aria-hidden />
    </button>
  );
}
