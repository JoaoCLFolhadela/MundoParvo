import { memo, useCallback, useEffect, useMemo, useRef, useState, type CSSProperties, type MouseEvent } from 'react';
import { geoGraticule10, geoNaturalEarth1, geoPath } from 'd3-geo';
import { select } from 'd3-selection';
import { zoom, zoomIdentity, type ZoomBehavior } from 'd3-zoom';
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
import { useMoney } from '../hooks/useCurrency';

interface City { n: string; x: number; y: number; p: number; c: 0 | 1; r: number; a: string }

/**
 * Zoom level at which a city appears. Natural Earth's scalerank (0 = most important) drives it, so
 * the world view stays clean: only the great capitals at first, then other capitals, then big cities.
 */
const minZoom = (c: City) =>
  c.c
    ? c.r <= 0 ? 1.6 : c.r <= 2 ? 2.4 : c.r <= 4 ? 3.4 : 4.8
    : c.r <= 1 ? 3 : c.r <= 2 ? 4.2 : c.r <= 3 ? 5.6 : c.r <= 4 ? 7.5 : 10;

/** Free space (screen units) kept around every city label so they never crowd each other. */
const LABEL_PAD_X = 10;
const LABEL_PAD_Y = 3;

/** Zoom snapped down to quarter-octave steps: city placement only recomputes when this changes. */
const zoomStep = (k: number) => 2 ** (Math.floor(Math.log2(k) * 4 + 1e-6) / 4);

const WIDTH = 1000;
const HEIGHT = 520;

type CountryFeature = Feature<Geometry, { name: string }>;

// Muted "old atlas" political colours. Each country gets a stable one from its id.
const PALETTE = ['#b9a57a', '#a7b07f', '#c4a27f', '#9fae96', '#c9b48a', '#b49a86', '#a3a988', '#bfae95', '#9db0a2', '#c2a98e'];
const colourFor = (id: string) => PALETTE[(Number(id) * 7 + id.length) % PALETTE.length] ?? PALETTE[0];
/** Nations without a ledger yet stay blank, like unpainted land on an old chart. */
const UNCHARTED = '#efe8da';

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
  const money = useMoney();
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
        {profile && <img className="glance-flag" src={profile.flag} alt="" />}
        <div>
          <strong>{hover.name}</strong>
          <span>{profile ? `Capital: ${profile.capital}` : 'Uncharted · no ledger yet'}</span>
        </div>
      </div>
      {m && (
        <div className="glance-mode">
          <span>{m.label}</span>
          <b>{formatValue(m.value, m.unit, false, money)}</b>
          {m.rank && <small>{ordinal(m.rank.rank)} of {m.rank.of} · {m.year}</small>}
        </div>
      )}
      {(pop || gdp) && (
        <dl className="glance-stats">
          {pop && <><dt>People</dt><dd>{formatValue(pop.value, 'count')}</dd></>}
          {gdp && <><dt>Wealth per person</dt><dd>{formatValue(gdp.value, 'eur', false, money)}</dd></>}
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
  const money = useMoney();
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
          <span>{formatValue(scale.min, unit, true, money)}</span>
          <div className="ramp">{RAMP.map((c, i) => <i key={c} style={{ background: c }} title={`up to ${formatValue(scale.breaks[i], unit, false, money)}`} />)}</div>
          <span>{formatValue(scale.max, unit, true, money)}</span>
          <span className="no-data"><i style={{ background: NO_DATA }} /> no data</span>
        </div>
      )}
    </div>
  );
}

