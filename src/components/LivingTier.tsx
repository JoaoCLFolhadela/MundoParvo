import { useCallback, useState } from 'react';
import { latest } from '../data/indicators';
import { useIndicators } from '../hooks/useIndicators';
import { popPlacement } from '../hooks/placePop';
import { useTapAway } from '../hooks/useTapAway';
import { LIVING_TIERS, tierOfScore } from '../data/livingTiers';

const range = (i: number) => (i === LIVING_TIERS.length - 1 ? `${LIVING_TIERS[i].from}+` : `${LIVING_TIERS[i].from}–${LIVING_TIERS[i + 1].from - 1}`);

/** One pictogram per tier, from an empty bowl to a domed palace. Original drawings in a 100×100 box. */
const PICTOS: React.ReactNode[] = [
  // Destitute: an empty bowl
  <path key="0" d="M26 50h48c0 13-10.7 22-24 22s-24-9-24-22zM40 74h20v4H40z" />,
  // Hard-pressed: a bowl of thin gruel, a wisp of steam
  <g key="1">
    <path d="M26 54h48c0 12-10.7 20-24 20s-24-8-24-20zM40 76h20v4H40z" />
    <path d="M46 47c-4-5 4-8 0-14M56 47c-4-5 4-8 0-14" fill="none" stroke="currentColor" strokeWidth="3.4" strokeLinecap="round" />
  </g>,
  // Getting by: a loaf of bread
  <g key="2">
    <path d="M24 66c-3-14 9-26 26-26s29 12 26 26z" />
    <path d="M38 46l-5 9M50 44l-4 10M62 46l-4 9" stroke="var(--c2)" strokeWidth="3" strokeLinecap="round" />
    <path d="M22 66h56v5H22z" />
  </g>,
  // Modest: bread and a jug
  <g key="3">
    <path d="M18 70c-2-11 6-19 18-19s20 8 18 19z" />
    <path d="M60 38h16l-2 5c5 4 6 12 4 19-1 5-4 8-8 8h-6c-6 0-9-6-8-13 1-6 3-10 5-13z" />
    <path d="M78 46c6 0 7 10 1 13" fill="none" stroke="currentColor" strokeWidth="3.2" />
    <path d="M16 70h68v5H16z" />
  </g>,
  // Comfortable: a cottage
  <g key="4">
    <path d="M22 50L50 28l28 22h-6v26H28V50z" />
    <path d="M44 60h12v16H44z" fill="var(--c2)" />
  </g>,
  // Well-off: a two-window house with a smoking chimney
  <g key="5">
    <path d="M64 30h8v14l-8-6z" />
    <path d="M70 24c-3-3 2-6-1-9" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
    <path d="M18 50L50 26l32 24h-6v28H24V50z" />
    <path d="M45 62h10v16H45zM30 56h9v9h-9zM61 56h9v9h-9z" fill="var(--c2)" />
  </g>,
  // Affluent: a manor with columns
  <g key="6">
    <path d="M16 42L50 24l34 18z" />
    <path d="M20 46h60v5H20zM18 74h64v6H18z" />
    <path d="M24 53h6v19h-6zM37 53h6v19h-6zM57 53h6v19h-6zM70 53h6v19h-6z" />
    <path d="M46 56h8v16h-8z" />
  </g>,
  // Gilded: a domed palace with a pennant
  <g key="7">
    <path d="M49 14h2v12h-2z" />
    <path d="M51 14l9 3-9 3z" />
    <path d="M34 44c0-10 7-17 16-17s16 7 16 17z" />
    <path d="M12 52l6-8h64l6 8zM14 52h72v4H14zM12 76h76v6H12z" />
    <path d="M18 58h6v16h-6zM30 58h6v16h-6zM44 58h12v16H44zM64 58h6v16h-6zM76 58h6v16h-6z" />
  </g>,
];

function Medallion({ tier }: { tier: number }) {
  const metal = LIVING_TIERS[tier].metal;
  // A scalloped seal, so it never reads as a rank coin
  const scallops = 16;
  const pts: string[] = [];
  for (let i = 0; i < scallops * 2; i++) {
    const a = (Math.PI / scallops) * i - Math.PI / 2;
    const r = i % 2 ? 44 : 48;
    pts.push(`${(50 + r * Math.cos(a)).toFixed(1)},${(50 + r * Math.sin(a)).toFixed(1)}`);
  }
  return (
    <svg className={`sol-medal m-${metal}`} viewBox="0 0 100 100" aria-hidden>
      <defs>
        <radialGradient id={`sol-${metal}`} cx="0.38" cy="0.32" r="0.8">
          <stop offset="0" stopColor="var(--c1)" />
          <stop offset="0.55" stopColor="var(--c2)" />
          <stop offset="1" stopColor="var(--c3)" />
        </radialGradient>
      </defs>
      <path className="sol-edge" d={`M${pts.join('L')}Z`} fill={`url(#sol-${metal})`} />
      <circle className="sol-rim" cx="50" cy="50" r="38" />
      <g className="sol-picto" transform="translate(50 50) scale(0.8) translate(-50 -50)" fill="currentColor">
        {PICTOS[tier]}
      </g>
    </svg>
  );
}

/**
 * The overall Standard of living: medallion, tier name and score, with a ladder of the eight tiers.
 * Hovering (or tapping) lists every tier and how the score is made.
 */
export function LivingTier({ iso3, fallback }: { iso3: string; fallback?: number }) {
  const data = useIndicators();
  const [open, setOpen] = useState(false);
  const ref = useTapAway<HTMLDivElement>(open, useCallback(() => setOpen(false), []));
  const p = data ? latest(data.indicators.hdi?.series[iso3]) : undefined;
  const hdi = p?.[1] ?? fallback;
  if (hdi === undefined) return null;
  const score = Math.round(hdi * 100);
  const tier = tierOfScore(score);
  const t = LIVING_TIERS[tier];
  return (
    <div
      ref={ref}
      className={`sol tip${open ? ' open' : ''}`}
      tabIndex={0}
      {...popPlacement}
      onClick={() => setOpen((o) => !o)}
      onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && (e.preventDefault(), setOpen((o) => !o))}
      onPointerLeave={(e) => e.pointerType === 'mouse' && setOpen(false)}
      aria-expanded={open}
      aria-label={`Standard of living ${score}: ${t.name}, tier ${tier + 1} of ${LIVING_TIERS.length}`}
    >
      <Medallion tier={tier} />
      <div className="sol-text">
        <span className="sol-name">{t.name}</span>
        <span className="sol-score">{score}</span>
        <span className="sol-ladder" aria-hidden>
          {LIVING_TIERS.map((x, i) => <i key={x.name} className={`m-${x.metal}${i <= tier ? ' lit' : ''}${i === tier ? ' here' : ''}`} />)}
        </span>
      </div>
      <div className="tip-pop sol-pop" role="tooltip">
        <ol>
          {[...LIVING_TIERS].map((x, i) => ({ ...x, i })).reverse().map((x) => (
            <li key={x.name} className={x.i === tier ? 'here' : ''}>
              <i className={`m-${x.metal}`} /> {x.name} <b>{range(x.i)}</b>
            </li>
          ))}
        </ol>
        <p>Human Development Index × 100{p ? `, ${p[0]}` : ''}: health, schooling and income in one score.</p>
      </div>
    </div>
  );
}
