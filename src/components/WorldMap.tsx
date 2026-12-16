import { useEffect, useMemo, useRef, useState } from 'react';
import { geoGraticule10, geoNaturalEarth1, geoPath } from 'd3-geo';
import { select } from 'd3-selection';
import { zoom, zoomIdentity, type ZoomBehavior, type ZoomTransform } from 'd3-zoom';
import 'd3-transition';
import { feature } from 'topojson-client';
import type { Feature, FeatureCollection, Geometry } from 'geojson';
import type { GeometryCollection, Topology } from 'topojson-specification';
import world from 'world-atlas/countries-50m.json';
import { countries } from '../data';
import { NUMERIC_TO_ISO3 } from '../data/isoNumeric';
import { factOfTheDay } from '../data/factOfTheDay';
import { formatValue, ordinal } from '../data/indicators';
import { choropleth, glance, MAP_MODES, NO_DATA, RAMP, type MapMode } from '../data/mapModes';
import { useIndicators } from '../hooks/useIndicators';

interface City { n: string; x: number; y: number; p: number; c: 0 | 1; r: number }

/** Zoom level at which a city appears: capitals first, then the biggest cities. */
const minZoom = (c: City) =>
  c.c ? (c.r <= 1 ? 1.3 : 2) : c.p >= 5e6 ? 2.5 : c.p >= 2e6 ? 3.2 : c.p >= 1e6 ? 3.8 : c.p >= 5e5 ? 6 : 8;

const WIDTH = 1000;
const HEIGHT = 520;

type CountryFeature = Feature<Geometry, { name: string }>;

// Muted "old atlas" political colours. Each country gets a stable one from its id.
const PALETTE = ['#b9a57a', '#a7b07f', '#c4a27f', '#9fae96', '#c9b48a', '#b49a86', '#a3a988', '#bfae95', '#9db0a2', '#c2a98e'];
const colourFor = (id: string) => PALETTE[(Number(id) * 7 + id.length) % PALETTE.length] ?? PALETTE[0];

interface Props {
  selectedId: string | null;
  onSelect: (id: string, name: string) => void;
  /** God mode: map modes and fuller glance cards */
  god: boolean;
}

type Hover = { id: string; name: string; x: number; y: number };

/** The "glance" layer: a small card on hover with the essentials, and the current map mode's value in God mode. */
function GlanceCard({ hover, mode }: { hover: Hover; mode: MapMode['id'] }) {
  const data = useIndicators();
  const profile = countries[hover.id];
  const iso3 = NUMERIC_TO_ISO3[hover.id];
  const pop = data && iso3 ? glance(data, 'population', iso3) : null;
  const gdp = data && iso3 ? glance(data, 'gdpPerCapita', iso3) : null;
  const m = data && iso3 && mode !== 'political' ? glance(data, mode, iso3) : null;
  const fact = profile ? factOfTheDay(profile) : null;
  // Keep the card on screen near the right and bottom edges
  const left = Math.min(hover.x + 14, window.innerWidth - 270);
  const top = hover.y + 200 > window.innerHeight ? hover.y - 14 : hover.y + 14;
  return (
    <div className={`map-tooltip glance${top < hover.y ? ' above' : ''}`} style={{ left, top }}>
      <div className="glance-head">
        {profile && <span className="glance-flag">{profile.flag}</span>}
        <div>
          <strong>{hover.name}</strong>
          <span>{profile ? `Capital: ${profile.capital}` : 'Uncharted · no ledger yet'}</span>
        </div>
      </div>
      {m && (
        <div className="glance-mode">
          <span>{m.label}</span>
          <b>{formatValue(m.value, m.unit)}</b>
          {m.rank && <small>{ordinal(m.rank.rank)} of {m.rank.of} · {m.year}</small>}
        </div>
      )}
      {(pop || gdp) && (
        <dl className="glance-stats">
          {pop && <><dt>People</dt><dd>{formatValue(pop.value, 'count')}</dd></>}
          {gdp && <><dt>Wealth per person</dt><dd>{formatValue(gdp.value, 'usd')}</dd></>}
        </dl>
      )}
      {fact && <p className="glance-fact">{fact}</p>}
      {profile && <em className="glance-cta">Click to open the ledger</em>}
    </div>
  );
}