export function WorldMap({ selectedId, onSelect, god }: Props) {
  const svgRef = useRef<SVGSVGElement>(null);
  const viewRef = useRef<SVGGElement>(null);
  const zoomRef = useRef<ZoomBehavior<SVGSVGElement, unknown> | null>(null);
  // Zoom level snapped to steps; the live transform is written straight to the DOM, not to React state
  const [kStep, setKStep] = useState(1);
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

  // All geometry is projected to SVG path strings once, never again on zoom, pan or hover.
  const { features, paths, path, graticule, outline, projection } = useMemo(() => {
    const topo = world as unknown as Topology<{ countries: GeometryCollection<{ name: string }> }>;
    const fc = feature(topo, topo.objects.countries) as FeatureCollection<Geometry, { name: string }>;
    const projection = geoNaturalEarth1().fitExtent([[8, 8], [WIDTH - 8, HEIGHT - 8]], { type: 'Sphere' });
    const p = geoPath(projection);
    const features = fc.features.filter((f) => f.properties.name !== 'Antarctica') as CountryFeature[];
    return {
      features,
      paths: features.map((f) => p(f) ?? ''),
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
    let frame = 0;
    let latest = zoomIdentity;
    let step = 1;
    // Apply at most once per animation frame: move the whole map with one transform and let CSS keep
    // strokes, pins and labels at a constant on-screen size through the --k variable.
    const apply = () => {
      frame = 0;
      const g = viewRef.current;
      if (!g) return;
      g.setAttribute('transform', latest.toString());
      g.style.setProperty('--k', String(latest.k));
      const s = zoomStep(latest.k);
      if (s !== step) {
        step = s;
        setKStep(s);
      }
    };
    const behaviour = zoom<SVGSVGElement, unknown>()
      .scaleExtent([1, 12])
      .translateExtent([[0, 0], [WIDTH, HEIGHT]])
      .on('zoom', (e) => {
        latest = e.transform;
        if (!frame) frame = requestAnimationFrame(apply);
      });
    zoomRef.current = behaviour;
    select(svgRef.current).call(behaviour);
    return () => cancelAnimationFrame(frame);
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

  // A country's capital always appears first: no other city of that country shows before it
  // (otherwise Geneva would stand in for Bern at the European view).
  const projected = useMemo(() => {
    const capitalZoom = new Map<string, number>();
    for (const c of cities) if (c.c) capitalZoom.set(c.a, Math.min(capitalZoom.get(c.a) ?? Infinity, minZoom(c)));
    return cities.flatMap((c) => {
      const pt = projection([c.x, c.y]);
      const min = c.c ? minZoom(c) : Math.max(minZoom(c), capitalZoom.get(c.a) ?? 0);
      return pt ? [{ c, x: pt[0], y: pt[1], min }] : [];
    });
  }, [cities, projection]);

  // Cities shown at this zoom step, most important first, skipping any whose label (plus breathing
  // room) would touch one already placed. Boxes use the step, which is never above the live zoom, so
  // labels only gain space between steps.
  const visibleCities = useMemo(() => {
    const k = kStep;
    const placed: { x0: number; y0: number; x1: number; y1: number }[] = [];
    const out: typeof projected = [];
    for (const p of projected) {
      if (k < p.min) continue;
      const { c, x, y } = p;
      const box = {
        x0: x - (4 + LABEL_PAD_X) / k,
        y0: y - (7 + LABEL_PAD_Y) / k,
        x1: x + (8 + c.n.length * (c.c ? 7.2 : 5.6) + LABEL_PAD_X) / k,
        y1: y + (7 + LABEL_PAD_Y) / k,
      };
      if (placed.some((b) => box.x0 < b.x1 && box.x1 > b.x0 && box.y0 < b.y1 && box.y1 > b.y0)) continue;
      placed.push(box);
      out.push(p);
    }
    return out;
  }, [projected, kStep]);

  const selectedIndex = features.findIndex((f) => String(f.id) === selectedId);

  // One set of listeners for all countries; the hovered country is read from the path's data attributes.
  const onSelectRef = useRef(onSelect);
  useEffect(() => {
    onSelectRef.current = onSelect;
  }, [onSelect]);
  const countryAt = (e: MouseEvent) => {
    const el = e.target as SVGElement;
    return el.dataset.id ? { id: el.dataset.id, name: el.dataset.name ?? '' } : null;
  };
  const onMove = useCallback((e: MouseEvent) => {
    const c = countryAt(e);
    setHover(c ? { ...c, x: e.clientX, y: e.clientY } : null);
  }, []);
  const onLeave = useCallback(() => setHover(null), []);
  const onClick = useCallback((e: MouseEvent) => {
    const c = countryAt(e);
    if (c) onSelectRef.current(c.id, c.name);
  }, []);

  const fills = useMemo(
    () => features.map((f) => {
      const id = String(f.id);
      const iso3 = NUMERIC_TO_ISO3[id];
      return scale ? (iso3 && scale.colour[iso3]) || NO_DATA : id in countries ? colourFor(id) : UNCHARTED;
    }),
    [features, scale],
  );

  return (
    <div className="map-frame">
      <div className="map-box">
        <svg ref={svgRef} viewBox={`0 0 ${WIDTH} ${HEIGHT}`} preserveAspectRatio={narrow ? 'xMidYMid slice' : 'xMidYMid meet'} className={`world-map${scale ? ' recoloured' : ''}`} role="img" aria-label="World map">
          <defs>
            <radialGradient id="sea" cx="50%" cy="45%" r="70%">
              <stop offset="0%" stopColor="#4f7378" />
              <stop offset="100%" stopColor="#2b4448" />
            </radialGradient>
          </defs>
          <g ref={viewRef} className="map-view">
            <path d={outline} fill="url(#sea)" />
            <path d={graticule} className="graticule" />
            <Countries features={features} paths={paths} fills={fills} recoloured={Boolean(scale)} selectedId={selectedId} onMove={onMove} onLeave={onLeave} onClick={onClick} />
            {selectedIndex >= 0 && (
              <>
                {/* Drawn under the cities so names stay readable. Glow drawn as a wide soft stroke rather than a CSS drop-shadow, which blurred while zooming */}
                <path d={paths[selectedIndex]} fill="none" stroke="#f3d27a" pointerEvents="none" className="selected-glow" />
                <path d={paths[selectedIndex]} fill="none" stroke="#f3d27a" pointerEvents="none" className="selected-outline" />
              </>
            )}
            <Cities cities={visibleCities} />
            <path d={outline} className="sphere-edge" />
          </g>
        </svg>
        <PaperGrain narrow={narrow} />
      </div>
      {hover && !narrow && <GlanceCard hover={hover} mode={mode} />}
      {god ? (
        <MapModes mode={mode} onMode={setMode} />
      ) : (
        <div className="map-legend">
          <span className="legend-swatch" /> Coloured nations have a ledger · {narrow ? 'tap a country, pinch to zoom' : 'hover for a glance, click for the ledger'}
        </div>
      )}
    </div>
  );
}

/** Keeps a marker at a fixed on-screen size wherever the map is zoomed (--k is the live zoom). */
const screenSized = (x: number, y: number) => ({ transform: `translate(${x}px, ${y}px) scale(calc(1 / var(--k, 1)))` });

interface CountriesProps {
  features: CountryFeature[];
  paths: string[];
  fills: string[];
  recoloured: boolean;
  selectedId: string | null;
  onMove: (e: MouseEvent) => void;
  onLeave: () => void;
  onClick: (e: MouseEvent) => void;
}

/** The heavy layer (every border on Earth). Memoised so it only re-renders when colours or the selection change. */
/**
 * Lighten / saturate a hex colour in JS. CSS filters on map paths made Chrome reuse a cached,
 * low-resolution image while zooming (the map looked blurred for a moment), so tints are baked in.
 */
function tint(hex: string, light: number, sat: number) {
  const n = parseInt(hex.slice(1), 16);
  const rgb = [(n >> 16) & 255, (n >> 8) & 255, n & 255];
  const grey = (rgb[0] + rgb[1] + rgb[2]) / 3;
  const out = rgb.map((c) => Math.max(0, Math.min(255, Math.round((grey + (c - grey) * sat) * light))));
  return `#${out.map((c) => c.toString(16).padStart(2, '0')).join('')}`;
}

const Countries = memo(function Countries({ features, paths, fills, recoloured, selectedId, onMove, onLeave, onClick }: CountriesProps) {
  return (
    <g onMouseMove={onMove} onMouseLeave={onLeave} onClick={onClick}>
      {features.map((f, i) => {
        const id = String(f.id);
        const charted = id in countries;
        const selected = id === selectedId;
        const base = fills[i];
        const fill = selected && (charted || recoloured) ? tint(base, 1.15, 1.5) : charted && !recoloured ? tint(base, 1, 1.35) : base;
        return (
          <path
            key={id + f.properties.name}
            d={paths[i]}
            data-id={id}
            data-name={f.properties.name}
            className={`country${charted ? ' charted' : ''}${selected ? ' selected' : ''}`}
            fill={fill}
            style={{ '--hover': !charted && !recoloured ? '#fbf7ee' : tint(fill, recoloured ? 1.12 : 1.18, recoloured ? 1 : 1.2) } as CSSProperties}
          />
        );
      })}
    </g>
  );
});

const Cities = memo(function Cities({ cities }: { cities: { c: City; x: number; y: number }[] }) {
  return (
    <g className="cities" pointerEvents="none">
      {cities.map(({ c, x, y }) => (
        <g key={c.n + c.x} style={screenSized(x, y)} className={c.c ? 'city capital' : 'city'}>
          {c.c ? <rect x={-3} y={-3} width={6} height={6} transform="rotate(45)" /> : <circle r={2.2} />}
          <text x={5} y={3.5}>{c.n}</text>
        </g>
      ))}
    </g>
  );
});

/**
 * The paper grain sits in its own layer above the map. Being separate and static, the browser draws
 * its (costly) noise filter once instead of on every frame of a zoom or pan.
 */
const PaperGrain = memo(function PaperGrain({ narrow }: { narrow: boolean }) {
  return (
    <svg className="paper-grain" viewBox={`0 0 ${WIDTH} ${HEIGHT}`} preserveAspectRatio={narrow ? 'xMidYMid slice' : 'xMidYMid meet'} aria-hidden>
      <filter id="paper" x="0" y="0" width="100%" height="100%">
        <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="4" />
        <feColorMatrix values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 0.10 0" />
        <feComposite in2="SourceGraphic" operator="in" />
      </filter>
      {/* Oversized so the grain also covers the strips beyond the map's own aspect ratio */}
      <rect x={-WIDTH} y={-HEIGHT} width={WIDTH * 3} height={HEIGHT * 3} filter="url(#paper)" fill="#000" />
    </svg>
  );
});
