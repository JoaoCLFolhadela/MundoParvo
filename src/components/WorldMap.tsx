import { memo, useCallback, useEffect, useMemo, useRef, useState, type CSSProperties, type MouseEvent } from 'react';
import { geoGraticule10, geoNaturalEarth1, geoPath } from 'd3-geo';
import { select } from 'd3-selection';
import { zoom, zoomIdentity, type ZoomBehavior } from 'd3-zoom';
import 'd3-transition';
import { feature, mesh } from 'topojson-client';
import type { Feature, FeatureCollection, Geometry } from 'geojson';
import type { GeometryCollection, Topology } from 'topojson-specification';
import world from 'world-atlas/countries-50m.json';
import { countries } from '../data';
import { NUMERIC_TO_ISO3 } from '../data/isoNumeric';
import { factOfTheDay } from '../data/factOfTheDay';
import { formatValue, ordinal } from '../data/indicators';
import { choropleth, glance, MAP_MODES, NO_DATA, RAMP, type MapMode } from '../data/mapModes';
import { DENSITY_BREAKS, DENSITY_COLOURS, DENSITY_LAND, DENSITY_SOURCE, MEGAREGIONS, type Megaregion } from '../data/density';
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

/** The density picture: a half-size base for the whole world, then full-size tiles (see scripts/fetch-density.mjs). */
const TILE_COLS = 8;
const TILE_ROWS = 4;
const BASE_PX_PER_UNIT = 3;

/** Screen scale of the map's viewBox, and its offset inside the svg (the box is fitted or cropped on phones). */
function viewBoxFit(rect: { width: number; height: number }, narrow: boolean) {
  const s = (narrow ? Math.max : Math.min)(rect.width / WIDTH, rect.height / HEIGHT);
  return { s, offX: (rect.width - WIDTH * s) / 2, offY: (rect.height - HEIGHT * s) / 2 };
}

/**
 * Full-size density tiles needed for what is on screen, as "col-row" keys. None while the base picture
 * is already sharp enough for the screen, so the world view decodes one small picture only.
 */
