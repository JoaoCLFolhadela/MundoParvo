import { useMemo } from 'react';
import { geoPath, geoStereographic } from 'd3-geo';
import { feature } from 'topojson-client';
import type { FeatureCollection, Geometry } from 'geojson';
import { world } from '../data/worldShapes';
import { CLAIMS, STATIONS, UNCLAIMED, type Claim } from '../data/antarctica';

const SIZE = 320;
const MID = SIZE / 2;
/** Radius of the sector wedges; the claim arcs ring round outside it */
const R = 128;

/** South pole in the middle, Greenwich at the top, east clockwise: the way Antarctica is usually charted. */
const projection = geoStereographic().rotate([0, 90]).clipAngle(32).translate([MID, MID]).scale(R / Math.tan((16 * Math.PI) / 180));

const at = (lon: number, r: number) => {
  const a = (lon * Math.PI) / 180;
  return `${(MID + r * Math.sin(a)).toFixed(1)} ${(MID - r * Math.cos(a)).toFixed(1)}`;
};
const arc = (w: number, e: number, r: number) => `A${r} ${r} 0 ${e - w > 180 ? 1 : 0} 1 ${at(e, r)}`;
const wedge = (w: number, e: number) => `M${MID} ${MID}L${at(w, R)}${arc(w, e, R)}Z`;
const rim = (c: Claim, w: number, e: number) => `M${at(w, R + 6 + c.ring * 8)}${arc(w, e, R + 6 + c.ring * 8)}`;

/** The continent from above, with either the territorial claims or the research stations on it. */
export function PolarChart({ show, lit, onLit }: {
  show: 'claims' | 'stations';
  /** The claimant or station picked out */
  lit: string | null;
  onLit: (name: string | null) => void;
}) {
  const land = useMemo(() => {
    const fc = feature(world, world.objects.countries) as FeatureCollection<Geometry, { name: string }>;
    return geoPath(projection)(fc.features.find((f) => f.properties.name === 'Antarctica')!) ?? '';
  }, []);
  const toggle = (name: string) => () => onLit(lit === name ? null : name);
  return (
    <svg className="polar-chart" viewBox={`0 0 ${SIZE} ${SIZE}`} role="img" aria-label={show === 'claims' ? 'Chart of the territorial claims' : 'Chart of the research stations'}>
      <circle cx={MID} cy={MID} r={R} className="polar-sea" />
      <path d={land} className="polar-land" />
      <clipPath id="polar-shore"><path d={land} /></clipPath>
      {show === 'claims' && (
        <>
          <path d={wedge(...UNCLAIMED)} className="polar-unclaimed" />
          {CLAIMS.map((c) => (
            <g key={c.who} className={`polar-claim${lit === c.who ? ' lit' : ''}`} onClick={toggle(c.who)}>
              {c.sectors.map(([w, e]) => (
                <g key={w}>
                  <path d={wedge(w, e)} fill={c.color} className="polar-sector" />
                  {/* The ice itself takes the claimant's colour, clear of the sea */}
                  <path d={wedge(w, e)} fill={c.color} className="polar-wedge" clipPath="url(#polar-shore)" />
                  <path d={rim(c, w, e)} stroke={c.color} className="polar-rim" />
                </g>
              ))}
              <title>{c.name}</title>
            </g>
          ))}
        </>
      )}
      {[-90, 0, 90, 180].map((lon) => <path key={lon} d={`M${MID} ${MID}L${at(lon, R)}`} className="polar-grid" />)}
      {show === 'stations' && [...STATIONS].sort((a) => (a.name === lit ? 1 : -1)).map((s) => {
        const [x, y] = projection(s.at)!;
        const on = lit === s.name;
        return (
          <g key={s.name} className={`polar-station${on ? ' lit' : ''}${s.summerOnly ? ' summer' : ''}`} onClick={toggle(s.name)}>
            <circle cx={x} cy={y} r={11} className="polar-hit" />
            <circle cx={x} cy={y} r={on ? 6 : 4} />
            <title>{s.name}</title>
          </g>
        );
      })}
      {/* The picked station's name, last so no dot covers it */}
      {show === 'stations' && STATIONS.filter((s) => s.name === lit).map((s) => {
        const [x, y] = projection(s.at)!;
        return <text key={s.name} x={x} y={y - 10} textAnchor={x < 70 ? 'start' : x > SIZE - 70 ? 'end' : 'middle'} className="polar-name">{s.name}</text>;
      })}
    </svg>
  );
}
