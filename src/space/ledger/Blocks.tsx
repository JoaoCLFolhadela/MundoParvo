import { useState } from 'react';
import type { Block, Item, Photo } from './types';

const num = (v: number) => v.toLocaleString('en-GB');

/** A photo, or a frame saying what belongs there */
export function Picture({ photo, className = '' }: { photo: Photo; className?: string }) {
  return (
    <figure className={`sl-photo ${className}${photo.src ? '' : ' empty'}`}>
      {photo.src ? <img src={photo.src} alt={photo.alt} loading="lazy" /> : (
        <span>
          <svg viewBox="0 0 24 24" aria-hidden><path d="M3 7h4l2-2h6l2 2h4v12H3zM12 16a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7z" /></svg>
          {photo.alt}
        </span>
      )}
      {photo.credit && <figcaption>{photo.credit}</figcaption>}
    </figure>
  );
}

function Items({ items }: { items: Item[] }) {
  return (
    <ul className="sl-items">
      {items.map((i) => (
        <li key={i.name}>
          {i.photo && <Picture photo={i.photo} />}
          <p className="sl-name"><b>{i.name}</b>{i.value && <span>{i.value}</span>}</p>
          <p>{i.text}</p>
        </li>
      ))}
    </ul>
  );
}

function Rows({ rows }: Extract<Block, { type: 'rows' }>) {
  const [open, setOpen] = useState<string | null>(null);
  return (
    <dl className="sl-rows">
      {rows.map((r) => (
        <div key={r.label}>
          <dt>{r.note ? <button aria-expanded={open === r.label} onClick={() => setOpen(open === r.label ? null : r.label)}>{r.label} {open === r.label ? '▾' : '▸'}</button> : r.label}</dt>
          <dd>{r.value}</dd>
          {r.note && open === r.label && <dd className="sl-note">{r.note}</dd>}
        </div>
      ))}
    </dl>
  );
}

export function Bars({ bars, unit }: { unit: string; bars: { label: string; value: number; here?: boolean }[] }) {
  const max = Math.max(...bars.map((b) => Math.abs(b.value)), 1);
  return (
    <ul className="sl-bars">
      {bars.map((b) => (
        <li key={b.label} className={b.here ? 'here' : ''}>
          <span>{b.label}</span>
          <span className="sl-meter"><i style={{ width: `${(Math.abs(b.value) / max) * 100}%` }} /></span>
          <b>{num(b.value).replace('-', '−')} {unit}</b>
        </li>
      ))}
    </ul>
  );
}

/** The inside as a quarter of a ball cut open: press a layer, or its name, to read about it */
function Inside({ layers }: Extract<Block, { type: 'inside' }>) {
  const [open, setOpen] = useState(0);
  const all = layers.reduce((s, l) => s + l.km, 0);
  const R = 150;
  // Thin layers are widened so that they can be seen and pressed
  const drawn = layers.map((l) => Math.max((l.km / all) * R, 7));
  const scale = R / drawn.reduce((a, b) => a + b, 0);
  const radii = drawn.map((_, i) => drawn.slice(i).reduce((a, b) => a + b, 0) * scale);
  return (
    <div className="sl-inside">
      <svg viewBox={`0 0 ${R} ${R}`} aria-hidden>
        {layers.map((l, i) => {
          const outer = radii[i];
          return <path key={l.name} className={open === i ? 'on' : ''} fill={l.colour} onClick={() => setOpen(i)} d={`M0 ${R - outer}A${outer} ${outer} 0 0 1 ${outer} ${R}L0 ${R}Z`} />;
        })}
      </svg>
      <ul>
        {layers.map((l, i) => (
          <li key={l.name}>
            <button aria-pressed={open === i} onClick={() => setOpen(i)}><i style={{ background: l.colour }} />{l.name}<span>{num(l.km)} km</span></button>
          </li>
        ))}
      </ul>
      <p>{layers[open].text}</p>
    </div>
  );
}

