import { PAIR_COLOURS, sentence, type Pair } from '../data/compare';
import { NO_DATA } from '../data/mapModes';

/** The two layers being paired, and which of them the next pick changes. */
export function CompareBar({ names, slot, onSlot, onStop }: {
  names: [string, string | null];
  slot: 0 | 1;
  onSlot: (s: 0 | 1) => void;
  onStop: () => void;
}) {
  return (
    <div className="compare-bar" role="group" aria-label="Layers being compared">
      {names.map((name, i) => (
        <button key={i} className={`side${i}${slot === i ? ' picking' : ''}`} aria-pressed={slot === i} onClick={() => onSlot(i as 0 | 1)}>
          <i />{name ?? 'Pick a second layer'}
        </button>
      ))}
      <button className="stop" onClick={onStop} aria-label="Back to one layer">×</button>
    </div>
  );
}

/** Four colours, each a plain sentence about a country: the first layer rises to the right, the second upwards. */
export function CompareKey({ pair, graph, onGraph }: { pair: Pair; graph: boolean; onGraph: (on: boolean) => void }) {
  const { x, y } = pair.words;
  return (
    <div className="compare-key">
      {/* Phones can't hold both: one or the other */}
      <div className="view-switch" role="radiogroup" aria-label="Show">
        <button role="radio" aria-checked={!graph} className={graph ? '' : 'active'} onClick={() => onGraph(false)}>Map</button>
        <button role="radio" aria-checked={graph} className={graph ? 'active' : ''} onClick={() => onGraph(true)}>Graph</button>
      </div>
      <div className="pair-square">
        {[1, 0].flatMap((hy) => [0, 1].map((hx) => (
          <span key={`${hx}${hy}`} className={`q${hx}${hy}`} style={{ background: PAIR_COLOURS[hy][hx] }}>
            {sentence(x[hx], y[hy])}
          </span>
        )))}
      </div>
      <div className="pair-foot">
        <span>Above or below the middle country</span>
        <span className="pair-none"><i style={{ background: NO_DATA }} /> no data</span>
        {!graph && <button className="compare-open" onClick={() => onGraph(true)}>Show graph</button>}
      </div>
    </div>
  );
}
