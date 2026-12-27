import { useEffect, useRef } from 'react';
import './icarus.css';

/** Where each feather and drop of wax starts across the screen (%), when (s) and how long it falls (s) */
const FEATHERS = [[8, 0.2, 3.2], [22, 0.9, 3.6], [37, 0, 2.8], [55, 1.3, 3], [68, 0.4, 3.4], [83, 0.8, 2.9], [93, 1.5, 3.1]];
const DRIPS = [[5, 0.3, 26], [18, 1.1, 14], [31, 0.6, 32], [47, 1.6, 12], [62, 0.2, 22], [76, 1.2, 36], [89, 0.7, 18]];
/** How long before we are thrown back, in milliseconds */
const OUT_AT = 4800;

/** Zoomed too far into the Sun: the screen glows, wax drips, feathers fall. One tap skips it */
export default function Icarus({ onOut }: { onOut: () => void }) {
  const out = useRef(onOut);
  useEffect(() => {
    out.current = onOut;
  });
  useEffect(() => {
    const leave = setTimeout(() => out.current(), OUT_AT);
    return () => clearTimeout(leave);
  }, []);
  return (
    <button type="button" className="space-icarus" onClick={onOut} autoFocus>
      <span className="icarus-wax" aria-hidden>
        {DRIPS.map(([x, wait, long]) => <i key={x} style={{ left: `${x}%`, animationDelay: `${wait}s`, height: `${long}vh` }} />)}
      </span>
      <span className="icarus-feathers" aria-hidden>
        {FEATHERS.map(([x, wait, fall]) => (
          <svg key={x} viewBox="0 0 16 44" style={{ left: `${x}%`, animationDelay: `${wait}s`, animationDuration: `${fall}s` }}>
            <path className="vane" d="M8 1C14 8 15 20 11 32L8 35 5 32C1 20 2 8 8 1z" />
            <path className="quill" d="M8 6v37M8 14l5-5M8 22l5-5M8 18l-5-5M8 26l-5-5" />
          </svg>
        ))}
      </span>
      <span className="icarus-words" role="status">Icarus tried this too.</span>
    </button>
  );
}