function tilesInView(t: { x: number; y: number; k: number }, rect: { width: number; height: number }, narrow: boolean) {
  const { s, offX, offY } = viewBoxFit(rect, narrow);
  if (s * t.k * (window.devicePixelRatio || 1) <= BASE_PX_PER_UNIT * 1.1) return '';
  const toMap = (px: number, py: number) => [((px - offX) / s - t.x) / t.k, ((py - offY) / s - t.y) / t.k];
  const [x0, y0] = toMap(0, 0);
  const [x1, y1] = toMap(rect.width, rect.height);
  const tw = WIDTH / TILE_COLS;
  const th = HEIGHT / TILE_ROWS;
  const keys: string[] = [];
  for (let r = Math.max(0, Math.floor(y0 / th)); r <= Math.min(TILE_ROWS - 1, Math.floor(y1 / th)); r++) {
    for (let c = Math.max(0, Math.floor(x0 / tw)); c <= Math.min(TILE_COLS - 1, Math.floor(x1 / tw)); c++) keys.push(`${c}-${r}`);
  }
  return keys.join(',');
}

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
  const area = data && iso3 && mode === 'density' ? glance(data, 'area', iso3) : null;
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
      {pop && area && area.value > 0 && (
        <div className="glance-mode">
          <span>People per km², country average</span>
          <b>{Math.round(pop.value / area.value).toLocaleString('en-GB')}</b>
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
interface BeltPick { region: Megaregion | null; belts: BeltLabel[]; onPick: (r: Megaregion | null) => void }

function MapModes({ mode, onMode, pick }: { mode: MapMode['id']; onMode: (m: MapMode['id']) => void; pick: BeltPick }) {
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
      {mode === 'density' && <DensityLegend {...pick} />}
    </div>
  );
}

/** Legend for the density layer: the ink ramp, then the story of whichever named belt is picked. */
/** Lists only the famous belts (the rest are named on the map as you zoom), so the legend stays short. */
function DensityLegend({ region, belts, onPick }: BeltPick) {
  return (
    <div className="density-legend">
      <div className="mode-legend">
        <span>People per km²</span>
        <div className="ramp labelled">
          {DENSITY_COLOURS.map((c, i) => (
            <span key={c}>
              <i style={{ background: c }} />
              <small>{DENSITY_BREAKS[i].toLocaleString('en-GB')}{i === DENSITY_BREAKS.length - 1 ? '+' : ''}</small>
            </span>
          ))}
        </div>
      </div>
      <p className="region-note belt-list">
        <span className="hint">Crowded belts:</span>
        {belts.filter(({ r }) => r.minZoom <= 1).map(({ r }) => (
          <button key={r.name} className={r === region ? 'active' : ''} onClick={() => onPick(r === region ? null : r)}>{r.name}</button>
        ))}
        {region && <button className="region-close" onClick={() => onPick(null)} aria-label="Clear the highlight">×</button>}
      </p>
      <a className="layer-source" href={DENSITY_SOURCE.url} target="_blank" rel="noreferrer">{DENSITY_SOURCE.name}, CC BY 4.0</a>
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
  /** The belt whose story card is open, and where on screen to show it */
  const [beltCard, setBeltCard] = useState<BeltCardAt | null>(null);
  const [modeChoice, setMode] = useState<MapMode['id']>('political');
  const mode = god ? modeChoice : 'political';
  const data = useIndicators();
  const scale = useMemo(() => (data && mode !== 'political' ? choropleth(data, mode) : null), [data, mode]);
  const density = mode === 'density';
  const [region, setRegion] = useState<Megaregion | null>(null);
  /** Full-size density tiles on screen ("col-row" keys), kept up to date while the density layer is on */
  const [tiles, setTiles] = useState('');
  const densityRef = useRef(density);
  const narrowRef = useRef(narrow);
  const transformRef = useRef(zoomIdentity);
  const refreshTiles = useCallback(() => {
    const svg = svgRef.current;
    if (!svg || !densityRef.current) return;
    setTiles(tilesInView(transformRef.current, svg.getBoundingClientRect(), narrowRef.current));
  }, []);
  useEffect(() => {
    densityRef.current = density;
    narrowRef.current = narrow;
    refreshTiles();
  }, [density, narrow, refreshTiles]);

  const [cities, setCities] = useState<City[]>([]);
  useEffect(() => {
    import('../data/generated/cities.json').then((m) => setCities(m.default as City[])).catch(() => {});
  }, []);

  // All geometry is projected to SVG path strings once, never again on zoom, pan or hover.
  const { features, paths, path, graticule, outline, projection, borders } = useMemo(() => {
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
      // Every border as one path, redrawn above the density picture so nations stay readable under the ink
      borders: p(mesh(topo, topo.objects.countries)) ?? '',
      outline: p({ type: 'Sphere' }) ?? '',
      projection,
    };
  }, []);

  /** Screen pixels per map unit at zoom 1 */
  const [fitScale, setFitScale] = useState(1);
  useEffect(() => {
    const onResize = () => {
      const isNarrow = window.innerWidth < 700;
      setNarrow(isNarrow);
      if (svgRef.current) setFitScale(viewBoxFit(svgRef.current.getBoundingClientRect(), isNarrow).s);
    };
    onResize();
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
      transformRef.current = latest;
      const s = zoomStep(latest.k);
      if (s !== step) {
        step = s;
        setKStep(s);
        refreshTiles();
      }
    };
    const behaviour = zoom<SVGSVGElement, unknown>()
      .scaleExtent([1, 12])
      .translateExtent([[0, 0], [WIDTH, HEIGHT]])
      .on('start', (e) => {
        // A drag or wheel by the visitor (not a camera flight) puts the belt card away
        if (e.sourceEvent) setBeltCard(null);
      })
      .on('zoom', (e) => {
        latest = e.transform;
        if (!frame) frame = requestAnimationFrame(apply);
      })
      .on('end', (e) => {
        transformRef.current = e.transform;
        refreshTiles();
      });
    zoomRef.current = behaviour;
    select(svgRef.current).call(behaviour);
    return () => cancelAnimationFrame(frame);
  }, [refreshTiles]);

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
    const { s, offX, offY } = viewBoxFit(rect, narrow);
    const screenX = narrow ? rect.width / 2 : (rect.width - 554) / 2;
    const screenY = narrow ? rect.height * 0.16 : rect.height / 2;
    const tx = (screenX - offX) / s;
    const ty = (screenY - offY) / s;
    const target = zoomIdentity.translate(tx, ty).scale(Math.max(1.5, k)).translate(-cx, -cy);
    select(svgRef.current).transition().duration(750).call(zoomRef.current.transform, target);
  }, [selectedId, features, path, narrow]);

  // A country's capital always appears first: no other city of that country shows before it
  // (otherwise Geneva would stand in for Bern at the European view).
  const beltLabels = useMemo(() => layoutBelts(projection), [projection]);

  // Picking a belt from the legend flies the camera to it (hovering a name on the map does not)
  const pickFromLegend = useCallback((r: Megaregion | null) => {
    setRegion(r);
    const label = r && beltLabels.find((l) => l.r === r);
    if (!r) setBeltCard(null);
    if (!label || !svgRef.current || !zoomRef.current) return;
    const xs = label.pts.map((p) => p[0]);
    const ys = label.pts.map((p) => p[1]);
    const pad = label.width;
    const [x0, x1, y0, y1] = [Math.min(...xs) - pad, Math.max(...xs) + pad, Math.min(...ys) - pad, Math.max(...ys) + pad];
    const k = Math.max(1.6, Math.min(6, 0.45 / Math.max((x1 - x0) / WIDTH, (y1 - y0) / HEIGHT)));
    const rect = svgRef.current.getBoundingClientRect();
    const s = (narrow ? Math.max : Math.min)(rect.width / WIDTH, rect.height / HEIGHT);
    const screenX = narrow ? rect.width / 2 : rect.width * 0.55;
    const screenY = narrow ? rect.height * 0.32 : rect.height * 0.4;
    const tx = (screenX - (rect.width - WIDTH * s) / 2) / s;
    const ty = (screenY - (rect.height - HEIGHT * s) / 2) / s;
    const target = zoomIdentity.translate(tx, ty).scale(k).translate(-(x0 + x1) / 2, -(y0 + y1) / 2);
    select(svgRef.current).transition().duration(750).call(zoomRef.current.transform, target);
    // Open the belt's card beside where the belt will sit once the camera arrives
    const toScreen = (x: number, y: number) => {
      const [px, py] = target.apply([x, y]);
      return [rect.left + (rect.width - WIDTH * s) / 2 + px * s, rect.top + (rect.height - HEIGHT * s) / 2 + py * s];
    };
    const [left, top] = toScreen(x0, y0);
    const [right, bottom] = toScreen(x1, y1);
    setBeltCard({ r: label.r, box: { left, top, right, bottom } });
  }, [narrow, beltLabels]);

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
  // Belt names showing at this zoom
  const belts = useMemo(() => (density ? beltLabels.filter((l) => kStep >= l.r.minZoom) : []), [density, beltLabels, kStep]);

  const visibleCities = useMemo(() => {
    const k = kStep;
    // Belt names go down first, so city labels give way to them instead of printing on top
    const placed: { x0: number; y0: number; x1: number; y1: number }[] = belts.flatMap((l) => beltBoxes(l, k));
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
  }, [projected, kStep, belts]);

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
    setBeltCard(null);
    const c = countryAt(e);
    if (c) onSelectRef.current(c.id, c.name);
  }, []);

  const fills = useMemo(
    () => features.map((f) => {
      const id = String(f.id);
      const iso3 = NUMERIC_TO_ISO3[id];
      if (density) return DENSITY_LAND;
      return scale ? (iso3 && scale.colour[iso3]) || NO_DATA : id in countries ? colourFor(id) : UNCHARTED;
    }),
    [features, scale, density],
  );

  return (
    <div className="map-frame">
      <div className="map-box">
        <svg ref={svgRef} viewBox={`0 0 ${WIDTH} ${HEIGHT}`} preserveAspectRatio={narrow ? 'xMidYMid slice' : 'xMidYMid meet'} className={`world-map${scale || density ? ' recoloured' : ''}`} role="img" aria-label="World map">
          <defs>
            <radialGradient id="sea" cx="50%" cy="45%" r="70%">
              <stop offset="0%" stopColor="#4f7378" />
              <stop offset="100%" stopColor="#2b4448" />
            </radialGradient>
          </defs>
          <g ref={viewRef} className="map-view">
            <path d={outline} fill="url(#sea)" />
            <path d={graticule} className="graticule" />
            <Countries features={features} paths={paths} fills={fills} recoloured={Boolean(scale) || density} selectedId={selectedId} onMove={onMove} onLeave={onLeave} onClick={onClick} />
            {density && <DensityLayer borders={borders} tiles={tiles} />}
            {density && region && <BeltBand label={beltLabels.find((l) => l.r === region)} k={kStep} pxPerUnit={fitScale * kStep * (window.devicePixelRatio || 1)} />}
            {selectedIndex >= 0 && (
              <>
                {/* Drawn under the cities so names stay readable. Glow drawn as a wide soft stroke rather than a CSS drop-shadow, which blurred while zooming */}
                <path d={paths[selectedIndex]} fill="none" stroke="#f3d27a" pointerEvents="none" className="selected-glow" />
                <path d={paths[selectedIndex]} fill="none" stroke="#f3d27a" pointerEvents="none" className="selected-outline" />
              </>
            )}
            <Cities cities={visibleCities} />
            {density && (
              <Megaregions
                labels={belts}
                active={region}
                onPick={(r, x, y, tapped) => {
                  setRegion(r);
                  setBeltCard({ r, box: { left: x, right: x, top: y, bottom: y } });
                  // A tap opens the card clear of the painted belt, measured once it is drawn
                  if (tapped) requestAnimationFrame(() => {
                    const band = svgRef.current?.querySelector('.belt-band .wash')?.getBoundingClientRect();
                    if (band) setBeltCard({ r, box: { left: band.left, right: band.right, top: band.top, bottom: band.bottom } });
                  });
                }}
                onLeave={() => { if (!narrow) setBeltCard(null); }}
              />
            )}
            <path d={outline} className="sphere-edge" />
          </g>
        </svg>
        <PaperGrain narrow={narrow} />
      </div>
      {hover && !narrow && !beltCard && <GlanceCard hover={hover} mode={mode} />}
      {density && beltCard && <BeltCard {...beltCard} onClose={() => setBeltCard(null)} />}
      {god ? (
        <MapModes mode={mode} onMode={setMode} pick={{ region: density ? region : null, belts, onPick: pickFromLegend }} />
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

/**
 * The density picture, made by `npm run density` already in this map's projection and frame, so it
 * lies exactly over the countries. It ignores the pointer, so hovering and clicking nations still work.
 */
const DensityLayer = memo(function DensityLayer({ borders, tiles }: { borders: string; tiles: string }) {
  const dir = `${import.meta.env.BASE_URL}density/`;
  const tw = WIDTH / TILE_COLS;
  const th = HEIGHT / TILE_ROWS;
  return (
    <g pointerEvents="none">
      <image href={`${dir}base.png`} x={0} y={0} width={WIDTH} height={HEIGHT} className="density-image" />
      {/* Sharp tiles over the base, only where you look; each overlaps its neighbours a hair to hide seams */}
      {tiles && tiles.split(',').map((key) => {
        const [c, r] = key.split('-').map(Number);
        return <image key={key} href={`${dir}t${key}.png`} x={c * tw - 0.02} y={r * th - 0.02} width={tw + 0.04} height={th + 0.04} className="density-image" />;
      })}
      <path d={borders} className="density-borders" />
    </g>
  );
});

interface BeltLabel {
  r: Megaregion;
  x: number;
  y: number;
  angle: number;
  /** The belt's course as an SVG path, and the band's width, both in map units */
  d: string;
  width: number;
  pts: [number, number][];
  /** Drawn as a filled outline rather than a band */
  filled: boolean;
}

/** Name position and angle (from the belt's two ends, never upside down) and its highlight band. */
function layoutBelts(projection: (p: [number, number]) => [number, number] | null): BeltLabel[] {
  return MEGAREGIONS.flatMap((r) => {
    const pts = r.line.map((p) => projection(p));
    if (pts.some((p) => !p)) return [];
    const xy = pts as [number, number][];
    const a = xy[0];
    const b = xy[xy.length - 1];
    let angle = xy.length > 1 && !r.labelAt ? (Math.atan2(b[1] - a[1], b[0] - a[0]) * 180) / Math.PI : 0;
    if (angle > 90) angle -= 180;
    if (angle < -90) angle += 180;
    const at = r.labelAt ? projection(r.labelAt) : null;
    const [x, y] = at ?? [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
    // Map units per km here: one degree of latitude is about 111 km
    const [lon, lat] = r.line[0];
    const north = projection([lon, lat + 1]);
    const perKm = north ? Math.hypot(north[0] - a[0], north[1] - a[1]) / 111 : 0.03;
    const outline = r.area?.map((p) => projection(p)).filter((p): p is [number, number] => Boolean(p));
    const d = outline ? smoothPath(outline, true) : smoothPath(xy);
    return [{ r, x, y, angle, d, width: r.km * perKm, pts: outline ?? xy, filled: Boolean(outline) }];
  });
}

/** A smooth curve through the points (Catmull-Rom as cubic Béziers), so a belt bends like a brush stroke. */
function smoothPath(p: [number, number][], closed = false) {
  const f = (v: number) => v.toFixed(2);
  if (p.length === 1) return `M${f(p[0][0])},${f(p[0][1])}l0.01,0`;
  const n = p.length;
  const at = (i: number) => (closed ? p[(i + n) % n] : p[Math.max(0, Math.min(n - 1, i))]);
  let d = `M${f(p[0][0])},${f(p[0][1])}`;
  for (let i = 0; i < (closed ? n : n - 1); i++) {
    const p0 = at(i - 1);
    const p1 = at(i);
    const p2 = at(i + 1);
    const p3 = at(i + 2);
    d += `C${f(p1[0] + (p2[0] - p0[0]) / 6)},${f(p1[1] + (p2[1] - p0[1]) / 6)} ${f(p2[0] - (p3[0] - p1[0]) / 6)},${f(p2[1] - (p3[1] - p1[1]) / 6)} ${f(p2[0])},${f(p2[1])}`;
  }
  return closed ? `${d}Z` : d;
}

/**
 * The picked belt, washed on like watercolour: a translucent blue that tints the density beneath
 * without hiding it (blend mode "color"), a darker rim where the paint pools, and edges roughened by
 * a noise filter, as on hand-drawn atlas maps.
 */
function BeltBand({ label, k, pxPerUnit }: { label?: BeltLabel; k: number; pxPerUnit: number }) {
  if (!label) return null;
  const xs = label.pts.map((p) => p[0]);
  const ys = label.pts.map((p) => p[1]);
  // Brush size: the band's width, never under 22 screen pixels so it still shows from orbit;
  // for an outline, a share of its size
  const w = label.filled
    ? Math.max(Math.min(Math.max(...xs) - Math.min(...xs), Math.max(...ys) - Math.min(...ys)) * 0.25, 22 / k)
    : Math.max(label.width, 22 / k);
  // Filter only the band's own box: a filter as big as the whole map grew past what phone browsers
  // allow once zoomed in, and they then dropped the highlight altogether
  const pad = w * 1.2;
  const fx = Math.min(...xs) - pad;
  const fy = Math.min(...ys) - pad;
  const fw = Math.max(...xs) - Math.min(...xs) + pad * 2;
  const fh = Math.max(...ys) - Math.min(...ys) + pad * 2;
  // Past about 4000 device pixels a side, paint the band with clean edges instead
  const brush = Math.max(fw, fh) * pxPerUnit < 4000;
  const paint = label.filled
    ? { className: 'wash filled', style: { strokeWidth: w * 0.16 } }
    : { className: 'wash', style: { strokeWidth: w } };
  return (
    <g className="belt-band" pointerEvents="none">
      <filter id="brush" filterUnits="userSpaceOnUse" x={fx} y={fy} width={fw} height={fh}>
        <feTurbulence type="fractalNoise" baseFrequency={(0.7 / w).toFixed(4)} numOctaves={2} seed={7} result="noise" />
        <feDisplacementMap in="SourceGraphic" in2="noise" scale={w * 0.16} xChannelSelector="R" yChannelSelector="G" result="ragged" />
        <feGaussianBlur in="ragged" stdDeviation={w * 0.03} />
      </filter>
      <g filter={brush ? 'url(#brush)' : undefined} className="wash-layer">
        <path d={label.d} {...paint} />
        {!label.filled && <path d={label.d} className="wash core" style={{ strokeWidth: w * 0.55 }} />}
      </g>
    </g>
  );
}

/** Belt name width in screen pixels (13px italic, widely spaced). */
const beltWidth = (name: string) => name.length * 8.6;

/** Small boxes strung along a (possibly slanted) belt name, in map units at zoom k, for label collisions. */
function beltBoxes({ r, x, y, angle }: BeltLabel, k: number) {
  const half = beltWidth(r.name) / 2;
  const dx = Math.cos((angle * Math.PI) / 180);
  const dy = Math.sin((angle * Math.PI) / 180);
  const boxes = [];
  for (let t = -half; t <= half; t += 10) {
    const cx = x + (t * dx) / k;
    const cy = y + (t * dy) / k;
    boxes.push({ x0: cx - 9 / k, y0: cy - 9 / k, x1: cx + 9 / k, y1: cy + 9 / k });
  }
  return boxes;
}

/** A belt's story, in a small card by its name: on hover (desktop), on tap or when picked from the legend. */
interface BeltCardAt {
  r: Megaregion;
  /** Screen box to keep clear: the hovered point, or the painted belt */
  box: { left: number; top: number; right: number; bottom: number };
}

function BeltCard({ r, box, onClose }: BeltCardAt & { onClose: () => void }) {
  const width = Math.min(280, window.innerWidth - 24);
  const height = 170;
  const cx = (box.left + box.right) / 2;
  const left = Math.max(12, Math.min(cx - width / 2, window.innerWidth - width - 12));
  // Below the belt if it fits, else above it, else in the top corner of the map
  const fitsBelow = box.bottom + 18 + height < window.innerHeight - 120;
  const fitsAbove = box.top - 18 - height > 60;
  const style = fitsBelow ? { top: box.bottom + 18 } : fitsAbove ? { top: box.top - 18 } : { top: 80 };
  return (
    <div className={`map-tooltip belt-card${!fitsBelow && fitsAbove ? ' above' : ''}`} style={{ left, width, ...style }} role="dialog" aria-label={r.name}>
      <div className="belt-card-head">
        <strong>{r.name}</strong>
        <button onClick={onClose} aria-label="Close">×</button>
      </div>
      <p>{r.note}</p>
    </div>
  );
}

/** Names of the great crowded belts, lettered along their length like an old atlas. Tap or hover to read about one. */
function Megaregions({ labels, active, onPick, onLeave }: {
  labels: BeltLabel[];
  active: Megaregion | null;
  onPick: (r: Megaregion, x: number, y: number, tapped: boolean) => void;
  onLeave: () => void;
}) {
  return (
    <g className="megaregions">
      {labels.map(({ r, x, y, angle }) => (
        <g
          key={r.name}
          className={`megaregion${active === r ? ' active' : ''}`}
          style={{ transform: `translate(${x}px, ${y}px) scale(calc(1 / var(--k, 1))) rotate(${angle}deg)` }}
          onMouseEnter={(e) => onPick(r, e.clientX, e.clientY, false)}
          onMouseLeave={onLeave}
          onClick={(e) => { e.stopPropagation(); onPick(r, e.clientX, e.clientY, true); }}
          role="button"
          aria-label={r.name}
        >
          <text textAnchor="middle" y={4}>{r.name}</text>
        </g>
      ))}
    </g>
  );
}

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
