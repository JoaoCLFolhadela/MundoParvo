import { useState } from 'react';
import type { Geography } from '../data/types';

const MONTHS = ['J', 'F', 'M', 'A', 'M', 'J', 'J', 'A', 'S', 'O', 'N', 'D'];
const MONTH_NAMES = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

/** Monthly climate: temperature range bars on top, rainfall bars below (two panels, one axis each). */
export function ClimateChart({ normals }: { normals: NonNullable<Geography['climateNormals']> }) {
  const [hover, setHover] = useState<number | null>(null);
  const W = 400;
  const colW = (W - 30) / 12;
  const tMax = Math.ceil(Math.max(...normals.highC) / 5) * 5;
  const tMin = Math.min(0, Math.floor(Math.min(...normals.lowC) / 5) * 5);
  const rMax = Math.ceil(Math.max(...normals.rainMm) / 50) * 50;
  const TH = 110;
  const RH = 60;
  const ty = (v: number) => 8 + (1 - (v - tMin) / (tMax - tMin)) * TH;
  const ry = (v: number) => TH + 30 + (1 - v / rMax) * RH;
  const x = (i: number) => 30 + i * colW;

  return (
    <div className="climate">
      <svg viewBox={`0 0 ${W} ${TH + RH + 50}`} role="img" aria-label={`Monthly climate of ${normals.city}`}>
        {[tMin, (tMin + tMax) / 2, tMax].map((t) => (
          <g key={t}>
            <line x1={30} x2={W} y1={ty(t)} y2={ty(t)} className="grid" />
            <text x={25} y={ty(t) + 3} textAnchor="end" className="axis">{t}°</text>
          </g>
        ))}
        {[0, rMax].map((r) => (
          <g key={r}>
            <line x1={30} x2={W} y1={ry(r)} y2={ry(r)} className="grid" />
            <text x={25} y={ry(r) + 3} textAnchor="end" className="axis">{r}</text>
          </g>
        ))}
        {normals.highC.map((hi, i) => {
          const lo = normals.lowC[i];
          const rain = normals.rainMm[i];
          return (
            <g key={i} onMouseEnter={() => setHover(i)} onMouseLeave={() => setHover(null)} className={hover === i ? 'month on' : 'month'}>
              <rect x={x(i)} y={0} width={colW} height={TH + RH + 50} fill="transparent" />
              <rect x={x(i) + colW * 0.22} y={ty(hi)} width={colW * 0.56} height={Math.max(2, ty(lo) - ty(hi))} rx={4} className="temp" />
              <rect x={x(i) + colW * 0.22} y={ry(rain)} width={colW * 0.56} height={Math.max(1, ry(0) - ry(rain))} rx={2} className="rain" />
              <text x={x(i) + colW / 2} y={TH + RH + 46} textAnchor="middle" className="axis">{MONTHS[i]}</text>
            </g>
          );
        })}
        <text x={30} y={TH + 24} className="panel-label">Rain (mm)</text>
      </svg>
      <div className="climate-read">
        {hover === null ? (
          <span>Daily high/low (°C) and monthly rain, {normals.city}. Hover a month.</span>
        ) : (
          <span>
            <b>{MONTH_NAMES[hover]}</b>: {normals.lowC[hover]}° to {normals.highC[hover]}°C · {normals.rainMm[hover]} mm rain
          </span>
        )}
      </div>
    </div>
  );
}
