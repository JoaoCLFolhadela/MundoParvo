import { useEffect, useRef, useState } from 'react';

/*
 * What is at the bottom of the black hole, for whoever keeps zooming: down a throat of light (`plunge` in galaxy3d.ts),
 * all goes black, and after a silence, news from home. Then we are thrown out over the place in question. One tap skips to the landing.
 */
export interface Landing { name: string; lon: number; lat: number }

/** Petty quarrels only: never real people, politics or religion */
const QUARRELS: (Landing & { about: string })[] = [
  { about: 'pineapple on pizza', name: 'Naples', lon: 14.27, lat: 40.85 },
  { about: 'whether the cream or the jam goes first', name: 'Exeter', lon: -3.53, lat: 50.72 },
  { about: 'whether a small beer is a fino or an imperial', name: 'Porto', lon: -8.61, lat: 41.15 },
  { about: 'whether a hot dog is a sandwich', name: 'Chicago', lon: -87.63, lat: 41.88 },
  { about: 'which way round the toilet roll should hang', name: 'Zurich', lon: 8.54, lat: 47.37 },
  { about: 'how to say “GIF”', name: 'San Francisco', lon: -122.42, lat: 37.77 },
];
const KEY = 'mundoparvo.falls';
/** When the line appears, and when we are thrown out, in milliseconds */
const WORDS_AT = 5300;
const OUT_AT = 12500;

/** A different one each time, starting with the pizza */
function next() {
  let n = 0;
  try {
    n = Number(localStorage.getItem(KEY)) || 0;
    localStorage.setItem(KEY, String(n + 1));
  } catch { /* private browsing: always the pizza */ }
  return QUARRELS[n % QUARRELS.length];
}

export default function Swallowed({ onOut }: { onOut: (to: Landing) => void }) {
  const [quarrel] = useState(next);
  const [speaking, setSpeaking] = useState(false);
  const out = useRef(onOut);
  useEffect(() => {
    out.current = onOut;
  });
  useEffect(() => {
    const words = setTimeout(() => setSpeaking(true), WORDS_AT);
    const leave = setTimeout(() => out.current(quarrel), OUT_AT);
    return () => {
      clearTimeout(words);
      clearTimeout(leave);
    };
  }, [quarrel]);
  return (
    <button type="button" className="space-swallowed" onClick={() => onOut(quarrel)} autoFocus>
      <span role="status">{speaking && `You have crossed the edge of space and time. Meanwhile, on Earth, someone is arguing about ${quarrel.about}.`}</span>
    </button>
  );
}
