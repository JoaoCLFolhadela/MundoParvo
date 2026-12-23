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

/** The blend of colours, a plain sentence for each corner: the first layer rises to the right, the second upwards. */
export function CompareKey({ pair, graph, onGraph }: { pair: Pair; graph: boolean; onGraph: (on: boolean) => void }) {
  const { x, y } = pair.words;
  return (
    <div className="compare-key">
      {/* Phones can't hold both: one or the other */}
      <div className="view-switch" role="radiogroup" aria-label="Show">
        <button role="radio" aria-checked={!graph} className={graph ? '' : 'active'} onClick={() => onGraph(false)}>Map</button>
        <button role="radio" aria-checked={graph} className={graph ? 'active' : ''} onClick={() => onGraph(true)}>Graph</button>
      </div>
      {/* A small framed square of the blend, each corner's sentence beside it. The graph's own axes say the same, so
          a phone showing the graph leaves it out */}
      <div className={`pair-key${graph ? ' with-graph' : ''}`}>
        <span className="q01">{sentence(x[0], '')}<br />{y[1]}</span>
        <span className="q11">{sentence(x[1], '')}<br />{y[1]}</span>
        <span className="q00">{sentence(x[0], '')}<br />{y[0]}</span>
        <span className="q10">{sentence(x[1], '')}<br />{y[0]}</span>
        {/* One gradient left to right along the bottom, another along the top, faded into each other */}
        <div className="pair-square" aria-hidden="true">
          <i style={{ background: `linear-gradient(to right, ${PAIR_COLOURS[0].join(', ')})` }} />
          <i className="upper" style={{ background: `linear-gradient(to right, ${PAIR_COLOURS[1].join(', ')})` }} />
        </div>
      </div>
      <div className="pair-foot">
        <span className="pair-none"><i style={{ background: NO_DATA }} /> no data</span>
        {!graph && <button className="compare-open" onClick={() => onGraph(true)}>Show graph</button>}
      </div>
    </div>
  );
}