function Curve({ lines, ticks, unit, note, title }: Extract<Block, { type: 'curve' }>) {
  const W = 440, H = 170, PAD = { l: 34, r: 10, t: 10, b: 20 };
  const ys = lines.flatMap((l) => l.points.map((p) => p[1]));
  const lo = Math.floor(Math.min(...ys) / 20) * 20;
  const hi = Math.ceil(Math.max(...ys) / 20) * 20;
  const x = (v: number) => PAD.l + v * (W - PAD.l - PAD.r);
  const y = (v: number) => PAD.t + (1 - (v - lo) / (hi - lo || 1)) * (H - PAD.t - PAD.b);
  const marks = [lo, (lo + hi) / 2, hi];
  const [at, setAt] = useState<number | null>(null);
  const near = at === null ? null : lines[0].points.reduce((a, b) => (Math.abs(b[0] - at) < Math.abs(a[0] - at) ? b : a));
  const seek = (e: React.PointerEvent<SVGSVGElement>) => {
    const box = e.currentTarget.getBoundingClientRect();
    setAt((((e.clientX - box.left) / box.width) * W - PAD.l) / (W - PAD.l - PAD.r));
  };
  const temp = (v: number) => `${Math.round(v)} ${unit}`.replace('-', '−');
  return (
    <>
      <svg className="sl-chart" viewBox={`0 0 ${W} ${H}`} role="img" aria-label={title} onPointerDown={seek} onPointerMove={seek} onPointerLeave={(e) => e.pointerType === 'mouse' && setAt(null)}>
        {marks.map((v) => <g key={v}><line className="sl-grid" x1={PAD.l} x2={W - PAD.r} y1={y(v)} y2={y(v)} /><text x={PAD.l - 5} y={y(v) + 3.5} textAnchor="end">{String(v).replace('-', '−')}</text></g>)}
        {ticks.map((t) => <text key={t.x} x={x(t.x)} y={H - 5} textAnchor={t.x > 0.95 ? 'end' : t.x < 0.05 ? 'start' : 'middle'}>{t.label}</text>)}
        {lines.map((l, i) => <path key={l.name} className={`sl-line ${i ? 'other' : 'here'}`} d={l.points.map((p, k) => `${k ? 'L' : 'M'}${x(p[0]).toFixed(1)} ${y(p[1]).toFixed(1)}`).join('')} />)}
        {near && <><circle className="sl-dot here" cx={x(near[0])} cy={y(near[1])} r="4" /><text className="sl-end here" x={x(near[0])} y={y(near[1]) - 8} textAnchor="middle">{temp(near[1])}</text></>}
      </svg>
      {lines.length > 1 && <p className="sl-key">{lines.map((l, i) => <span key={l.name} className={i ? 'other' : 'here'}>{l.name}</span>)}</p>}
      {note && <p className="sl-small">{note}</p>}
    </>
  );
}

function Timeline({ events }: Extract<Block, { type: 'timeline' }>) {
  const [failed, setFailed] = useState(true);
  const count = (o: string) => events.filter((e) => e.outcome === o).length;
  const words = { worked: 'Worked', partly: 'Partly', failed: 'Failed', coming: 'On the way' };
  return (
    <>
      <p className="sl-key">
        {(Object.keys(words) as (keyof typeof words)[]).map((o) => <span key={o} className={o}>{words[o]} {count(o)}</span>)}
        <button aria-pressed={!failed} onClick={() => setFailed(!failed)}>{failed ? 'Hide failures' : 'Show failures'}</button>
      </p>
      <ol className="sl-timeline">
        {events.filter((e) => failed || e.outcome !== 'failed').map((e) => (
          <li key={e.name} className={e.outcome}>
            <span>{e.year}</span>
            <div>
              <p className="sl-name"><b>{e.name}</b><span>{e.who}</span></p>
              <p>{e.text}<span className="sr-only"> ({words[e.outcome]})</span></p>
              {e.photo && <Picture photo={e.photo} />}
            </div>
          </li>
        ))}
      </ol>
    </>
  );
}

export function Blocks({ blocks }: { blocks: Block[] }) {
  return blocks.map((b) => (
    <section key={b.title} className="sl-block">
      <h3>{b.title}</h3>
      {b.type === 'rows' && <Rows {...b} />}
      {b.type === 'items' && <Items items={b.items} />}
      {b.type === 'bars' && <Bars unit={b.unit} bars={b.bars} />}
      {b.type === 'inside' && <Inside {...b} />}
      {b.type === 'curve' && <Curve {...b} />}
      {b.type === 'timeline' && <Timeline {...b} />}
    </section>
  ));
}
