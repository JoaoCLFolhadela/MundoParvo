import type { ReactNode } from 'react';
import { blend, capital, lean, type Pair } from '../data/compare';
import { NO_DATA } from '../data/mapModes';

/** The key follows the same uneven blend as the map, sampled along each side */
const STOPS = [0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => i / 8);
const FADE = `linear-gradient(to top, ${STOPS.map((t) => `rgba(0,0,0,${lean(t)})`).join(', ')})`;

/** The two layers being paired, each with its own switch, and which of them the next pick changes. */
export function CompareBar({ names, switches, slot, onSlot, onStop }: {
  names: [string, string | null];
  switches: [ReactNode, ReactNode];
  slot: 0 | 1;
  onSlot: (s: 0 | 1) => void;
  onStop: () => void;
}) {
  return (
    <div className="compare-bar" role="group" aria-label="Layers being compared">
      {names.map((name, i) => (
        <div key={i} className="compare-side">
          <button className={`side${i}${slot === i ? ' picking' : ''}`} aria-pressed={slot === i} onClick={() => onSlot(i as 0 | 1)}>
            <i />{name ?? 'Pick a second layer'}
          </button>
          {switches[i]}
        </div>
      ))}
      <button className="stop" onClick={onStop} aria-label="Back to one layer">×</button>
    </div>
  );
}

/** The blend of colours, named on two sides: the first layer rises to the right, the second upwards. */
export function CompareKey({ pair, graph, onGraph }: { pair: Pair; graph: boolean; onGraph: (on: boolean) => void }) {
  const { x, y } = pair.words;
  return (
    <div className="compare-key">
      {/* Phones can't hold both: one or the other */}
      <div className="view-switch" role="radiogroup" aria-label="Show">
        <button role="radio" aria-checked={!graph} className={graph ? '' : 'active'} onClick={() => onGraph(false)}>Map</button>
        <button role="radio" aria-checked={graph} className={graph ? 'active' : ''} onClick={() => onGraph(true)}>Graph</button>
      </div>
      {/* A small framed square of the blend, each side named by what it rises towards. The graph's own axes say the
          same, so a phone showing the graph leaves it out */}
      <div className={`pair-key${graph ? ' with-graph' : ''}`}>
        <span className="up">{capital(y[1])} <b>↑</b></span>
        <span className="across">{capital(x[1])} <b>→</b></span>
        <span className="pair-none"><i style={{ background: NO_DATA }} /> no data</span>
        {/* One gradient left to right along the bottom, another along the top, faded into each other */}
        <div className="pair-square" aria-hidden="true">
          <i style={{ background: `linear-gradient(to right, ${STOPS.map((t) => blend(t, 0)).join(', ')})` }} />
          <i style={{ background: `linear-gradient(to right, ${STOPS.map((t) => blend(t, 1)).join(', ')})`, maskImage: FADE, WebkitMaskImage: FADE }} />
        </div>
      </div>
      {!graph && <button className="compare-open" onClick={() => onGraph(true)}>Show graph</button>}
    </div>
  );
}