/** Map-mode picker and its legend, shown in God mode instead of the plain legend. */
function MapModes({ mode, onMode }: { mode: MapMode['id']; onMode: (m: MapMode['id']) => void }) {
  const data = useIndicators();
  const scale = data && mode !== 'political' ? choropleth(data, mode) : null;
  const unit = data && mode !== 'political' ? data.indicators[mode]?.unit : undefined;
  return (
    <div className="map-modes">
      <div className="mode-buttons" role="radiogroup" aria-label="Map mode">
        {MAP_MODES.map((m) => (
          <button key={m.id} role="radio" aria-checked={mode === m.id} className={mode === m.id ? 'active' : ''} onClick={() => onMode(m.id)} title={m.label}>
            <span aria-hidden>{m.glyph}</span>{m.label}
          </button>
        ))}
      </div>
      {scale && unit && (
        <div className="mode-legend">
          <span>{formatValue(scale.min, unit, true)}</span>
          <div className="ramp">{RAMP.map((c, i) => <i key={c} style={{ background: c }} title={`up to ${formatValue(scale.breaks[i], unit)}`} />)}</div>
          <span>{formatValue(scale.max, unit, true)}</span>
          <span className="no-data"><i style={{ background: NO_DATA }} /> no data</span>
        </div>
      )}
    </div>
  );
}

