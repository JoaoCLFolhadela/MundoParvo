import { useState } from 'react';
import { CONTENDERS, MOMENTS, PARTS, TIMES, TIME_LABELS, total } from './habitability';

const W = 440;
const H = 190;
const PAD = { l: 26, r: 74, t: 8, b: 22 };
const x = (t: number) => PAD.l + ((t - TIMES[0]) / (TIMES[TIMES.length - 1] - TIMES[0])) * (W - PAD.l - PAD.r);
const y = (v: number) => PAD.t + (1 - v / 100) * (H - PAD.t - PAD.b);

/** One world's score today and the five things it is made of */
export function Score({ here }: { here: string }) {
  const parts = CONTENDERS.find((c) => c.id === here)?.at[TIMES.indexOf(0)];
  if (!parts) return null;
  return (
    <section className="sl-block">
      <h3>Habitability</h3>
      <p className="sl-score"><b>{total(parts)}</b> / 100</p>
      <ul className="sl-bars">
        {PARTS.map((name, k) => (
          <li key={name}><span>{name}</span><span className="sl-meter"><i style={{ width: `${parts[k] * 5}%` }} /></span><b>{parts[k]} / 20</b></li>
        ))}
      </ul>
    </section>
  );
}

/** The habitability score: a line per world through time, and the ranking at the chosen moment */
export function Ranking({ here }: { here: string }) {
  const [at, setAt] = useState(TIMES.indexOf(0));
  const [other, setOther] = useState('earth');
  const [open, setOpen] = useState<string | null>(here);

  const ranked = CONTENDERS.map((c) => ({ ...c, score: total(c.at[at]) })).sort((a, b) => (b.score ?? -1) - (a.score ?? -1));
  const path = (c: (typeof CONTENDERS)[number]) => c.at.flatMap((s, i) => (s ? `${i ? 'L' : 'M'}${x(TIMES[i]).toFixed(1)} ${y(total(s)!).toFixed(1)}` : [])).join('');
  const role = (id: string) => (id === here ? 'here' : id === other ? 'other' : 'rest');
  // This world and the one compared with are drawn last, on top
  const order = [...CONTENDERS].sort((a, b) => ['rest', 'other', 'here'].indexOf(role(a.id)) - ['rest', 'other', 'here'].indexOf(role(b.id)));
  /** Where along the drawing a press landed, as the nearest moment */
  const seek = (e: React.PointerEvent<SVGSVGElement>) => {
    const box = e.currentTarget.getBoundingClientRect();
    const px = ((e.clientX - box.left) / box.width) * W;
    setAt(TIMES.reduce((best, t, i) => (Math.abs(x(t) - px) < Math.abs(x(TIMES[best]) - px) ? i : best), 0));
  };

  // Names at the line ends, pushed apart where they would collide
  const ends = order.filter((c) => role(c.id) !== 'rest').map((c) => {
    const i = c.at.reduce((last, s, k) => (s ? k : last), 0);
    return { c, yy: y(total(c.at[i])!), xx: x(TIMES[i]) };
  }).sort((a, b) => a.yy - b.yy);
  ends.forEach((e, i) => { if (i && e.yy - ends[i - 1].yy < 13) e.yy = ends[i - 1].yy + 13; });

  return (
    <section className="sl-block">
      <svg className="sl-chart" viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`Habitability score of seven worlds from 4 billion years ago to 7.5 billion years from now`} onPointerDown={seek}>
        {[0, 50, 100].map((v) => (
          <g key={v}><line className="sl-grid" x1={PAD.l} x2={W - PAD.r} y1={y(v)} y2={y(v)} /><text x={PAD.l - 5} y={y(v) + 3.5} textAnchor="end">{v}</text></g>
        ))}
        {[[-4, '−4'], [0, 'Today'], [4, '+4'], [7.5, '+7.5 bn years']].map(([t, label]) => (
          <text key={t} x={x(t as number)} y={H - 6} textAnchor={t === 7.5 ? 'end' : 'middle'}>{label}</text>
        ))}
        <line className="sl-now" x1={x(TIMES[at])} x2={x(TIMES[at])} y1={PAD.t} y2={H - PAD.b} />
        {order.map((c) => <path key={c.id} className={`sl-line ${role(c.id)}`} d={path(c)} />)}
        {order.filter((c) => role(c.id) !== 'rest' && c.at[at]).map((c) => <circle key={c.id} className={`sl-dot ${role(c.id)}`} cx={x(TIMES[at])} cy={y(total(c.at[at])!)} r="4" />)}
        {ends.map((e) => <text key={e.c.id} className={`sl-end ${role(e.c.id)}`} x={Math.min(e.xx + 6, W - PAD.r + 6)} y={e.yy + 4}>{e.c.name}</text>)}
      </svg>
      <input className="sl-slider" type="range" min={0} max={TIMES.length - 1} value={at} onChange={(e) => setAt(Number(e.target.value))} aria-label="Moment in time" aria-valuetext={TIME_LABELS[at]} />
      <p className="sl-moment" aria-live="polite"><b>{TIME_LABELS[at]}.</b> {MOMENTS[at]}</p>
      <ol className="sl-ranking">
        {ranked.map((c, i) => (
          <li key={c.id} className={role(c.id)}>
            <button aria-expanded={open === c.id} onClick={() => { setOpen(open === c.id ? null : c.id); if (c.id !== here) setOther(c.id); }}>
              <span>{c.score === null ? '' : i + 1}</span>
              <span>{c.name}</span>
              <span className="sl-meter"><i style={{ width: `${c.score ?? 0}%` }} /></span>
              <b>{c.score ?? 'Gone'}</b>
            </button>
            {open === c.id && c.at[at] && (
              <dl className="sl-parts">
                {PARTS.map((name, k) => <div key={name}><dt>{name}</dt><dd>{c.at[at]![k]}<small> / 20</small></dd></div>)}
              </dl>
            )}
          </li>
        ))}
      </ol>
    </section>
  );
}