export function WorldMap({ selectedId, onSelect, god }: Props) {
  const svgRef = useRef<SVGSVGElement>(null);
  const zoomRef = useRef<ZoomBehavior<SVGSVGElement, unknown> | null>(null);
  const [transform, setTransform] = useState<ZoomTransform>(zoomIdentity);
  const [narrow, setNarrow] = useState(() => window.innerWidth < 700);
  const [hover, setHover] = useState<Hover | null>(null);
  const [modeChoice, setMode] = useState<MapMode['id']>('political');
  const mode = god ? modeChoice : 'political';
  const data = useIndicators();
  const scale = useMemo(() => (data && mode !== 'political' ? choropleth(data, mode) : null), [data, mode]);

  const [cities, setCities] = useState<City[]>([]);
  useEffect(() => {
    import('../data/generated/cities.json').then((m) => setCities(m.default as City[])).catch(() => {});
  }, []);

  const { features, path, graticule, outline, projection } = useMemo(() => {
    const topo = world as unknown as Topology<{ countries: GeometryCollection<{ name: string }> }>;
    const fc = feature(topo, topo.objects.countries) as FeatureCollection<Geometry, { name: string }>;
    const projection = geoNaturalEarth1().fitExtent([[8, 8], [WIDTH - 8, HEIGHT - 8]], { type: 'Sphere' });
    const p = geoPath(projection);
    return {
      features: fc.features.filter((f) => f.properties.name !== 'Antarctica') as CountryFeature[],
      path: p,
      graticule: p(geoGraticule10()) ?? '',
      outline: p({ type: 'Sphere' }) ?? '',
      projection,
    };
  }, []);

  useEffect(() => {
    const onResize = () => setNarrow(window.innerWidth < 700);
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  useEffect(() => {
    if (!svgRef.current) return;
    const behaviour = zoom<SVGSVGElement, unknown>()
      .scaleExtent([1, 12])
      .translateExtent([[0, 0], [WIDTH, HEIGHT]])
      .on('zoom', (e) => setTransform(e.transform));
    zoomRef.current = behaviour;
    select(svgRef.current).call(behaviour);
  }, []);

  // Fly the camera to the selected country, leaving room on the right for the ledger panel.
  useEffect(() => {
    if (!svgRef.current || !zoomRef.current || !selectedId) return;
    const f = features.find((x) => String(x.id) === selectedId);
    if (!f) return;
    const [[x0, y0], [x1, y1]] = path.bounds(f);
    const k = Math.min(4, 0.35 / Math.max((x1 - x0) / WIDTH, (y1 - y0) / HEIGHT));
    const cx = (x0 + x1) / 2;
    const cy = (y0 + y1) / 2;
    // Where on screen the country should land: left of the ledger on desktop, above the bottom sheet on phones.
    const rect = svgRef.current.getBoundingClientRect();
    const s = (narrow ? Math.max : Math.min)(rect.width / WIDTH, rect.height / HEIGHT);
    const offX = (rect.width - WIDTH * s) / 2;
    const offY = (rect.height - HEIGHT * s) / 2;
    const screenX = narrow ? rect.width / 2 : (rect.width - 554) / 2;
    const screenY = narrow ? rect.height * 0.16 : rect.height / 2;
    const tx = (screenX - offX) / s;
    const ty = (screenY - offY) / s;
    const target = zoomIdentity.translate(tx, ty).scale(Math.max(1.5, k)).translate(-cx, -cy);
    select(svgRef.current).transition().duration(750).call(zoomRef.current.transform, target);
  }, [selectedId, features, path, narrow]);

  const strokeScale = 1 / transform.k;

  // Cities shown at this zoom, most important first, skipping any whose label would overlap one already placed
  const visibleCities = useMemo(() => {
    const k = transform.k;
    const placed: { x0: number; y0: number; x1: number; y1: number }[] = [];
    const out: { c: City; x: number; y: number }[] = [];
    for (const c of cities) {
      if (k < minZoom(c)) continue;
      const pt = projection([c.x, c.y]);
      if (!pt) continue;
      const [x, y] = pt;
      const box = { x0: x - 4 / k, y0: y - 7 / k, x1: x + (8 + c.n.length * (c.c ? 7.2 : 5.6)) / k, y1: y + 7 / k };
      if (placed.some((b) => box.x0 < b.x1 && box.x1 > b.x0 && box.y0 < b.y1 && box.y1 > b.y0)) continue;
      placed.push(box);
      out.push({ c, x, y });
    }
    return out;
  }, [cities, projection, transform.k]);
  const selected = features.find((f) => String(f.id) === selectedId);

  return (
    <div className="map-frame">
      <svg ref={svgRef} viewBox={`0 0 ${WIDTH} ${HEIGHT}`} preserveAspectRatio={narrow ? 'xMidYMid slice' : 'xMidYMid meet'} className={`world-map${scale ? " recoloured" : ""}`} role="img" aria-label="World map">
        <defs>
          <radialGradient id="sea" cx="50%" cy="45%" r="70%">
            <stop offset="0%" stopColor="#4f7378" />
            <stop offset="100%" stopColor="#2b4448" />
          </radialGradient>
          <filter id="paper" x="0" y="0" width="100%" height="100%">
            <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="4" />
            <feColorMatrix values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 0.10 0" />
            <feComposite in2="SourceGraphic" operator="in" />
          </filter>
        </defs>
        <g transform={transform.toString()}>
          <path d={outline} fill="url(#sea)" />
          <path d={graticule} fill="none" stroke="#9fc1bd" strokeOpacity={0.18} strokeWidth={0.6 * strokeScale} />
          {features.map((f) => {
            const id = String(f.id);
            const charted = id in countries;
            const iso3 = NUMERIC_TO_ISO3[id];
            const fill = scale ? (iso3 && scale.colour[iso3]) || NO_DATA : colourFor(id);
            return (
              <path
                key={id + f.properties.name}
                d={path(f) ?? ''}
                className={`country${charted ? ' charted' : ''}${id === selectedId ? ' selected' : ''}`}
                fill={fill}
                strokeWidth={0.5 * strokeScale}
                onMouseMove={(e) => setHover({ id, name: f.properties.name, x: e.clientX, y: e.clientY })}
                onMouseLeave={() => setHover(null)}
                onClick={() => onSelect(id, f.properties.name)}
              />
            );
          })}
          {/* Banners over charted nations */}
          {features
            .filter((f) => String(f.id) in countries)
            .map((f) => {
              const [x, y] = path.centroid(f);
              return (
                <g key={'pin' + f.id} transform={`translate(${x},${y}) scale(${strokeScale})`} className="pin" pointerEvents="none">
                  <circle r={5} fill="#c9a24a" stroke="#3a2a14" strokeWidth={1.2} />
                  <circle r={2} fill="#3a2a14" />
                </g>
              );
            })}
          {/* Cities: appear progressively as the map zooms in */}
          <g className="cities" pointerEvents="none">
            {visibleCities.map(({ c, x, y }) => (
              <g key={c.n + c.x} transform={`translate(${x},${y}) scale(${strokeScale})`} className={c.c ? 'city capital' : 'city'}>
                {c.c ? <rect x={-3} y={-3} width={6} height={6} transform="rotate(45)" /> : <circle r={2.2} />}
                <text x={5} y={3.5}>{c.n}</text>
              </g>
            ))}
          </g>
          {selected && (
            <path d={path(selected) ?? ''} fill="none" stroke="#f3d27a" strokeWidth={2 * strokeScale} pointerEvents="none" className="selected-outline" />
          )}
          <path d={outline} fill="none" stroke="#1d2b2d" strokeWidth={2 * strokeScale} />
        </g>
        <rect width={WIDTH} height={HEIGHT} filter="url(#paper)" pointerEvents="none" fill="#000" />
      </svg>
      {hover && !narrow && <GlanceCard hover={hover} mode={mode} />}
      {god ? (
        <MapModes mode={mode} onMode={setMode} />
      ) : (
        <div className="map-legend">
          <span className="legend-pin" /> Charted nation · {narrow ? 'tap a country, pinch to zoom' : 'hover for a glance, click for the ledger'}
        </div>
      )}
    </div>
  );
}
