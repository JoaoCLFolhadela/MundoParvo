import { Fragment, memo, useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState, type CSSProperties, type MouseEvent, type ReactNode, type RefObject } from 'react';
import { geoNaturalEarth1, geoPath } from 'd3-geo';
import { select } from 'd3-selection';
import { zoom, zoomIdentity, type ZoomBehavior } from 'd3-zoom';
import { smoothWheel } from './smoothWheel';
import 'd3-transition';
import { feature } from 'topojson-client';
import type { Feature, FeatureCollection, Geometry } from 'geojson';
import { world } from '../data/worldShapes';
import { countries, loadCountry } from '../data';
import { ANTARCTICA_FLAG, ANTARCTICA_ID } from '../data/antarctica';
import { colourFor, GREENLAND_ID, ICE, UNCHARTED } from '../data/mapColours';
import { seaNames, type SeaName } from '../data/oceans';
import { VATICAN_ID } from '../data/vatican/id';

const ITALY_ID = '380';
/** Screen pixels: how wide Vatican City must be drawn (zoomed well into Rome), and how near a press counts */
const VATICAN_SHOWS = 0.5;
const VATICAN_REACH = 14;
import { NUMERIC_TO_ISO3 } from '../data/isoNumeric';
import { ledgerStat, ledgerStats } from '../data/ledgerStats';
import { roundFigure } from '../data/round';
import { convertText } from '../data/money';
import type { CountryProfile } from '../data/types';
import { formatValue, ordinal } from '../data/indicators';
import { choropleth, CUSTOM_MODES, glance, LAYER_CATEGORIES, LAYER_GROUPS, MAP_MODES, modeIcon, NO_DATA, NONE, rampOf, STARS_RAMP, type LayerCategoryId, type LayerGroupId, type MapMode } from '../data/mapModes';
import { CLIMATE_ZONES } from '../data/climate';
import { WaterLayer } from './WaterLayer';
import { useUncounted } from '../hooks/useUncounted';
import { LayerIcon } from './LayerIcons';
import { buildPair, canCompare, type Pair, type PairPoint } from '../data/compare';
import { CompareBar, CompareKey } from './CompareBar';
import { CompareGraph } from './CompareGraph';
import { loadZones, zoneTint, type TimeZone } from '../data/timezones';
import { ledgerSpot, type LedgerSpot } from '../data/ledgerSpot';
import { isTrivia, layerKey, type View, viewFor, viewsOf, triviaNames, triviaSnapshot, layerIndicator, TRIVIA, type TriviaKey } from '../data/trivia';
import { mixSlices, POWER_SOURCES, type EnergyData, type Mix, type NuclearSite } from '../data/energy';
import { useEnergy } from '../hooks/useEnergy';
import { DENSITY_BREAKS, DENSITY_COLOURS, DENSITY_LAND, MEGAREGIONS, type Megaregion } from '../data/density';
import { faithColours, faithsOf, FAITHS, loadReligion, SHADE_STEPS, type Faith, type ReligionData } from '../data/religion';
import { explorer, usePinRead } from '../hooks/useExplorer';
import { faithPinLabel, LANDMARK_LAYERS, LANDMARKS, pinKey, type Landmark, type LandmarkKind } from '../data/landmarks';
import { useIndicators } from '../hooks/useIndicators';
import { useFloating } from '../hooks/useFloating';
import { useHoverOpen } from '../hooks/useHoverOpen';
import { useSeaZones } from '../data/eez';
import { faithInk, LandmarkBadge, LandmarkMedallion, RouteBadge, WarBadge, WarMedallion } from './LandmarkIcons';
import { CONFLICTS, runningFor, sinceLabel, type Conflict } from '../data/conflicts';
import { CentreBadge, EconCentreCard, EconCentreLayer, type CentreSpot } from './EconCentre';
import { CENTRE } from '../data/econCentre';
import { pilgrimageLabel, PILGRIMAGES, type Pilgrimage } from '../data/pilgrimages';
import { ReligionToken } from './ReligionIcons';
import { useMoney } from '../hooks/useCurrency';
import { sourceTitle } from '../data/sourceTitle';
import { SpaceGate } from '../space/SpaceGate';
import type { Landing } from '../space/Swallowed';
import { spaceHint } from '../hooks/spaceHint';
import { isSociety, SOCIETY, societyOf, societySnapshot, type SocietyKey } from '../data/society';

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

type Box = { x0: number; y0: number; x1: number; y1: number };
/** Where a city's name sits beside its dot. Capitals may also go above or below, so none is crowded out. */
type LabelSide = 'right' | 'left' | 'above' | 'below';
const CAPITAL_SIDES: LabelSide[] = ['right', 'left', 'above', 'below'];
const CITY_SIDES: LabelSide[] = ['right', 'left'];

/**
 * A label's box in map units at zoom k. Roomy boxes carry the breathing room; snug ones are just the
 * letters, used only when a capital would otherwise not fit at all.
 */
function labelBox({ c, x, y }: { c: City; x: number; y: number }, side: LabelSide, k: number, snug: boolean): Box {
  const w = c.n.length * (c.c ? 7.2 : 5.6);
  const px = snug ? 1 : LABEL_PAD_X;
  const py = snug ? 0 : LABEL_PAD_Y;
  const h = snug ? 5 : 7;
  const [x0, y0, x1, y1] =
    side === 'right' ? [-4, -h, 8 + w, h]
    : side === 'left' ? [-8 - w, -h, 4, h]
    : side === 'above' ? [-w / 2, -16, w / 2, -5]
    : [-w / 2, 5, w / 2, 16];
  return { x0: x + (x0 - px) / k, y0: y + (y0 - py) / k, x1: x + (x1 + px) / k, y1: y + (y1 + py) / k };
}

const overlaps = (b: Box, placed: Box[]) => placed.some((q) => b.x0 < q.x1 && b.x1 > q.x0 && b.y0 < q.y1 && b.y1 > q.y0);

/** Where the text goes for each side (the dot sits at 0,0). */
const LABEL_TEXT: Record<LabelSide, { x: number; y: number; anchor: 'start' | 'end' | 'middle' }> = {
  right: { x: 5, y: 3.5, anchor: 'start' },
  left: { x: -5, y: 3.5, anchor: 'end' },
  above: { x: 0, y: -6, anchor: 'middle' },
  below: { x: 0, y: 13.5, anchor: 'middle' },
};

/** Zoom snapped down to quarter-octave steps: city placement only recomputes when this changes. */
const zoomStep = (k: number) => 2 ** (Math.floor(Math.log2(k) * 4 + 1e-6) / 4);

const WIDTH = 1000;
const HEIGHT = 520;
/** Where the view of the map ends: short of its full height, so that Antarctica sits on the bottom edge of the screen */
const FOOT = 500;

/** A picture layer: a half-size base for the whole world, then full-size tiles (see scripts/fetch-{density,night}.mjs). */
const TILE_COLS = 8;
const TILE_ROWS = 4;
const BASE_PX_PER_UNIT = 3;
/** The terrain's close-up tiles, f<col>-<row>.png: mirrors FINE_* in scripts/fetch-land.mjs */
const FINE_COLS = 32;
const FINE_ROWS = 16;
/** Screen pixels per map unit past which the full-size tiles (6 to a unit) begin to show their pixels */
const FINE_FROM = 8;

/** An upright screen keeps the map in its middle: at the foot it would leave most of the screen bare above */
const upright = (rect: { width: number; height: number }) => rect.height > rect.width;

/** Screen scale of the map's viewBox, and its offset inside the svg (the box is fitted or cropped on phones). */
function viewBoxFit(rect: { width: number; height: number }, narrow: boolean) {
  const s = (narrow ? Math.max : Math.min)(rect.width / WIDTH, rect.height / FOOT);
  // A whole view rests on the bottom of a screen that lies on its side, with any spare sea above it
  return { s, offX: (rect.width - WIDTH * s) / 2, offY: (rect.height - FOOT * s) * (narrow || upright(rect) ? 0.5 : 1) };
}

/**
 * The part of the viewBox actually on screen, in map units. On phones the box is cropped (slice), so the
 * zoom must know the real view: measured against the whole box, the world looks fully visible at zoom 1
 * and sideways drags are clamped away until you zoom in.
 */
function visibleExtent(svg: SVGSVGElement): [[number, number], [number, number]] {
  const rect = svg.getBoundingClientRect();
  if (!rect.width || !rect.height) return [[0, 0], [WIDTH, FOOT]];
  const cropped = svg.getAttribute('preserveAspectRatio')?.endsWith('slice') ?? false;
  const { s, offX, offY } = viewBoxFit(rect, cropped);
  const x0 = Math.max(0, -offX / s);
  const y0 = Math.max(0, -offY / s);
  return [[x0, y0], [WIDTH - x0, FOOT - y0]];
}

/** Closest zoom: deep enough that Monaco, the smallest nation drawn, fills a good part of the screen. */
const MAX_ZOOM = 512;
/** Firefox, or another browser built on its engine */
const GECKO = typeof CSS !== 'undefined' && CSS.supports('-moz-appearance', 'none');
/** Height of the phone's layer menu, in screen pixels */
const PHONE_MENU = 210;
/** Clear sea left between the phone's legend box and the north edge of the world, in screen pixels */
const LEGEND_GAP = 8;

/**
 * How far a drag may go. On a phone the legend box and the dock lie over the bottom of the map, so the
 * world's edge can be pulled clear of both. The box is measured each time: its height changes with the layer.
 */
function panExtent(svg: SVGSVGElement, god: boolean): [[number, number], [number, number]] {
  const rect = svg.getBoundingClientRect();
  if (window.innerWidth >= 700 || !god || !rect.width || !rect.height) return [[0, 0], [WIDTH, FOOT]];
  const { s } = viewBoxFit(rect, true);
  const key = svg.closest('.stage')?.querySelector('.mode-key')?.getBoundingClientRect();
  const bottom = key?.height ? rect.bottom - key.top + LEGEND_GAP : PHONE_MENU;
  return [[0, 0], [WIDTH, FOOT + bottom / s]];
}

/**
 * Farthest zoom: 1 where the whole world already fits (wide screens), lower on a cropped phone view so
 * one can pull back until the whole world is on screen.
 */
function minZoomFor(svg: SVGSVGElement) {
  const [[x0, y0], [x1, y1]] = visibleExtent(svg);
  return Math.min(1, (x1 - x0) / WIDTH, (y1 - y0) / FOOT);
}

/**
 * Picture tiles needed for what is on screen, as file names ("t3-1"; "f12-5" for the terrain's close-up
 * ones). None while the base picture is already sharp enough for the screen, so the world view decodes
 * one small picture only.
 */
function tilesInView(t: { x: number; y: number; k: number }, rect: { width: number; height: number }, narrow: boolean, closeUp: boolean) {
  const { s, offX, offY } = viewBoxFit(rect, narrow);
  const sharpness = s * t.k * (window.devicePixelRatio || 1);
  if (sharpness <= BASE_PX_PER_UNIT * 1.1) return '';
  const [prefix, cols, rows] = closeUp && sharpness > FINE_FROM ? ['f', FINE_COLS, FINE_ROWS] : ['t', TILE_COLS, TILE_ROWS];
  const toMap = (px: number, py: number) => [((px - offX) / s - t.x) / t.k, ((py - offY) / s - t.y) / t.k];
  const [x0, y0] = toMap(0, 0);
  const [x1, y1] = toMap(rect.width, rect.height);
  const tw = WIDTH / cols;
  const th = HEIGHT / rows;
  const keys: string[] = [];
  for (let r = Math.max(0, Math.floor(y0 / th)); r <= Math.min(rows - 1, Math.floor(y1 / th)); r++) {
    for (let c = Math.max(0, Math.floor(x0 / tw)); c <= Math.min(cols - 1, Math.floor(x1 / tw)); c++) keys.push(`${prefix}${c}-${r}`);
  }
  return keys.join(',');
}

type CountryFeature = Feature<Geometry, { name: string }>;

/** The year of NASA's night picture (scripts/fetch-night.mjs) */
const NIGHT_YEAR = 2016;
/** The world with the sun down, under the night lights picture */
const NIGHT_SEA = '#070b16';
const NIGHT_LAND = '#151e31';
/** A country that only shows its border (and a wash on hover) over a picture layer */
const SEE_THROUGH = 'transparent';
/** Antarctica is solid to the foot of the view and fades only below it, seen when one pulls back or drags past
 *  (scripts/draw-shadow.mjs ends its shadow there) */
const ICE_FADE = [FOOT, 512];
/** The land's shadow is drawn for the whole map: closer in than this it would only be a blur, so it fades away */
const SHADOW_FADE = [6, 14];

interface Props {
  selectedId: string | null;
  /** `spot` is where the ledger has what the map is showing */
  onSelect: (id: string, name: string, spot?: LedgerSpot) => void;
  /** Closes the ledger */
  onClose: () => void;
  /** A country asked for by name: the camera goes there, then it is treated as if pressed */
  find: { id: string; name: string } | null;
  /** God mode: map modes and fuller glance cards */
  god: boolean;
  /** Out past the map, in space (src/space) */
  inSpace: boolean;
  onSpace: (inSpace: boolean) => void;
}

type Hover = { id: string; name: string; x: number; y: number };

/** The "glance" layer: a small card on hover with the essentials, and the current map mode's value in God mode. */
function GlanceCard({ hover, mode, layer, second, says, faith, onClose }: { onClose?: () => void; hover: Hover; mode: MapMode['id']; layer: string; second?: { mode: MapMode['id']; layer: string }; says?: PairPoint; faith?: Record<Faith, number> }) {
  const data = useIndicators();
  const money = useMoney();
  const profile = countries[hover.id];
  const iso3 = NUMERIC_TO_ISO3[hover.id];
  // Who the land is (flag, name, capital, people), plus one line for the map on show:
  // GDP per capita on the plain map, the layer's own value in God mode
  const uncounted = useUncounted();
  const pop = data && iso3 && mode !== 'population' ? glance(data, 'population', iso3, uncounted) : null;
  const gdp = data && iso3 && mode === 'political' ? glance(data, 'gdpPerCapita', iso3, uncounted) : null;
  const energy = useEnergy();
  const m = data && iso3 && (!CUSTOM_MODES.has(mode) || mode === 'zones') ? glance(data, mode === 'zones' ? 'timezones' : layer, iso3, uncounted) : null;
  const m2 = data && iso3 && second ? glance(data, second.layer, iso3, uncounted) : null;
  const area = data && iso3 && mode === 'density' ? glance(data, 'area', iso3, uncounted) : null;
  const mix = iso3 && mode === 'powerMix' ? energy?.mix.countries[iso3] : undefined;
  const nuclear = iso3 && mode === 'reactors' && energy ? nuclearCount(energy, iso3) : null;
  // Charted lands: show the ledger's own figures, so the card always matches the panel
  const [ledger, setLedger] = useState<{ id: string; c: CountryProfile | null } | null>(null);
  useEffect(() => {
    if (!profile) return;
    let live = true;
    loadCountry(hover.id).then((c) => live && setLedger({ id: hover.id, c }));
    return () => { live = false; };
  }, [hover.id, profile]);
  const book = profile && ledger?.id === hover.id ? ledger.c : null;
  const ready = !profile || ledger?.id === hover.id;
  const text = (key: string, value: number, unit: Parameters<typeof formatValue>[1]) => {
    const s = book && ledgerStat(book, key);
    // People and wealth are rounded as on the ledger's overview cards
    return roundFigure(key, s ? convertText(s.value, money) : formatValue(value, unit, false, money));
  };
  const creed = book?.population.flatMap((x) => x.bars ?? []).find((x) => x.title === 'Religion' && x.segments.length);
  const names = iso3 ? triviaNames(mode, iso3) : undefined;
  // Keep the card on screen near the right and bottom edges
  const left = Math.max(8, Math.min(hover.x + 14, window.innerWidth - 270));
  const top = hover.y > window.innerHeight / 2 ? hover.y - 14 : hover.y + 14;
  return (
    <div className={`map-tooltip glance${top < hover.y ? ' above' : ''}${onClose ? ' pinned' : ''}`} style={{ left, top }}>
      {onClose && <button className="glance-close" onClick={onClose} aria-label="Close">×</button>}
      <div className="glance-head">
        {(profile || hover.id === ANTARCTICA_ID) && <img className="glance-flag" src={profile?.flag ?? ANTARCTICA_FLAG} alt="" />}
        <div>
          <strong>{hover.name}</strong>
          <span>{profile ? `Capital: ${profile.capital}` : hover.id === ANTARCTICA_ID ? 'No nation · set aside for science' : hover.id === VATICAN_ID ? 'The Pope’s own state' : 'Uncharted · no ledger yet'}</span>
        </div>
      </div>
      {says && <b className="glance-says"><i style={{ background: says.colour }} />{says.says}</b>}
      {second && data && !m && (
        <div className="glance-mode">
          <span>{layerIndicator(data, layer)?.label}</span>
          <b>No data</b>
        </div>
      )}
      {m && (
        <div className="glance-mode">
          <span>{m.label}</span>
          <b>{m.value === 0 && isTrivia(mode) ? 'None' : text(layer, m.value, m.unit)}</b>
          {m.rank && <small>{ordinal(m.rank.rank)} of {m.rank.of} · {m.year}</small>}
          {names && <i className="glance-names">{listNames(names)}</i>}
        </div>
      )}
      {second && data && (
        <div className="glance-mode">
          <span>{layerIndicator(data, second.layer)?.label}</span>
          <b>{!m2 ? 'No data' : m2.value === 0 && isTrivia(second.mode) ? 'None' : text(second.layer, m2.value, m2.unit)}</b>
          {m2?.rank && <small>{ordinal(m2.rank.rank)} of {m2.rank.of} · {m2.year}</small>}
        </div>
      )}
      {isSociety(mode) && <SocietyGlance k={mode} iso3={iso3} />}
      {mix && <MixGlance mix={mix} />}
      {nuclear && ready && <NuclearGlance {...nuclear} says={book ? ledgerStats(book).find((x) => x.label === 'Nuclear reactors')?.value : undefined} />}
      {mode === 'religion' && faith && ready && (
        <div className="glance-mode glance-faith">
          {/* A charted land shows its ledger's own shares, by their own names */}
          <span>{creed ? 'Faith' : 'Faith, 2020'}</span>
          {creed
            ? [...creed.segments].sort((x, y) => y.value - x.value).filter((f) => f.value >= 1).slice(0, 3).map((f) => (
                <b key={f.label}>{f.icon && <ReligionToken icon={f.icon} color={f.color} />}{f.label} {Math.round(f.value)}%</b>
              ))
            : faithsOf(faith).filter((f) => f.share >= 1).slice(0, 3).map((f) => (
                <b key={f.id}><ReligionToken icon={f.icon} color={f.shades[1]} />{f.label} {Math.round(f.share)}%</b>
              ))}
        </div>
      )}
      {area && area.value > 0 && pop && (
        <div className="glance-mode">
          <span>People per km², country average</span>
          <b>{Math.round(pop.value / area.value).toLocaleString('en-GB')}</b>
        </div>
      )}
      {ready && (pop || gdp) && (
        <dl className="glance-stats">
          {pop && <><dt>People</dt><dd>{text('population', pop.value, 'count')}</dd></>}
          {gdp && <><dt>GDP per capita</dt><dd>{text('gdpPerCapita', gdp.value, 'eur')}</dd></>}
        </dl>
      )}
      {profile && !onClose && <em className="glance-cta">Click to open the ledger</em>}
    </div>
  );
}

/** A few names for the hover card, the rest counted: "Patrick, Columba and Brigid of Kildare". */
function listNames(names: string[], most = 4) {
  if (names.length <= most) return names.length === 1 ? names[0] : `${names.slice(0, -1).join(', ')} and ${names.at(-1)}`;
  return `${names.slice(0, most - 1).join(', ')} and ${names.length - most + 1} more`;
}

interface BeltPick { region: Megaregion | null; belts: BeltLabel[]; onPick: (r: Megaregion | null) => void }

/** The switch under an amount layer's legend, in this order; what a layer can't show is darkened. */
const VIEWS: [View, string][] = [['total', 'Total'], ['perCapita', 'Per capita'], ['share', '% of GDP']];
/** The Wars layer's own switch, in the same place */
const WAR_SWITCH: [View, string][] = [['fought', 'Fought'], ['started', 'Started'], ['won', 'Won'], ['lost', 'Lost']];

/** A switch under a category's Pins tab: a kind of pin, or lines or an area drawn over any map mode. */
interface PinSwitch {
  category: LayerCategoryId;
  label: string;
  badge: ReactNode;
  on: boolean;
  toggle: () => void;
}

type TabInfo = (typeof LAYER_CATEGORIES)[number];

interface Comparing {
  on: boolean;
  second: MapMode['id'] | null;
  slot: 0 | 1;
  pair: Pair | null;
  graph: boolean;
  start: () => void;
  stop: () => void;
  setSlot: (s: 0 | 1) => void;
  showGraph: (on: boolean) => void;
}

/** A layer's name in the compare chips. */
const layerName = (id: MapMode['id'], view: View) =>
  id === 'wars' ? TRIVIA[layerKey(id, view) as TriviaKey].label : `${MAP_MODES.find((m) => m.id === id)!.label}${view === 'perCapita' ? (id === 'wine' || id === 'spirits' ? ' per adult' : ' per capita') : ''}`;

function MapModes({ mode, onMode, pick, view, pins, compare }: {
  mode: MapMode['id'];
  onMode: (m: MapMode['id']) => void;
  pick: BeltPick;
  /** The view each layer is on (the second only while comparing), and a switch for either */
  view: { shown: [View, View | null]; set: (slot: 0 | 1, v: View) => void };
  pins: PinSwitch[];
  compare: Comparing;
}) {
  const data = useIndicators();
  const money = useMoney();
  const energy = useEnergy();
  const [shown, secondShown] = view.shown;
  const layer = layerKey(mode, shown);
  const views = viewsOf(mode);
  const scale = data && !CUSTOM_MODES.has(mode) && !compare.pair ? choropleth(data, layer) : null;
  const unit = scale && data ? layerIndicator(data, layer)?.unit : undefined;
  /** The year of a layer that is a snapshot of one */
  const year = mode === 'night' ? NIGHT_YEAR : isTrivia(mode) && mode !== 'wars' ? triviaSnapshot(mode).year : undefined;
  const current = MAP_MODES.find((m) => m.id === mode) ?? MAP_MODES[0];
  // The category whose list is up, if any: a picked layer or a press anywhere else puts it away
  const [open, setOpen] = useState<LayerCategoryId | null>(null);
  const float = useFloating();
  const dock = useRef<HTMLDivElement>(null);
  // The group of layers last opened or shut by a press, and in which category
  const [fold, setFold] = useState<{ cat: LayerCategoryId; group: LayerGroupId | null } | null>(null);
  const cats = LAYER_CATEGORIES.filter((c) => MAP_MODES.some((m) => m.category === c.id));
  const layers = MAP_MODES.filter((m) => m.category === open);
  const openCat = cats.find((c) => c.id === open);
  // The legend box names what the map shows; the plain political map with nothing to compare needs none
  const boxed = mode !== 'political' || compare.on;
  // A rise means nothing without the year it is counted from (the hover card's figure says it itself)
  const title = `${layerName(mode, shown)}${shown === 'share' ? ', % of GDP' : unit === 'rise' ? ' since 2015' : ''}`;
  useEffect(() => {
    if (!open) return;
    // Captured, as the map's zoom behaviour swallows the events that follow
    const press = (e: PointerEvent) => {
      if (!dock.current?.contains(e.target as Node)) setOpen(null);
    };
    // Escape closes the list first, and only the list
    const key = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      e.stopPropagation();
      setOpen(null);
    };
    window.addEventListener('pointerdown', press, true);
    window.addEventListener('keydown', key, true);
    return () => {
      window.removeEventListener('pointerdown', press, true);
      window.removeEventListener('keydown', key, true);
    };
  }, [open]);
  /** One layer's Total / Per capita / % of GDP switch. All three always, so two of them line up when comparing */
  const amounts = (slot: 0 | 1, id: MapMode['id'], on: View) => (
    <div className="amount-switch" role="radiogroup" aria-label={`${MAP_MODES.find((m) => m.id === id)!.label} shown as`}>
      {(id === 'wars' ? WAR_SWITCH : VIEWS).map(([v, label]) => (
        <button key={v} role="radio" aria-checked={on === v} disabled={!viewsOf(id).includes(v)} onClick={() => view.set(slot, v)}>{label}</button>
      ))}
    </div>
  );
  const chipName = (id: MapMode['id'], on: View) => (viewsOf(id).length > 1 ? MAP_MODES.find((m) => m.id === id)!.label : layerName(id, on));
  const compareBar = compare.on && (
    <CompareBar
      // A layer with a switch beside it needn't say the view in its name too
      names={[chipName(mode, shown), compare.second && chipName(compare.second, secondShown!)]}
      switches={[viewsOf(mode).length > 1 && amounts(0, mode, shown), compare.second && viewsOf(compare.second).length > 1 && amounts(1, compare.second, secondShown!)]}
      slot={compare.slot}
      // A chip asks which layer to change, so its list comes up with it
      onSlot={(slot) => {
        compare.setSlot(slot);
        const id = slot === 0 ? mode : compare.second;
        setOpen(MAP_MODES.find((m) => m.id === id)?.category ?? current.category);
      }}
      onStop={compare.stop}
    />
  );
  const compareStart = (label: string) => !compare.on && canCompare(mode) && (
    <button
      className="compare-start"
      aria-label="Compare with a second layer"
      title="Compare with a second layer"
      onClick={() => {
        compare.start();
        setOpen(current.category);
      }}
    >
      {label}
    </button>
  );
  const compareKey = compare.pair && <CompareKey pair={compare.pair} graph={compare.graph} onGraph={compare.showGraph} />;
  const scaleLegend = (titled: boolean) => scale && unit && (
    <div className="mode-legend">
      {scale.min === scale.max ? (
        <span className="no-data"><i style={{ background: rampOf(layer).at(-1) }} /> {formatValue(scale.max, unit, true, money)}</span>
      ) : (
        <>
          <span>{current.ends?.[0] ?? formatValue(scale.min, unit, true, money)}</span>
          <div className="ramp smooth" style={{ background: `linear-gradient(90deg, ${rampOf(layer).join(', ')})` }} />
          <span>{current.ends?.[1] ?? formatValue(scale.max, unit, true, money)}</span>
        </>
      )}
      {unit === 'perMillion' && <span className="legend-unit">per million people</span>}
      {/* A box titled with the view has said it already */}
      {unit === 'perPerson' && !(titled && shown === 'perCapita') && <span className="legend-unit">per capita</span>}
      {/* The two keys wrap together, so neither is left alone on a line */}
      <span className="legend-keys">
        {scale.none && <span className="no-data"><i style={{ background: NONE }} /> none</span>}
        <span className="no-data"><i style={{ background: NO_DATA }} /> no data</span>
      </span>
    </div>
  );
  const special = (
    <>
      {mode === 'density' && <DensityLegend {...pick} />}
      {mode === 'powerMix' && energy && <MixLegend energy={energy} />}
      {mode === 'reactors' && energy && <ReactorLegend energy={energy} />}
      {mode === 'religion' && <FaithLegend />}
      {mode === 'zones' && <ZonesLegend />}
      {mode === 'stars' && <StarsLegend />}
      {mode === 'wars' && <p className="legend-note">Wars between states since 1816 with about 1,000 or more killed in battle. Civil and colonial wars are not counted.</p>}
      {mode === 'climate' && <ClimateLegend />}
      {isSociety(mode) && <SocietyLegend k={mode} />}
    </>
  );
  // Comparing, the switches sit with their layers' names instead
  const amountSwitch = !compare.on && views.length > 0 && amounts(0, mode, shown);
  const layerButton = (m: MapMode) => (
    <button
      key={m.id}
      role="radio"
      aria-checked={mode === m.id || compare.second === m.id}
      className={mode === m.id ? (compare.on ? 'side0' : 'active') : compare.second === m.id ? 'side1' : ''}
      // Comparing needs a number per country, and two different layers
      disabled={compare.on && (!canCompare(m.id) || m.id === (compare.slot === 0 ? compare.second : mode))}
      onClick={() => {
        onMode(m.id);
        setOpen(null);
        setFold(null);
      }}
      title={compare.on && !canCompare(m.id) ? `${m.label}: no number to compare` : m.label}
    >
      <LayerIcon id={modeIcon(m)} /><span>{m.label}</span>
    </button>
  );
  // A group stands where its first layer would. Until one is pressed, the group holding the layer on
  // the map (or the one being picked to compare) is the open one.
  const onMap = MAP_MODES.find((m) => m.id === (compare.on && compare.slot === 1 ? compare.second : mode));
  const unfolded = fold && fold.cat === open ? fold.group : (onMap?.category === open ? onMap?.group : null);
  const layerRows = layers.map((m) => {
    if (!m.group) return layerButton(m);
    const members = layers.filter((l) => l.group === m.group);
    if (members[0] !== m) return null;
    const { label, icon } = LAYER_GROUPS[m.group];
    const isOpen = unfolded === m.group;
    const holds = members.some((l) => l.id === mode || l.id === compare.second);
    return (
      <div key={m.group} className={`layer-group${isOpen ? ' open' : ''}`} role="presentation">
        <button
          className={`group-row${holds ? ' holds' : ''}`}
          aria-expanded={isOpen}
          onClick={(e) => {
            setFold({ cat: open!, group: isOpen ? null : m.group! });
            // Its layers come into sight as it opens
            const row = e.currentTarget.parentElement!;
            if (!isOpen) requestAnimationFrame(() => row.scrollIntoView({ block: 'nearest' }));
          }}
        >
          <LayerIcon id={icon} /><span>{label}</span>
        </button>
        {isOpen && members.map(layerButton)}
      </div>
    );
  });
  // A category with pins has them behind a second tab. It opens on its layers, unless all it has on the
  // map is pins.
  const [tabbed, setTabbed] = useState<{ cat: LayerCategoryId; pins: boolean } | null>(null);
  const pinsOf = (id?: LayerCategoryId) => pins.filter((p) => p.category === id);
  const own = pinsOf(open ?? undefined);
  const ownOn = own.filter((p) => p.on).length;
  const showPins = own.length > 0 && (tabbed && tabbed.cat === open ? tabbed.pins : ownOn > 0 && current.category !== open);
  const list = layers.length > 0 && (
    <>
      {own.length > 0 && (
        <div className="list-tabs" role="tablist" aria-label={`${openCat?.label}: layers or pins`}>
          {([false, true] as const).map((p) => (
            <button key={String(p)} role="tab" aria-selected={showPins === p} onClick={() => setTabbed({ cat: open!, pins: p })}>
              {p ? 'Pins' : 'Layers'}
              {p && ownOn > 0 && <b>{ownOn}</b>}
            </button>
          ))}
        </div>
      )}
      {showPins ? (
        // Several pins can be on at once, so the list stays up while they are switched
        <LayerList key={`pins-${open}`} label={`${openCat?.label} pins`} role="group">
          {own.map((p) => (
            <button key={p.label} role="switch" aria-checked={p.on} className={`pin-row${p.on ? ' active' : ''}`} onClick={p.toggle}>
              {p.badge}<span>{p.label}</span>
            </button>
          ))}
        </LayerList>
      ) : (
        <LayerList key={`list-${open}`} label={`${openCat?.label} layers`}>{layerRows}</LayerList>
      )}
    </>
  );
  /** A seal's or tab's state in the dock: the one on show, or the one holding the layer on the map */
  const catState = (id: LayerCategoryId, on: LayerCategoryId) => (id === on ? 'open' : current.category === id ? 'holds' : '');
  const count = (id: LayerCategoryId) => {
    const n = pinsOf(id).filter((p) => p.on).length;
    return n > 0 && <b className="pin-count">{n}</b>;
  };
  return (
    <div className="map-modes menu-dock">
      {boxed && (
        // The press that works a control in the box must not be read as a press on the map
        <div className="mode-key" {...float.box}>
          {float.grip}
          {float.toggle}
          {compare.on && !float.min ? compareBar : <h5>{compare.on ? 'Comparing two layers' : title}{year && !compare.on && <small>{year}</small>}</h5>}
          {!float.min && <>
          {compareKey}
          {scaleLegend(true)}
          {special}
          {!compare.on && (views.length > 0 || canCompare(mode)) && (
            <div className="key-actions">
              {amountSwitch}
              {compareStart('+ Compare')}
            </div>
          )}
          </>}
        </div>
      )}
      <LayerDock ref={dock} cats={cats} open={openCat} onOpen={setOpen} current={current} catState={catState} count={count}>
        {list}
      </LayerDock>
    </div>
  );
}

/** Height of one row of the layer list, and how many show before it scrolls: the half row says there is more. */
const ROW = 36;
const ROWS = 5.5;

/** One category's layers, scrolling and fading where there is more. */
function LayerList({ label, role = 'radiogroup', children }: { label: string; role?: 'radiogroup' | 'group'; children: ReactNode }) {
  const list = useRef<HTMLDivElement>(null);
  const [more, setMore] = useState(false);
  const checkMore = useCallback(() => {
    const l = list.current;
    setMore(!!l && (l.scrollTop + l.clientHeight < l.scrollHeight - 2));
  }, []);
  useLayoutEffect(() => {
    const l = list.current;
    if (!l) return;
    // The picked layer is in sight as the list appears
    const on = l.querySelector<HTMLElement>('[role="radio"][aria-checked="true"]:not(:disabled)');
    if (on) {
      l.scrollTop = Math.max(0, on.offsetTop + on.offsetHeight + ROW / 2 - l.clientHeight);
    }
    checkMore();
    const watch = new ResizeObserver(checkMore);
    watch.observe(l);
    return () => watch.disconnect();
  }, [checkMore]);
  // A group opening or shutting changes what is left below, not always the list's height
  useLayoutEffect(checkMore);
  return (
    <div
      ref={list}
      className={`mode-buttons${more ? ' more' : ''}`}
      style={{ '--rows': `${ROW * ROWS}px`, '--row': `${ROW}px` } as CSSProperties}
      role={role}
      aria-label={label}
      onScroll={checkMore}
    >
      {children}
    </div>
  );
}

/** Each category's engraved seal, resting and open (red), by the category's icon name */
const SEAL_ART = import.meta.glob<string>('../assets/layers/*.webp', { eager: true, import: 'default' });

/** The seals along the foot of the map, one per category, and the list that rises from the open one. */
function LayerDock({ ref, cats, open, onOpen, current, catState, count, children }: {
  ref: RefObject<HTMLDivElement | null>;
  cats: TabInfo[];
  open?: TabInfo;
  onOpen: (c: LayerCategoryId | null) => void;
  current: (typeof MAP_MODES)[number];
  catState: (id: LayerCategoryId, on: LayerCategoryId) => string;
  count: (id: LayerCategoryId) => ReactNode;
  children: ReactNode;
}) {
  const hover = useHoverOpen<LayerCategoryId>(open?.id ?? null, onOpen);
  const pop = useRef<HTMLDivElement>(null);
  // The list stands over its seal, as near as the edges of the map allow; its tail points at the seal
  useLayoutEffect(() => {
    const area = ref.current;
    if (!open || !area) return;
    const place = () => {
      const p = pop.current;
      const seal = area.querySelector<HTMLElement>(`[data-cat="${open.id}"]`);
      if (!p || !seal) return;
      const a = area.getBoundingClientRect();
      const s = seal.getBoundingClientRect();
      const centre = s.left + s.width / 2 - a.left;
      const left = Math.max(0, Math.min(a.width - p.offsetWidth, centre - p.offsetWidth / 2));
      p.style.left = `${left}px`;
      p.style.setProperty('--tip', `${centre - left}px`);
    };
    place();
    const watch = new ResizeObserver(place);
    watch.observe(area);
    return () => watch.disconnect();
  }, [open, ref]);
  return (
    <div className="layer-dock-area" ref={ref} {...hover.area}>
      {open && (
        <div className="layer-pop" ref={pop} {...hover.list}>
          {children}
        </div>
      )}
      <div className="layer-dock" role="toolbar" aria-label="Map layer categories">
        {cats.map((c) => (
          <button
            key={c.id}
            data-cat={c.id}
            aria-expanded={open?.id === c.id}
            className={catState(c.id, open?.id ?? current.category)}
            {...hover.seal(c.id)}
          >
            <span className="dock-seal">
              <img src={SEAL_ART[`../assets/layers/${c.icon}.webp`]} alt="" draggable={false} />
              <img className="lit" src={SEAL_ART[`../assets/layers/${c.icon}-open.webp`]} alt="" draggable={false} />
              {count(c.id)}
            </span>
            <span className="cat-label">{c.short ?? c.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
}

/** Legend for the faith mode: one token per faith, then what the shades mean. */
function FaithLegend() {
  return (
    <div className="density-legend">
      <div className="faith-legend">
        {FAITHS.map((f) => (
          <span key={f.id}><ReligionToken icon={f.icon} color={f.shades[1]} />{f.label}</span>
        ))}
      </div>
      <div className="mode-legend">
        <span>Largest faith holds</span>
        <div className="ramp labelled">
          {SHADE_STEPS.map((label, i) => (
            <span key={label}><i style={{ background: FAITHS[0].shades[i] }} /><small>{label}</small></span>
          ))}
        </div>
        <span className="no-data"><i style={{ background: NO_DATA }} /> no data</span>
      </div>
    </div>
  );
}

/** Hover card line for a society map: the country's group, and its caveat if it has one. */
function SocietyGlance({ k, iso3 }: { k: SocietyKey; iso3?: string }) {
  const c = societyOf(k, iso3);
  return (
    <div className="glance-mode">
      <span>{SOCIETY[k].label}</span>
      <b className="society-value">{c ? <><i style={{ background: c.colour }} />{c.label}</> : 'No data'}</b>
      {c?.note && <small>{c.note}</small>}
    </div>
  );
}

/** Legend for a society map: one swatch per group, kindest first. */
function SocietyLegend({ k }: { k: SocietyKey }) {
  const snap = societySnapshot(k);
  return (
    <div className={`mode-legend society-legend legend-grid${SOCIETY[k].classes.length > 8 ? ' three' : ''}`}>
      {SOCIETY[k].classes.map((c) => <span key={c.id} className="no-data"><i style={{ background: c.colour }} /> {c.label}</span>)}
      <span className="no-data"><i style={{ background: NO_DATA }} /> no data</span>
      <span className="layer-source inline">{snap.asOf.slice(0, 4)}</span>
    </div>
  );
}

function ZonesLegend() {
  return (
    <div className="mode-legend">
      <span className="zone-key"><i style={{ background: 'var(--zone-even)' }} /><i style={{ background: 'var(--zone-odd)' }} /> one band per hour</span>
      <span className="zone-key"><i style={{ background: 'var(--zone-odd-hour)' }} /> off the hour</span>
      <span className="legend-unit">top: hours from UTC</span>
    </div>
  );
}

function ClimateLegend() {
  return (
    // Read down the columns: hottest first, coldest last
    <div className="mode-legend legend-grid by-column">
      {CLIMATE_ZONES.map(([label, colour]) => <span key={label} className="no-data"><i style={{ background: colour }} /> {label}</span>)}
    </div>
  );
}

function StarsLegend() {
  return (
    <div className="mode-legend">
      <span>Poor</span>
      <div className="ramp">{STARS_RAMP.map((c) => <i key={c} style={{ background: c }} />)}</div>
      <span>Great</span>
      <span className="legend-unit">dark skies, clear nights</span>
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
    </div>
  );
}

export function WorldMap({ selectedId, onSelect, onClose, god, find, inSpace, onSpace }: Props) {
  const svgRef = useRef<SVGSVGElement>(null);
  const viewRef = useRef<SVGGElement>(null);
  const zoomRef = useRef<ZoomBehavior<SVGSVGElement, unknown> | null>(null);
  // Zoom level snapped to steps; the live transform is written straight to the DOM, not to React state
  const [kStep, setKStep] = useState(1);
  /** A newcomer's one hint that the map can be left behind */
  const [keepGoing, setKeepGoing] = useState(false);
  const [narrow, setNarrow] = useState(() => window.innerWidth < 700);
  const [hover, setHover] = useState<Hover | null>(null);
  /** The belt whose story card is open, and where on screen to show it */
  const [beltCard, setBeltCard] = useState<BeltCardAt | null>(null);
  const [modeChoice, setMode] = useState<MapMode['id']>('political');
  const mode = god ? modeChoice : 'political';
  /** Amount layers: the view picked on the switch, if any */
  const [pickedView, setPickedView] = useState<View | null>(null);
  const data = useIndicators();
  /** Two layers at once (God mode): the second layer, and which of the two the next pick changes */
  const [comparing, setComparing] = useState<{ second: MapMode['id'] | null; slot: 0 | 1; views: [View | null, View | null] } | null>(null);
  const compareOn = god && comparing !== null;
  // Comparing, each layer keeps its own view; one layer alone keeps the switch's
  const firstView = viewFor(mode, compareOn ? comparing.views[0] : pickedView, compareOn);
  const layer = layerKey(mode, firstView);
  const second = compareOn ? comparing.second : null;
  const secondView = second ? viewFor(second, comparing!.views[1], true) : null;
  const secondLayer = second ? layerKey(second, secondView!) : null;
  const pair = useMemo(() => (data && secondLayer ? buildPair(data, layer, secondLayer) : null), [data, layer, secondLayer]);
  // The graph starts open beside the map; on a phone it would cover it, so there it waits for a tap
  const [graph, setGraph] = useState(() => window.innerWidth >= 700);
  /** A country picked from the comparison graph, outlined on the map and lit on the graph; `card` while its card is up */
  const [picked, setPicked] = useState<(Hover & { card: boolean }) | null>(null);
  const scale = useMemo(() => (data && !CUSTOM_MODES.has(mode) ? choropleth(data, layer) : null), [data, mode, layer]);
  const density = mode === 'density';
  /** The night lights picture: a dark world with the lamps on it */
  const night = mode === 'night';
  /** The climate and terrain pictures, which fill the land like the density one */
  const landPicture = mode === 'climate' || mode === 'relief' ? mode : null;
  /** Back from space the map is always the political one, under a sheet of night lights: up while we are away, then
   * lifting off once we are home, later if we fell out of the black hole */
  const [nightSheet, setNightSheet] = useState<'up' | 'lifting' | 'lifting late' | null>(null);
  const energy = useEnergy();
  const energyFill = mode === 'powerMix' || mode === 'reactors';
  const [site, setSite] = useState<{ s: NuclearSite; x: number; y: number; pressed: boolean } | null>(null);
  const [region, setRegion] = useState<Megaregion | null>(null);
  /** Full-size density tiles on screen ("col-row" keys), kept up to date while the density layer is on */
  const [tiles, setTiles] = useState('');
  const pictureRef = useRef(density || night || landPicture !== null || nightSheet !== null);
  const narrowRef = useRef(narrow);
  const reliefRef = useRef(mode === 'relief');
  const godRef = useRef(god);
  useEffect(() => {
    godRef.current = god;
  }, [god]);
  const transformRef = useRef(zoomIdentity);
  const refreshTiles = useCallback(() => {
    const svg = svgRef.current;
    if (!svg || !pictureRef.current) return;
    setTiles(tilesInView(transformRef.current, svg.getBoundingClientRect(), narrowRef.current, reliefRef.current));
  }, []);
  useEffect(() => {
    pictureRef.current = density || night || landPicture !== null || nightSheet !== null;
    narrowRef.current = narrow;
    reliefRef.current = landPicture === 'relief';
    refreshTiles();
  }, [density, night, landPicture, nightSheet, narrow, refreshTiles]);
  const faithsMode = mode === 'religion';
  const [religion, setReligion] = useState<ReligionData | null>(null);
  useEffect(() => {
    if (faithsMode && !religion) loadReligion().then(setReligion);
  }, [faithsMode, religion]);
  const faithFill = useMemo(() => (religion ? faithColours(religion) : null), [religion]);
  const zonesMode = mode === 'zones';
  const starsMode = mode === 'stars';
  const societyMode = isSociety(mode);
  const [zones, setZones] = useState<TimeZone[] | null>(null);
  useEffect(() => {
    if (zonesMode && !zones) loadZones().then(setZones);
  }, [zonesMode, zones]);

  // Landmark layers switched on (they sit over any map mode), remembered between visits
  const [layersOn, setLayersOn] = useState<Set<LandmarkKind>>(() => {
    try {
      return new Set(JSON.parse(localStorage.getItem('mundoparvo.landmarks.v1') ?? '[]') as LandmarkKind[]);
    } catch {
      return new Set();
    }
  });
  const toggleLayer = useCallback((k: LandmarkKind) => {
    setLayersOn((prev) => {
      const next = new Set(prev);
      if (next.has(k)) next.delete(k);
      else next.add(k);
      localStorage.setItem('mundoparvo.landmarks.v1', JSON.stringify([...next]));
      return next;
    });
  }, []);
  // Pilgrim roads (Faith): lines over any map mode, remembered between visits
  const [roadsOn, setRoadsOn] = useState(() => localStorage.getItem('mundoparvo.roads.v1') === '1');
  const toggleRoads = useCallback(() => {
    setRoadsOn((on) => {
      localStorage.setItem('mundoparvo.roads.v1', on ? '0' : '1');
      return !on;
    });
  }, []);
  // Wars of today (Military): hatched areas over any map mode, remembered between visits
  const [warsOn, setWarsOn] = useState(() => localStorage.getItem('mundoparvo.wars.v1') === '1');
  const toggleWars = useCallback(() => {
    setWarsOn((on) => {
      localStorage.setItem('mundoparvo.wars.v1', on ? '0' : '1');
      return !on;
    });
  }, []);
  // The world's economic centre through time (Economy), remembered between visits
  const [centreOn, setCentreOn] = useState(() => localStorage.getItem('mundoparvo.centre.v1') === '1');
  const toggleCentre = useCallback(() => {
    setCentreOn((on) => {
      localStorage.setItem('mundoparvo.centre.v1', on ? '0' : '1');
      return !on;
    });
  }, []);
  /** The date whose card is showing: on hover (desktop) or pinned by a click or tap */
  const [centre, setCentre] = useState<(CentreSpot & { pinned: boolean }) | null>(null);
  // Trying a layer or a set of pins counts towards the explorer's rank
  useEffect(() => {
    if (!god) return;
    if (mode !== 'political') explorer.recordLayer(mode);
    if (second) explorer.recordLayer(second);
    for (const k of layersOn) explorer.recordLayer(`pins:${k}`);
    if (roadsOn) explorer.recordLayer('roads');
    if (warsOn) explorer.recordLayer('wars');
    if (centreOn) explorer.recordLayer('centre');
  }, [god, mode, second, layersOn, roadsOn, warsOn, centreOn]);
  const pinSwitches: PinSwitch[] = [
    { category: 'faith', label: 'Pilgrim roads', badge: <RouteBadge />, on: roadsOn, toggle: toggleRoads },
    { category: 'economy', label: 'Economic centre', badge: <CentreBadge />, on: centreOn, toggle: toggleCentre },
    { category: 'military', label: 'Wars today', badge: <WarBadge />, on: warsOn, toggle: toggleWars },
    ...LANDMARK_LAYERS.map((l) => ({ category: l.category, label: l.label, badge: <LandmarkBadge kind={l.kind} />, on: layersOn.has(l.kind), toggle: () => toggleLayer(l.kind) })),
  ];
  /** The war whose card is showing: on hover (desktop) or pinned by a click or tap */
  const [war, setWar] = useState<{ c: Conflict; x: number; y: number; pinned: boolean } | null>(null);
  /** The pilgrim road whose card is showing: on hover (desktop) or pinned by a click or tap */
  const [road, setRoad] = useState<{ p: Pilgrimage; x: number; y: number; pinned: boolean } | null>(null);
  /** The landmark whose card is showing: on hover (desktop) or pinned by a click or tap */
  const [spot, setSpot] = useState<{ l: Landmark; x: number; y: number; pinned: boolean } | null>(null);

  const [cities, setCities] = useState<City[]>([]);
  useEffect(() => {
    import('../data/generated/cities.json').then((m) => setCities(m.default as City[])).catch(() => {});
  }, []);

  // All geometry is projected to SVG path strings once, never again on zoom, pan or hover.
  const { features, paths, antarctica, path, projection, seas, outline } = useMemo(() => {
    const topo = world;
    const fc = feature(topo, topo.objects.countries) as FeatureCollection<Geometry, { name: string }>;
    // Centred on 11°E, so the map's two edges meet in the Bering Strait and Russia is not cut in two.
    // The layers drawn ahead of time (scripts/fetch-{density,eez,timezones}.mjs) use the same turn.
    const projection = geoNaturalEarth1().rotate([-11, 0]).fitExtent([[8, 8], [WIDTH - 8, HEIGHT - 8]], { type: 'Sphere' });
    const p = geoPath(projection);
    const features = fc.features.filter((f) => f.properties.name !== 'Antarctica') as CountryFeature[];
    return {
      features,
      paths: features.map((f) => p(f) ?? ''),
      // Drawn as bare land: no nation, so no figure colours it. It opens its own ledger.
      antarctica: p(fc.features.find((f) => f.properties.name === 'Antarctica')!) ?? '',
      path: p,
      projection,
      seas: seaNames(projection),
      outline: p({ type: 'Sphere' }) ?? '',
    };
  }, []);

  /** Screen pixels per map unit at zoom 1 */
  const [fitScale, setFitScale] = useState(1);
  const [tall, setTall] = useState(false);
  useEffect(() => {
    const onResize = () => {
      const isNarrow = window.innerWidth < 700;
      setNarrow(isNarrow);
      const rect = svgRef.current?.getBoundingClientRect();
      if (!rect) return;
      setFitScale(viewBoxFit(rect, isNarrow).s);
      setTall(upright(rect));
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
      // Firefox takes a transform that keeps changing for an animation: it stretches an old picture of the
      // map (blurred) and redraws it only afterwards. Taking the transform off first makes each one new.
      if (GECKO) {
        g.removeAttribute('transform');
        void getComputedStyle(g).transform;
      }
      g.setAttribute('transform', latest.toString());
      g.style.setProperty('--k', String(latest.k));
      transformRef.current = latest;
      if (spaceHint.due() && svgRef.current) {
        const min = minZoomFor(svgRef.current);
        if (latest.k > min * 1.15) closer = true;
        else if (closer && latest.k <= min * 1.001) {
          spaceHint.done();
          setKeepGoing(true);
        }
      }
      const s = zoomStep(latest.k);
      if (s !== step) {
        step = s;
        setKStep(s);
        refreshTiles();
      }
    };
    /** The visitor has been closer in than the whole map */
    let closer = false;
    const behaviour = zoom<SVGSVGElement, unknown>()
      .extent(function () {
        return visibleExtent(this);
      })
      .scaleExtent([minZoomFor(svgRef.current), MAX_ZOOM])
      .translateExtent([[0, 0], [WIDTH, FOOT]])
      // The wheel has its own handler below
      .filter((e) => e.type !== 'wheel' && !e.ctrlKey && !e.button)
      .on('start', (e) => {
        if (e.sourceEvent) behaviour.translateExtent(panExtent(svgRef.current!, godRef.current));
        // A drag or wheel by the visitor (not a camera flight) puts the belt card away
        if (e.sourceEvent) {
          setBeltCard(null);
          setSpot(null);
          setWar(null);
          setCentre(null);
          // A drag puts the card away but keeps the country outlined
          if (e.sourceEvent.type !== 'mousedown') setPicked((p) => p && { ...p, card: false });
        }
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
    // The wheel is eased rather than left to d3, which jumps a whole notch at a time
    const unwheel = smoothWheel(svgRef.current, behaviour, () => {
      behaviour.translateExtent(panExtent(svgRef.current!, godRef.current));
      setBeltCard(null);
      setSpot(null);
      setWar(null);
      setCentre(null);
      setPicked((p) => p && { ...p, card: false });
    }, () => {
      // Drawn in the same frame as the eased step, not one later
      cancelAnimationFrame(frame);
      apply();
    });
    return () => {
      unwheel();
      cancelAnimationFrame(frame);
    };
  }, [refreshTiles]);

  // The farthest zoom depends on the screen's shape: refit it when the screen turns or resizes, and
  // pull the camera in if it now sits farther out than allowed.
  const wasGodRef = useRef(god);
  useEffect(() => {
    const svg = svgRef.current;
    const behaviour = zoomRef.current;
    if (!svg || !behaviour) return;
    const min = minZoomFor(svg);
    behaviour.scaleExtent([min, MAX_ZOOM]);
    behaviour.translateExtent(panExtent(svg, god));
    // Leaving God mode takes the boxes away: settle back if the map was pulled clear of them.
    // Only then, as any move here would cut short a flight under way (a country's link opening).
    if (!god && wasGodRef.current) select(svg).call(behaviour.translateBy, 0, 0);
    wasGodRef.current = god;
    if (transformRef.current.k < min) select(svg).call(behaviour.scaleTo, min);
  }, [narrow, fitScale, god]);

  const atEdge = useCallback(() => svgRef.current !== null && transformRef.current.k <= minZoomFor(svgRef.current) * 1.001, []);
  useEffect(() => {
    if (!keepGoing) return;
    const t = setTimeout(() => setKeepGoing(false), 7000);
    return () => clearTimeout(t);
  }, [keepGoing]);
  // On the way out already, there is nothing left to suggest
  const onLeaving = useCallback(() => {
    spaceHint.done();
    setKeepGoing(false);
  }, []);
  const onAway = useCallback((away: boolean) => {
    if (away) onClose();
    onSpace(away);
  }, [onClose, onSpace]);

  const onArrived = useCallback(() => {
    setMode('political');
    setComparing(null);
    setNightSheet('up');
  }, []);
  // A trip given up before the Earth was reached changes nothing
  const onBack = useCallback(() => setNightSheet((s) => s && 'lifting'), []);

  /** Flies the camera to a country and returns the point on screen where it lands */
  const flyTo = useCallback((id: string) => {
    if (!svgRef.current || !zoomRef.current) return null;
    const f = features.find((x) => String(x.id) === id);
    // Antarctica runs the whole width of the map: the camera keeps its own zoom and drops to the pole
    const south = id === ANTARCTICA_ID;
    if (!f && !south) return null;
    let [[x0, y0], [x1, y1]] = f ? path.bounds(f) : [projection([11, -78])!, projection([11, -78])!];
    // Frame the mainland when the rest is small and far off (Portugal's islands, France overseas),
    // and when the map's edge cuts the country (the USA), which would otherwise frame the whole world
    if (f && f.geometry.type === 'MultiPolygon') {
      const parts = f.geometry.coordinates.map((coordinates) => ({ type: 'Polygon' as const, coordinates }));
      const main = parts.reduce((a, b) => (path.area(b) > path.area(a) ? b : a));
      if (x1 - x0 > WIDTH / 2 || path.area(main) > 0.8 * path.area(f)) [[x0, y0], [x1, y1]] = path.bounds(main);
    }
    const size = Math.max((x1 - x0) / WIDTH, (y1 - y0) / HEIGHT);
    // The smallest nations need to come much closer to be seen at all
    const k = !f ? transformRef.current.k : size < 0.008 ? Math.min(30, 0.08 / size) : Math.min(4, 0.35 / size);
    const cx = (x0 + x1) / 2;
    const cy = (y0 + y1) / 2;
    // Where on screen the country should land: left of the ledger on desktop, above the bottom sheet on phones.
    const rect = svgRef.current.getBoundingClientRect();
    const { s, offX, offY } = viewBoxFit(rect, narrow);
    const screenX = narrow ? rect.width / 2 : (rect.width - 554) / 2;
    const zoomTo = Math.max(1.5, k);
    // Antarctica sits at the bottom edge of the world, so the map's foot goes to the screen's (above a phone's sheet)
    const screenY = narrow ? rect.height * (south ? 0.34 : 0.16) : south ? rect.height - (FOOT - cy) * zoomTo * s : rect.height * 0.5;
    const tx = (screenX - offX) / s;
    const ty = (screenY - offY) / s;
    const target = zoomIdentity.translate(tx, ty).scale(zoomTo).translate(-cx, -cy);
    select(svgRef.current).transition().duration(750).call(zoomRef.current.transform, target);
    return true;
  }, [features, path, projection, narrow]);

  /** Back from the black hole: the camera starts right on top of the place and draws back */
  const [thrownOver, setThrownOver] = useState<string | null>(null);
  const onThrown = useCallback(({ name, lon, lat }: Landing) => {
    const svg = svgRef.current;
    const behaviour = zoomRef.current;
    if (!svg || !behaviour) return;
    const [x, y] = projection([lon, lat])!;
    const over = (k: number) => zoomIdentity.translate(WIDTH / 2, HEIGHT / 2).scale(k).translate(-x, -y);
    select(svg).call(behaviour.transform, over(60));
    select(svg).transition().duration(2800).call(behaviour.transform, over(10));
    setThrownOver(name);
    setNightSheet('lifting late');
  }, [projection]);
  useEffect(() => {
    if (!thrownOver) return;
    const t = setTimeout(() => setThrownOver(null), 7000);
    return () => clearTimeout(t);
  }, [thrownOver]);

  useEffect(() => {
    if (selectedId) flyTo(selectedId);
  }, [selectedId, flyTo]);

  // A phone's screen is too narrow for the whole line: bring it into view when the layer is switched on
  useEffect(() => {
    const svg = svgRef.current;
    const behaviour = zoomRef.current;
    if (!svg || !behaviour || !narrow || !god || !centreOn) return;
    const pts = CENTRE.map((p) => projection(p.at)!);
    const xs = pts.map((p) => p[0]);
    const ys = pts.map((p) => p[1]);
    const [x0, x1, y0, y1] = [Math.min(...xs), Math.max(...xs), Math.min(...ys), Math.max(...ys)];
    const rect = svg.getBoundingClientRect();
    const { s, offX, offY } = viewBoxFit(rect, narrow);
    const k = Math.max(minZoomFor(svg), Math.min(3, (rect.width - 110) / ((x1 - x0) * s)));
    const target = zoomIdentity
      .translate((rect.width / 2 - offX) / s, (rect.height * 0.2 - offY) / s)
      .scale(k)
      .translate(-(x0 + x1) / 2, -(y0 + y1) / 2);
    select(svg).transition().duration(750).call(behaviour.transform, target);
  }, [centreOn, god, narrow, projection]);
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
    const { s, offX, offY } = viewBoxFit(rect, narrow);
    const screenX = narrow ? rect.width / 2 : rect.width * 0.55;
    const screenY = narrow ? rect.height * 0.32 : rect.height * 0.4;
    const tx = (screenX - offX) / s;
    const ty = (screenY - offY) / s;
    const target = zoomIdentity.translate(tx, ty).scale(k).translate(-(x0 + x1) / 2, -(y0 + y1) / 2);
    select(svgRef.current).transition().duration(750).call(zoomRef.current.transform, target);
    // Open the belt's card beside where the belt will sit once the camera arrives
    const toScreen = (x: number, y: number) => {
      const [px, py] = target.apply([x, y]);
      return [rect.left + offX + px * s, rect.top + offY + py * s];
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

  // Cities shown at this zoom step (placed in visibleCities below, capitals first). Boxes use the step,
  // which is never above the live zoom, so labels only gain space between steps.
  // Belt names showing at this zoom
  const belts = useMemo(() => (density ? beltLabels.filter((l) => kStep >= l.r.minZoom) : []), [density, beltLabels, kStep]);

  const projectedLandmarks = useMemo(
    () => LANDMARKS.flatMap((l) => {
      const pt = projection(l.at);
      return pt ? [{ l, x: pt[0], y: pt[1] }] : [];
    }),
    [projection],
  );

  // Pilgrim roads as smooth hand-drawn curves through their stops, projected once
  const projectedRoads = useMemo(
    () => PILGRIMAGES.map((p) => {
      const pts = p.path.flatMap((at) => { const pt = projection(at); return pt ? [pt as [number, number]] : []; });
      return { p, d: smoothPath(pts, Boolean(p.loop)), stops: pts };
    }),
    [projection],
  );
  const roads = useMemo(
    () => (god && roadsOn ? projectedRoads.filter((r) => r.p.tier === 1 || kStep >= 2) : []),
    [god, roadsOn, projectedRoads, kStep],
  );

  // War zones as soft-edged outlines, projected once; the marker sits on the area's middle (or its own spot)
  const projectedWars = useMemo(
    () => CONFLICTS.map((c) => {
      const rings = c.areas.map((a) => a.flatMap((at) => { const pt = projection(at); return pt ? [pt as [number, number]] : []; }));
      const first = rings[0];
      const mid = c.at ? projection(c.at) as [number, number] : [first.reduce((t, p) => t + p[0], 0) / first.length, first.reduce((t, p) => t + p[1], 0) / first.length] as [number, number];
      return { c, d: rings.map((r) => smoothPath(r, true)).join(''), x: mid[0], y: mid[1] };
    }),
    [projection],
  );
  const landPath = useMemo(() => paths.join(''), [paths]);
  const wars = useMemo(() => (god && warsOn ? projectedWars : []), [god, warsOn, projectedWars]);
  // Markers: the great wars always; a smaller war's marker only where it has room at this zoom (its area still shows)
  const warMarks = useMemo(() => {
    const gap = 17 / kStep;
    const placed: typeof wars = [];
    for (const w of [...wars].sort((a, b) => a.c.tier - b.c.tier)) {
      if (w.c.tier === 2 && placed.some((p) => Math.abs(p.x - w.x) < gap && Math.abs(p.y - w.y) < gap)) continue;
      placed.push(w);
    }
    return placed;
  }, [wars, kStep]);

  // Landmarks shown at this zoom: famous ones first, the rest once there is room; none overlap
  const landmarkPins = useMemo(() => {
    if (!god || !layersOn.size) return [];
    const k = kStep;
    const gap = 19 / k;
    const out: typeof projectedLandmarks = [];
    // Where pins crowd, the great experiments and telescopes win over bases (Europe would be all bases)
    const rank = { experiment: 0, telescope: 1, spaceport: 2, holy: 2, seat: 2, ancient: 3, palace: 3, battle: 3, fortress: 3, detonation: 4, base: 5 };
    const order = [...projectedLandmarks].sort((a, b) => a.l.tier - b.l.tier || rank[a.l.kind] - rank[b.l.kind]);
    // Once names show, a pin claims its name's room too, so two names never print over each other
    const named = k >= PIN_NAMES_AT;
    const box = (p: (typeof projectedLandmarks)[number]) => ({
      x0: p.x - gap / 2, x1: p.x + (named ? 14 + p.l.name.length * 6.4 : 9.5) / k, y0: p.y - gap / 2, y1: p.y + gap / 2,
    });
    // War markers keep their spot: pins give way to them
    const taken: ReturnType<typeof box>[] = warMarks.map((w) => ({ x0: w.x - gap / 2, x1: w.x + gap / 2, y0: w.y - gap / 2, y1: w.y + gap / 2 }));
    for (const p of order) {
      if (!layersOn.has(p.l.kind) || (p.l.tier === 2 && k < 2)) continue;
      const b = box(p);
      if (taken.some((t) => b.x0 < t.x1 && b.x1 > t.x0 && b.y0 < t.y1 && b.y1 > t.y0)) continue;
      taken.push(b);
      out.push(p);
    }
    return out;
  }, [god, layersOn, projectedLandmarks, kStep, warMarks]);

  /** Where belt names and pins are, for the names of cities and seas to give way to */
  const fixed = useMemo<Box[]>(() => {
    const k = kStep;
    return [
      ...belts.flatMap((l) => beltBoxes(l, k)),
      ...(god && centreOn ? CENTRE.map((p) => { const [x, y] = projection(p.at)!; return { x0: x - 10 / k, y0: y - 10 / k, x1: x + 10 / k, y1: y + 10 / k }; }) : []),
      ...landmarkPins.map(({ l, x, y }) => ({ x0: x - 10 / k, y0: y - 10 / k, x1: x + (k >= PIN_NAMES_AT ? 14 + l.name.length * 6.4 : 10) / k, y1: y + 10 / k })),
    ];
  }, [kStep, belts, landmarkPins, god, centreOn, projection]);

  const visibleCities = useMemo(() => {
    const k = kStep;
    // Belt names and landmark pins go down first, so city labels give way to them instead of printing on top
    const roomy = [...fixed];
    const snug = [...fixed];
    const shown = projected.filter((p) => k >= p.min);
    // Every capital's marker is reserved up front, so no name is ever printed over a capital (Vienna's
    // name would otherwise sit on Bratislava's diamond); other cities' dots are added as they are placed
    const dots = new Map<typeof projected[number], Box>();
    const dot = ({ x, y }: { x: number; y: number }): Box => ({ x0: x - 4 / k, y0: y - 4 / k, x1: x + 4 / k, y1: y + 4 / k });
    for (const p of shown) if (p.c.c) dots.set(p, dot(p));
    const fits = (p: typeof projected[number], side: LabelSide, tight: boolean) => {
      const b = labelBox(p, side, k, tight);
      if (overlaps(b, tight ? snug : roomy)) return false;
      for (const [q, d] of dots) if (q !== p && overlaps(b, [d])) return false;
      return !overlaps(dot(p), tight ? snug : roomy);
    };
    const out: (typeof projected[number] & { side: LabelSide })[] = [];
    const place = (p: typeof projected[number], side: LabelSide) => {
      roomy.push(labelBox(p, side, k, false));
      snug.push(labelBox(p, side, k, true));
      dots.set(p, dot(p));
      out.push({ ...p, side });
    };
    // Capitals first, so a big city never pushes a capital off the map. Each tries right, left, above, below.
    const crowded: typeof projected = [];
    for (const p of shown) {
      if (!p.c.c) continue;
      const side = CAPITAL_SIDES.find((s) => fits(p, s, false));
      if (side) place(p, side); else crowded.push(p);
    }
    // A capital with no breathing room left (Bratislava beside Vienna, Pristina above Skopje) still gets
    // its name in, as long as the bare text touches no other label or marker
    for (const p of crowded) {
      const side = CAPITAL_SIDES.find((s) => fits(p, s, true));
      if (side) place(p, side);
    }
    // Then other cities, right or left of their dot, only where there is room to spare
    for (const p of shown) {
      if (p.c.c) continue;
      const side = CITY_SIDES.find((s) => fits(p, s, false));
      if (side) place(p, side);
    }
    return out;
  }, [projected, kStep, fixed]);
  const taken = useMemo(() => [...fixed, ...visibleCities.map((c) => labelBox(c, c.side, kStep, true))], [fixed, visibleCities, kStep]);

  // Nuclear sites, biggest drawn first so small ones sit on top and stay hoverable
  const sites = useMemo(
    () => (mode === 'reactors' && energy ? energy.nuclear.sites.flatMap((s) => {
      const pt = projection([s.x, s.y]);
      return pt ? [{ s, x: pt[0], y: pt[1] }] : [];
    }).sort((a, b) => b.s.op + b.s.uc - (a.s.op + a.s.uc)) : []),
    [mode, energy, projection],
  );

  const marked = selectedId ?? picked?.id ?? null;
  const selectedIndex = features.findIndex((f) => String(f.id) === marked);
  const selectedPath = marked === ANTARCTICA_ID ? antarctica : paths[selectedIndex];
  const seaZones = useSeaZones(selectedId !== null);
  const selectedZone = selectedId ? seaZones?.[NUMERIC_TO_ISO3[selectedId]] : undefined;

  // One set of listeners for all countries; the hovered country is read from the path's data attributes.
  const onPickRef = useRef<(id: string, name: string) => void>(() => {});
  useEffect(() => {
    onPickRef.current = (id, name) => {
      setPicked(null);
      // The ledger opens on what the map is showing, where it has it (comparing: the first of the two)
      onSelect(id, name, ledgerSpot(mode, layer));
    };
  }, [mode, layer, onSelect]);
  const flyRef = useRef(flyTo);
  useEffect(() => {
    flyRef.current = flyTo;
  });
  /** Puts away whatever pin card is up, so none is left over something else */
  const closeCards = useCallback(() => {
    setWar(null);
    setSpot(null);
    setRoad(null);
    setCentre(null);
    setSite(null);
    setBeltCard(null);
  }, []);
  const cardUp = !!(war || spot || road || centre || site || beltCard);
  useEffect(() => {
    if (!cardUp) return;
    // Escape closes the card first, and only the card: captured, ahead of the ledger's own Escape
    const key = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      e.stopPropagation();
      closeCards();
    };
    window.addEventListener('keydown', key, true);
    return () => window.removeEventListener('keydown', key, true);
  }, [cardUp, closeCards]);
  // Only a new search acts here, never a change of layer or screen
  useEffect(() => {
    if (!find) return;
    closeCards();
    if (flyRef.current(find.id)) onPickRef.current(find.id, find.name);
  }, [find, closeCards]);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      setPicked(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);
  const countryAt = (e: MouseEvent) => {
    const el = e.target as SVGElement;
    // Vatican City is a speck even at full zoom: a press close to it, inside Italy, is a press on it
    if (el.dataset.id === ITALY_ID) {
      const spot = el.ownerSVGElement?.querySelector(`path[data-id="${VATICAN_ID}"]`)?.getBoundingClientRect();
      if (spot && spot.width > VATICAN_SHOWS && Math.hypot(e.clientX - spot.x - spot.width / 2, e.clientY - spot.y - spot.height / 2) < VATICAN_REACH) {
        return { id: VATICAN_ID, name: 'Vatican City' };
      }
    }
    return el.dataset.id ? { id: el.dataset.id, name: el.dataset.name ?? '' } : null;
  };
  const onMove = useCallback((e: MouseEvent) => {
    const c = countryAt(e);
    // Start fetching a charted ledger on hover, so a click opens it at once
    if (c && c.id in countries) loadCountry(c.id);
    setHover(c ? { ...c, x: e.clientX, y: e.clientY } : null);
  }, []);
  const onLeave = useCallback(() => setHover(null), []);
  const onClick = useCallback((e: MouseEvent) => {
    setBeltCard(null);
    setSite(null);
    setSpot(null);
    setWar(null);
    const c = countryAt(e);
    if (c) onPickRef.current(c.id, c.name);
  }, []);

  const fills = useMemo(
    () => features.map((f) => {
      const id = String(f.id);
      const iso3 = NUMERIC_TO_ISO3[id];
      // The picture layers lie under the countries, which only draw their borders over it
      if (density || starsMode || landPicture) return SEE_THROUGH;
      if (night) return NIGHT_LAND;
      if (energyFill) return energyColour(mode, energy, iso3);
      if (faithsMode) return (iso3 && faithFill?.[iso3]) || NO_DATA;
      if (zonesMode) return DENSITY_LAND;
      if (societyMode) return societyOf(mode as SocietyKey, iso3)?.colour ?? NO_DATA;
      if (pair) return (iso3 && pair.byIso[iso3]?.colour) || NO_DATA;
      return scale ? (iso3 && scale.colour[iso3]) || NO_DATA : id === GREENLAND_ID ? ICE : id in countries ? colourFor(id) : UNCHARTED;
    }),
    [features, pair, scale, density, night, energyFill, mode, energy, faithsMode, faithFill, zonesMode, starsMode, societyMode, landPicture],
  );

  const iceColour = night ? NIGHT_LAND : density || zonesMode || starsMode || landPicture ? DENSITY_LAND : scale || energyFill || faithsMode || societyMode ? NO_DATA : ICE;
  /** The picked country's own colour, where the land is painted: it is lifted off the map in it, brightened on the political map (a data layer's colour is its figure) */
  const painted = marked !== ANTARCTICA_ID && !night && !density && !starsMode && !zonesMode && !landPicture ? fills[selectedIndex] : undefined;
  const recoloured = Boolean(scale) || density || night || energyFill || faithsMode || zonesMode || starsMode || societyMode || landPicture !== null;

  return (
    <div className={`map-frame${inSpace ? ' away' : ''}`}>
      <SpaceGate svgRef={svgRef} viewRef={viewRef} mapCentre={-projection.rotate()[0]} night={night} atEdge={atEdge} onLeaving={onLeaving} onAway={onAway} onArrived={onArrived} onBack={onBack} onThrown={onThrown} />
      {keepGoing && !inSpace && <p className="keep-going" role="status">Keep going, there is more out there</p>}
      {thrownOver && !inSpace && <div className="thrown-out" aria-hidden />}
      {thrownOver && !inSpace && <p className="keep-going" role="status">You landed over {thrownOver}</p>}
      {/* A tap anywhere else on the map puts the nuclear site and landmark cards away (pin taps stop here) */}
      <div className="map-box" onClick={(e) => { setSite(null); setSpot(null); setRoad(null); setWar(null); setCentre(null); if (!(e.target as SVGElement).dataset.id) setPicked(null); }}>
        <svg ref={svgRef} viewBox={`0 0 ${WIDTH} ${FOOT}`} preserveAspectRatio={narrow ? 'xMidYMid slice' : tall ? 'xMidYMid meet' : 'xMidYMax meet'} className={`world-map${scale || density || energyFill || faithsMode || zonesMode || starsMode || societyMode || landPicture ? ' recoloured' : night ? ' recoloured night' : ''}${narrow ? ' narrow' : ''}`} role="img" aria-label="World map">
          <defs>
            <IceFade id="ice" colour={iceColour} />
            <IceFade id="ice-line" colour="#f3d27a" />
            {/* Antarctica in the pictures that paint it fades out like the drawn one */}
            <IceFade id="ice-shown" colour="#fff" />
            <mask id="ice-foot" maskUnits="userSpaceOnUse" x={0} y={ICE_FADE[0]} width={WIDTH} height={HEIGHT - ICE_FADE[0]}><rect y={ICE_FADE[0]} width={WIDTH} height={HEIGHT - ICE_FADE[0]} fill="url(#ice-shown)" /></mask>
            <clipPath id="above-ice"><rect width={WIDTH} height={ICE_FADE[0]} /></clipPath>
          </defs>
          <g ref={viewRef} className="map-view">
            {/* The hour bands end where the world does, so there the sea does too */}
            {zonesMode && <path d={outline} className="zones-sea" />}
            {!night && kStep < SHADOW_FADE[1] && (
              <image href={`${import.meta.env.BASE_URL}shadow.png`} width={WIDTH} height={HEIGHT} pointerEvents="none" opacity={Math.min(1, (SHADOW_FADE[1] - kStep) / (SHADOW_FADE[1] - SHADOW_FADE[0]))} />
            )}
            {!zonesMode && <SeaNames names={seas} k={kStep} scale={fitScale * kStep} taken={taken} />}
            {/* The opened nation's sea zone, under the land so only the water part shows */}
            {selectedZone && <path d={selectedZone.d} className="eez-zone" />}
            <path d={antarctica} className="antarctica" data-id={ANTARCTICA_ID} data-name="Antarctica" onMouseMove={onMove} onMouseLeave={onLeave} onClick={onClick} fill="url(#ice)" />
            {/* A picture of the whole land goes under the countries, so their own borders are drawn over it
                once: a second copy of every border as one huge path made zooming lag */}
            {(density || starsMode || landPicture) && <g className="under-land" fill={DENSITY_LAND} pointerEvents="none">{paths.map((d, i) => <path key={i} d={d} />)}</g>}
            {density && <PictureLayer name="density" tiles={tiles} />}
            {/* Twice: only the strip at the foot fades, as a mask over the whole picture made zooming slow */}
            {(starsMode || landPicture) && ['clip', 'mask'].map((part) => (
              <g key={part} clipPath={part === 'clip' ? 'url(#above-ice)' : undefined} mask={part === 'mask' ? 'url(#ice-foot)' : undefined}>
                {starsMode ? <StarsLayer /> : <PictureLayer name={landPicture!} tiles={tiles} />}
              </g>
            ))}
            {landPicture === 'relief' && <WaterLayer near={kStep >= 4} />}
            <Countries features={features} paths={paths} fills={fills} recoloured={recoloured} selectedId={selectedId} onMove={onMove} onLeave={onLeave} onClick={onClick} />
            {night && <PictureLayer name="night" tiles={tiles} />}
            {nightSheet && (
              <g className={`night-sheet ${nightSheet}`} pointerEvents="none" onAnimationEnd={() => setNightSheet(null)}>
                <rect x={-WIDTH} y={-HEIGHT} width={WIDTH * 3} height={HEIGHT * 3} fill={NIGHT_SEA} />
                <IceFade id="ice-night" colour={NIGHT_LAND} />
                <path d={antarctica} className="antarctica" fill="url(#ice-night)" />
                <path d={landPath} className="country" fill={NIGHT_LAND} />
                <PictureLayer name="night" tiles={tiles} />
              </g>
            )}
            {zonesMode && zones && <ZonesLayer zones={zones} />}
            {density && region && <BeltBand label={beltLabels.find((l) => l.r === region)} k={kStep} pxPerUnit={fitScale * kStep * (window.devicePixelRatio || 1)} />}
            {/* Drawn under the cities so names stay readable */}
            {selectedPath && painted && <LiftedCountry d={selectedPath} fill={recoloured ? painted : tint(painted, 1.19, 1.2)} />}
            {selectedPath && !painted && (
              <>
                {/* Glow drawn as a wide soft stroke rather than a CSS drop-shadow, which blurred while zooming */}
                <path d={selectedPath} fill="none" stroke={marked === ANTARCTICA_ID ? 'url(#ice-line)' : '#f3d27a'} pointerEvents="none" className="selected-glow" />
                <path d={selectedPath} fill="none" stroke={marked === ANTARCTICA_ID ? 'url(#ice-line)' : '#f3d27a'} pointerEvents="none" className="selected-outline" />
              </>
            )}
            {wars.length > 0 && (
              <WarZones
                zones={wars}
                land={landPath}
                k={kStep}
                active={war?.c ?? null}
                onHover={(c, x, y) => { if (!narrow && !war?.pinned && !spot?.pinned) setWar({ c, x, y, pinned: false }); }}
                onLeave={() => setWar((w) => (w?.pinned ? w : null))}
                onPick={(c, x, y) => {
                  // A click on a war area still opens the nation under it on desktop (hover already shows the war);
                  // on a phone, with no hover, a tap shows the war's card
                  if (!narrow) {
                    const under = document.elementsFromPoint(x, y).find((el) => (el as SVGElement).dataset?.id) as SVGElement | undefined;
                    if (under?.dataset.id) { setWar(null); onPickRef.current(under.dataset.id, under.dataset.name ?? ''); }
                    return;
                  }
                  setSpot(null); setRoad(null); setCentre(null); setWar({ c, x, y, pinned: true });
                }}
              />
            )}
            <Cities cities={visibleCities} />
            {wars.length > 0 && <WarMarkers zones={warMarks} active={war?.c ?? null} onHover={(c, x, y) => { if (!narrow && !war?.pinned && !spot?.pinned) setWar({ c, x, y, pinned: false }); }} onLeave={() => setWar((w) => (w?.pinned ? w : null))} onPick={(c, x, y) => { setSpot(null); setRoad(null); setCentre(null); setWar({ c, x, y, pinned: true }); }} />}
            {roads.length > 0 && (
              <PilgrimRoads
                roads={roads}
                active={road?.p ?? null}
                onHover={(p, x, y) => { if (!narrow && !road?.pinned && !spot?.pinned) setRoad({ p, x, y, pinned: false }); }}
                onLeave={() => setRoad((r) => (r?.pinned ? r : null))}
                onPick={(p, x, y) => { setSpot(null); setWar(null); setCentre(null); setRoad({ p, x, y, pinned: true }); }}
              />
            )}
            {sites.length > 0 && (
              <NuclearSites
                sites={sites}
                onPick={(s, x, y, pressed) => setSite(s ? { s, x, y, pressed } : null)}
              />
            )}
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
            {landmarkPins.length > 0 && (
              <LandmarkPins
                pins={landmarkPins}
                named={kStep >= PIN_NAMES_AT}
                active={spot?.l ?? null}
                onHover={(l, x, y) => { if (!narrow && !spot?.pinned) setSpot({ l, x, y, pinned: false }); }}
                onLeave={() => setSpot((s) => (s?.pinned ? s : null))}
                onPick={(l, x, y) => { setRoad(null); setWar(null); setCentre(null); setSpot({ l, x, y, pinned: true }); }}
              />
            )}
            {god && centreOn && (
              <EconCentreLayer
                projection={projection}
                k={kStep}
                active={centre?.p.year ?? null}
                onHover={(s) => { if (!narrow && !centre?.pinned) setCentre({ ...s, pinned: false }); }}
                onLeave={() => setCentre((c) => (c?.pinned ? c : null))}
                onPick={(s) => { setSpot(null); setRoad(null); setWar(null); setPicked((q) => q && { ...q, card: false }); setCentre({ ...s, pinned: true }); }}
              />
            )}
          </g>
        </svg>
        <PaperGrain narrow={narrow} />
      </div>
      {pair && graph && (
        <CompareGraph
          pair={pair}
          lit={NUMERIC_TO_ISO3[hover?.id ?? marked ?? '']}
          onPick={(iso) => {
            const f = features.find((x) => NUMERIC_TO_ISO3[String(x.id)] === iso);
            if (!f) return;
            if (selectedId) onClose();
            setPicked({ id: String(f.id), name: f.properties.name, x: 0, y: 0, card: false });
          }}
          onClose={() => setGraph(false)}
        />
      )}
      {(() => {
        // The card under the pointer, or else the one a tap pinned (never over the phone's graph)
        const at = !narrow && hover ? hover : picked?.card && !(narrow && graph && pair) ? picked : null;
        if (!at || beltCard || site || spot || road || war || (god && centreOn && centre)) return null;
        return (
          <GlanceCard
            key={at.id}
            hover={at}
            mode={mode}
            layer={layer}
            second={second && secondLayer ? { mode: second, layer: secondLayer } : undefined}
            says={pair?.byIso[NUMERIC_TO_ISO3[at.id]]}
            faith={religion?.countries[NUMERIC_TO_ISO3[at.id]]}
            onClose={at === picked ? () => setPicked({ ...picked, card: false }) : undefined}
          />
        );
      })()}
      {site && mode === 'reactors' && <SiteCard {...site} onClose={() => setSite(null)} />}
      {spot && god && layersOn.has(spot.l.kind) && <LandmarkCard {...spot} onClose={() => setSpot(null)} />}
      {road && !spot && god && roadsOn && <RoadCard {...road} onClose={() => setRoad(null)} />}
      {war && !spot && !road && god && warsOn && <WarCard {...war} onClose={() => setWar(null)} />}
      {centre && god && centreOn && (
        <EconCentreCard
          spot={centre}
          pinned={centre.pinned}
          // Stepping through dates keeps the card where it is, so the arrows stay under the pointer
          onStep={(year) => setCentre({ ...centre, p: CENTRE.find((q) => q.year === year)! })}
          onClose={() => setCentre(null)}
        />
      )}
      {density && beltCard && <BeltCard {...beltCard} onClose={() => setBeltCard(null)} />}
      {god ? (
        <MapModes
          mode={mode}
          onMode={(m) => {
            if (comparing?.slot === 1) setComparing({ ...comparing, second: m });
            else setMode(m);
            setNightSheet(null);
          }}
          compare={{
            on: compareOn,
            second,
            slot: comparing?.slot ?? 0,
            pair,
            graph,
            // Totals mostly track a country's size, so pairs start per capita
            start: () => setComparing({ second: null, slot: 1, views: [null, null] }),
            stop: () => setComparing(null),
            setSlot: (slot) => comparing && setComparing({ ...comparing, slot }),
            showGraph: (on) => setGraph(on),
          }}
          view={{
            shown: [firstView, secondView],
            set: (slot, v) => {
              if (!comparing) setPickedView(v);
              else setComparing({ ...comparing, views: slot === 0 ? [v, comparing.views[1]] : [comparing.views[0], v] });
            },
          }} pick={{ region: density ? region : null, belts, onPick: pickFromLegend }} pins={pinSwitches} />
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
        const fill = fills[i];
        const clear = fill === SEE_THROUGH;
        return (
          <path
            key={id + f.properties.name}
            d={paths[i]}
            data-id={id}
            data-name={f.properties.name}
            className={`country${charted ? ' charted' : ''}${selected ? ' selected' : ''}`}
            fill={fill}
            style={{ '--hover': clear ? 'rgba(255, 250, 235, 0.3)' : tint(fill, recoloured || !charted ? 1.12 : 1.15, recoloured || !charted ? 1 : 1.2) } as CSSProperties}
          />
        );
      })}
    </g>
  );
});

/**
 * A country's outline with its small bends left out, for the shadow: wide strokes along every inlet of
 * Russia or Canada made zooming slow. A step is a small share of the country, so it never shows.
 */
function roughOutline(d: string) {
  const rings = d.split('M').slice(1).map((ring) => ring.replace('Z', '').split('L').map((p) => p.split(',').map(Number)));
  const all = rings.flat();
  const span = (i: number) => all.reduce((m, p) => Math.max(m, p[i]), -Infinity) - all.reduce((m, p) => Math.min(m, p[i]), Infinity);
  const step = Math.max(span(0), span(1)) / 250;
  return rings.map((ring) => {
    let last = ring[0];
    const kept = ring.filter((p, i) => {
      if (i && Math.hypot(p[0] - last[0], p[1] - last[1]) < step) return false;
      last = p;
      return true;
    });
    // An islet smaller than a step keeps its own few points
    return `M${(kept.length > 2 ? kept : ring).map((p) => p.join(',')).join('L')}Z`;
  }).join('');
}

/** The picked country, lifted off the map: its shadow in two wide strokes (a CSS blur is slow and smears while zooming), then the country itself */
const LiftedCountry = memo(function LiftedCountry({ d, fill }: { d: string; fill: string }) {
  const rough = useMemo(() => roughOutline(d), [d]);
  return (
    <g className="lifted" pointerEvents="none">
      <path d={rough} className="lifted-shadow wide" />
      <path d={rough} className="lifted-shadow" />
      <path d={d} className="lifted-land" fill={fill} />
    </g>
  );
});

/** Antarctica's colour, fading out towards the foot of the map, where the sea simply goes on */
function IceFade({ id, colour }: { id: string; colour: string }) {
  return (
    <linearGradient id={id} gradientUnits="userSpaceOnUse" x1="0" y1={ICE_FADE[0]} x2="0" y2={ICE_FADE[1]}>
      <stop offset="0" stopColor={colour} />
      <stop offset="1" stopColor={colour} stopOpacity="0" />
    </linearGradient>
  );
}

/** How far in the seas' names begin; farther out only the oceans are named */
const SEAS_FROM = 2;
/** The biggest a name is written, in screen pixels */
const OCEAN_PX = 30;
const SEA_PX = 17;

/**
 * The names of the oceans and seas, part of the map like its coasts: they grow with the zoom, up to a point.
 * A name is left out where it would be too small to read, and a sea's while it would touch a city or a pin.
 */
const SeaNames = memo(function SeaNames({ names, k, scale, taken }: { names: SeaName[]; k: number; scale: number; taken: Box[] }) {
  return (
    <g className="sea-names" aria-hidden>
      {names.map(({ name, ocean, size: natural, full, d, along }, i) => {
        if (!ocean && k < SEAS_FROM) return null;
        const px = natural * scale;
        // An ocean's name is gone once one is so close that only a letter or two would show
        const shown = Math.min(1, Math.max(0, ocean ? (px - 8) / 2 : px - 10.5)) * (ocean ? Math.min(1, Math.max(0, (46 - px) / 10)) : 1);
        if (!shown) return null;
        const size = Math.min(natural, (ocean ? OCEAN_PX : SEA_PX) / scale);
        const letters = along.filter(({ t }) => Math.abs(t - 0.5) <= (0.5 * size) / full);
        if (!ocean && letters.some(({ x, y }) => overlaps({ x0: x - size * 0.4, y0: y - size * 0.75, x1: x + size * 0.4, y1: y + size * 0.25 }, taken))) return null;
        return (
          <g key={i} opacity={shown} className={ocean ? undefined : 'sea'}>
            <path id={`sea-${i}`} d={d} fill="none" />
            <text fontSize={size}><textPath href={`#sea-${i}`} startOffset="50%">{name}</textPath></text>
          </g>
        );
      })}
    </g>
  );
});

/** The stargazing picture (scripts/fetch-stars.mjs), laid on the land like the density one. */
const StarsLayer = memo(function StarsLayer() {
  return <image href={`${import.meta.env.BASE_URL}stars/sky.png`} x={0} y={0} width={WIDTH} height={HEIGHT} pointerEvents="none" />;
});

/**
 * A picture layer: where people live (`npm run density`) or the night lights (`npm run night`), made
 * ahead of time in this map's projection and frame, so it lies exactly on the countries. It ignores
 * the pointer, so hovering and clicking nations still work.
 */
const PictureLayer = memo(function PictureLayer({ name, tiles }: { name: 'density' | 'night' | 'climate' | 'relief'; tiles: string }) {
  const dir = `${import.meta.env.BASE_URL}${name}/`;
  return (
    <g pointerEvents="none">
      {/* The lamps are see-through, so their soft base must go once the sharp tiles cover the view */}
      {(name !== 'night' || !tiles) && <image href={`${dir}base.png`} x={0} y={0} width={WIDTH} height={HEIGHT} className="density-image" />}
      {/* Sharp tiles over the base, only where you look; each overlaps its neighbours a hair to hide seams */}
      {tiles && tiles.split(',').map((key) => {
        const fine = key[0] === 'f';
        // Only the terrain has close-up tiles: a list left over from it means nothing to the next layer
        if (fine && name !== 'relief') return null;
        const [c, r] = key.slice(1).split('-').map(Number);
        const tw = WIDTH / (fine ? FINE_COLS : TILE_COLS);
        const th = HEIGHT / (fine ? FINE_ROWS : TILE_ROWS);
        return <image key={key} href={`${dir}${key}.png`} x={c * tw - 0.02} y={r * th - 0.02} width={tw + 0.04} height={th + 0.04} className="density-image" />;
      })}
    </g>
  );
});

/**
 * Time zone bands laid over the map, tinted in turn like a wall map, with each whole hour's offset
 * along the top. They ignore the pointer, so countries still answer hover and click underneath.
 */
const ZonesLayer = memo(function ZonesLayer({ zones }: { zones: TimeZone[] }) {
  return (
    <g pointerEvents="none" className="zones-layer">
      {zones.map((z) => <path key={z.offset} d={z.d} fill={zoneTint(z.offset)} className="zone" />)}
      {zones.map((z) => z.x !== undefined && z.y !== undefined && (
        <text key={z.offset} x={z.x} y={z.y} className="zone-label">{z.label}</text>
      ))}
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

/** Zoom from which pins carry their names. */
const PIN_NAMES_AT = 3;

/** Landmark pins: medallions kept at one on-screen size. Hover (desktop) or tap to read about one. */
function LandmarkPins({ pins, named, active, onHover, onLeave, onPick }: {
  pins: { l: Landmark; x: number; y: number }[];
  /** Zoomed in far enough to letter each pin's name beside it */
  named: boolean;
  active: Landmark | null;
  onHover: (l: Landmark, x: number, y: number) => void;
  onLeave: () => void;
  onPick: (l: Landmark, x: number, y: number) => void;
}) {
  return (
    <g className="landmarks">
      {pins.map(({ l, x, y }) => (
        <g
          key={`${l.kind}:${l.name}:${l.at}`}
          style={screenSized(x, y)}
          className={`landmark${l === active ? ' active' : ''}`}
          role="button"
          aria-label={l.name}
          onMouseEnter={(e) => onHover(l, e.clientX, e.clientY)}
          onMouseLeave={onLeave}
          onClick={(e) => {
            e.stopPropagation();
            const r = (e.currentTarget as SVGGElement).getBoundingClientRect();
            onPick(l, r.left + r.width / 2, r.top + r.height / 2);
          }}
        >
          <circle r={13} className="landmark-hit" />
          <g transform="scale(0.82)"><LandmarkMedallion kind={l.kind} faith={l.faith} /></g>
          {named && <text x={12} y={3.5} className="landmark-name">{l.name}</text>}
        </g>
      ))}
    </g>
  );
}

/**
 * Pilgrim roads: a dashed line in the faith's ink over a pale casing, kept one width on screen. A circuit
 * of places visited in turn (Kumbh Mela) is dotted, with a mark at each place. Hover or tap to read about one.
 */
function PilgrimRoads({ roads, active, onHover, onLeave, onPick }: {
  roads: { p: Pilgrimage; d: string; stops: [number, number][] }[];
  active: Pilgrimage | null;
  onHover: (p: Pilgrimage, x: number, y: number) => void;
  onLeave: () => void;
  onPick: (p: Pilgrimage, x: number, y: number) => void;
}) {
  return (
    <g className="pilgrim-roads">
      {roads.map(({ p, d, stops }) => {
        const ink = roadInk(p.faith);
        return (
          <g
            key={p.name}
            className={`pilgrim-road${p.circuit ? ' circuit' : ''}${p === active ? ' active' : ''}`}
            role="button"
            aria-label={p.name}
            onMouseEnter={(e) => onHover(p, e.clientX, e.clientY)}
            onMouseLeave={onLeave}
            onClick={(e) => { e.stopPropagation(); onPick(p, e.clientX, e.clientY); }}
          >
            <path d={d} className="road-casing" />
            <path d={d} className="road-ink" stroke={ink} />
            {(p.circuit ? stops : stops.slice(0, 1)).map(([x, y]) => (
              <circle key={`${x},${y}`} style={screenSized(x, y)} r={p.circuit ? 3 : 2.6} className="road-stop" fill={ink} />
            ))}
            <path d={d} className="road-hit" />
          </g>
        );
      })}
    </g>
  );
}

/** A road's line: its faith's deepest ink, darkened a third toward sepia so it still shows over that faith's own colour on the Religion map. */
function roadInk(faith: Pilgrimage['faith']) {
  const hex = faithInk(faith).field;
  const mix = (i: number, to: number) => Math.round(parseInt(hex.slice(i, i + 2), 16) * 0.66 + to * 0.34).toString(16).padStart(2, '0');
  return `#${mix(1, 0x2b)}${mix(3, 0x1d)}${mix(5, 0x12)}`;
}

/**
 * Wars of today: each area washed in crimson and hatched like a war zone on a campaign map, with a dashed
 * edge kept one width on screen. The hatching is redrawn per zoom step so it stays fine. Hover or tap to read.
 */
function WarZones({ zones, land, k, active, onHover, onLeave, onPick }: {
  zones: { c: Conflict; d: string; x: number; y: number }[];
  /** All land as one path: war areas are clipped to it, so the sea stays clear */
  land: string;
  k: number;
  active: Conflict | null;
  onHover: (c: Conflict, x: number, y: number) => void;
  onLeave: () => void;
  onPick: (c: Conflict, x: number, y: number) => void;
}) {
  const s = 5 / k;
  return (
    <g className="war-zones">
      <defs>
        <pattern id="war-hatch" patternUnits="userSpaceOnUse" width={s} height={s} patternTransform="rotate(-35)">
          <line x1={0} y1={0} x2={0} y2={s} stroke="#7d1a10" strokeWidth={1.3 / k} />
        </pattern>
        <clipPath id="war-land"><path d={land} /></clipPath>
      </defs>
      <g clipPath="url(#war-land)">
      {zones.map(({ c, d }) => (
        <g
          key={c.name}
          className={`war-zone tier-${c.tier}${c === active ? ' active' : ''}`}
          role="button"
          aria-label={c.name}
          onMouseEnter={(e) => onHover(c, e.clientX, e.clientY)}
          onMouseLeave={onLeave}
          onClick={(e) => { e.stopPropagation(); onPick(c, e.clientX, e.clientY); }}
        >
          <path d={d} className="war-wash" />
          <path d={d} className="war-hatch" fill="url(#war-hatch)" />
          <path d={d} className="war-edge" />
        </g>
      ))}
      </g>
    </g>
  );
}

/** A rifle medallion on each war, so even Gaza or Haiti can be found and hovered from the world view. */
function WarMarkers({ zones, active, onHover, onLeave, onPick }: {
  zones: { c: Conflict; x: number; y: number }[];
  active: Conflict | null;
  onHover: (c: Conflict, x: number, y: number) => void;
  onLeave: () => void;
  onPick: (c: Conflict, x: number, y: number) => void;
}) {
  return (
    <g className="landmarks war-markers">
      {zones.map(({ c, x, y }) => (
        <g
          key={c.name}
          style={screenSized(x, y)}
          className={`landmark war-marker${c === active ? ' active' : ''}`}
          role="button"
          aria-label={c.name}
          onMouseEnter={(e) => onHover(c, e.clientX, e.clientY)}
          onMouseLeave={onLeave}
          onClick={(e) => {
            e.stopPropagation();
            const r = (e.currentTarget as SVGGElement).getBoundingClientRect();
            onPick(c, r.left + r.width / 2, r.top + r.height / 2);
          }}
        >
          <circle r={13} className="landmark-hit" />
          <g transform={`scale(${c.tier === 1 ? 0.8 : 0.66})`}><WarMedallion /></g>
        </g>
      ))}
    </g>
  );
}

/** Place a card beside the pointer, flipped above it near the bottom of the screen. */
function cardSpot(x: number, y: number, w: number, tall: number) {
  const width = Math.min(w, window.innerWidth - 24);
  const left = Math.max(12, Math.min(x + 16, window.innerWidth - width - 12));
  const above = y + tall > window.innerHeight - 120;
  return { width, left, above, top: above ? y - 16 : y + 16 };
}

const wikiLink = (title: string) => `https://en.wikipedia.org/wiki/${encodeURIComponent(title.replace(/ /g, '_'))}`;

/** A war's ledger: who fights whom, since when, and what it has cost so far. */
function WarCard({ c, x, y, pinned, onClose }: { c: Conflict; x: number; y: number; pinned: boolean; onClose: () => void }) {
  usePinRead(`war:${c.name}`, pinned);
  const { width, left, above, top } = cardSpot(x, y, 320, 300);
  return (
    <div className={`map-tooltip belt-card landmark-card ledger-card${above ? ' above' : ''}`} style={{ left, width, top }} role="dialog" aria-label={c.name}>
      <div className="belt-card-head">
        <strong><WarBadge size={18} />{c.name}</strong>
        {pinned && <button onClick={onClose} aria-label="Close">×</button>}
      </div>
      <span className="landmark-meta">Since {sinceLabel(c)} · {runningFor(c)}{c.roots ? ` · ${c.roots}` : ''}</span>
      {c.status && <span className="ledger-status">{c.status}</span>}
      <div className="ledger-sides">
        <span>{c.sides[0].join(', ')}</span>
        <em>against</em>
        <span>{c.sides[1].join(', ')}</span>
      </div>
      <dl className="ledger-toll">
        {c.toll.map(([k, v]) => (
          <div key={k}><dt>{k}</dt><dd>{v}</dd></div>
        ))}
      </dl>
      <p>{c.note}</p>
      <span className="ledger-foot">{c.where} · as of Dec 2026</span>
      {pinned && <a className="landmark-wiki" href={wikiLink(c.wiki)} target="_blank" rel="noreferrer">Wikipedia ›</a>}
    </div>
  );
}

/** A great battle's ledger, laid out like a Wikipedia battle box: the two sides in columns. */
function BattleLedgerTable({ b }: { b: NonNullable<Landmark['battle']> }) {
  const rows: [string, (s: (typeof b.sides)[number]) => string][] = [
    ['Commanders', (s) => s.leaders],
    ['Strength', (s) => s.strength],
    ['Losses', (s) => s.losses],
  ];
  return (
    <table className="battle-box">
      <thead>
        <tr>
          {b.sides.map((s, i) => (
            <th key={i} className={b.won === i ? 'won' : ''}>{s.who}</th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map(([label, get]) => (
          <Fragment key={label}>
            <tr className="battle-box-label"><td colSpan={2}>{label}</td></tr>
            <tr>{b.sides.map((s, i) => <td key={i}>{get(s)}</td>)}</tr>
          </Fragment>
        ))}
      </tbody>
    </table>
  );
}

/** A pilgrim road's story card, beside the pointer. */
function RoadCard({ p, x, y, pinned, onClose }: { p: Pilgrimage; x: number; y: number; pinned: boolean; onClose: () => void }) {
  usePinRead(`road:${p.name}`, pinned);
  const width = Math.min(290, window.innerWidth - 24);
  const left = Math.max(12, Math.min(x + 16, window.innerWidth - width - 12));
  const above = y + 220 > window.innerHeight - 120;
  return (
    <div className={`map-tooltip belt-card landmark-card${above ? ' above' : ''}`} style={{ left, width, top: above ? y - 16 : y + 16 }} role="dialog" aria-label={p.name}>
      <div className="belt-card-head">
        <strong><LandmarkBadge kind="holy" faith={p.faith} size={18} />{p.name}</strong>
        {pinned && <button onClick={onClose} aria-label="Close">×</button>}
      </div>
      <span className="landmark-meta">{pilgrimageLabel(p)} · {p.where}</span>
      <span className="landmark-meta">{p.length}{p.dates ? ` · ${p.dates}` : ''}</span>
      <p>{p.note}</p>
      {pinned && <a className="landmark-wiki" href={`https://en.wikipedia.org/wiki/${encodeURIComponent(p.wiki.replace(/ /g, '_'))}`} target="_blank" rel="noreferrer">Wikipedia ›</a>}
    </div>
  );
}

/** A landmark's story card, beside its pin. */
function LandmarkCard({ l, x, y, pinned, onClose }: { l: Landmark; x: number; y: number; pinned: boolean; onClose: () => void }) {
  usePinRead(pinKey(l), pinned);
  const kind = LANDMARK_LAYERS.find((k) => k.kind === l.kind);
  if (l.battle) return <BattleCard l={l} b={l.battle} x={x} y={y} pinned={pinned} onClose={onClose} />;
  const width = Math.min(290, window.innerWidth - 24);
  const left = Math.max(12, Math.min(x + 16, window.innerWidth - width - 12));
  const above = y + 220 > window.innerHeight - 120;
  return (
    <div className={`map-tooltip belt-card landmark-card${above ? ' above' : ''}`} style={{ left, width, top: above ? y - 16 : y + 16 }} role="dialog" aria-label={l.name}>
      <div className="belt-card-head">
        <strong><LandmarkBadge kind={l.kind} faith={l.faith} size={18} />{l.name}</strong>
        {pinned && <button onClick={onClose} aria-label="Close">×</button>}
      </div>
      <span className="landmark-meta">{kind?.category === 'faith' ? faithPinLabel(l) : kind?.one} · {l.where} · {l.dates ?? (/planned/.test(l.since) ? l.since.replace(' planned', ', planned') : `since ${l.since}`)}</span>
      <p>{l.note}</p>
      {pinned && <a className="landmark-wiki" href={`https://en.wikipedia.org/wiki/${encodeURIComponent(l.wiki.replace(/ /g, '_'))}`} target="_blank" rel="noreferrer">Wikipedia ›</a>}
    </div>
  );
}

/** A great battle's card: when and where, what war, who won, then the two-column battle box. */
function BattleCard({ l, b, x, y, pinned, onClose }: { l: Landmark; b: NonNullable<Landmark['battle']>; x: number; y: number; pinned: boolean; onClose: () => void }) {
  const { width, left, above, top } = cardSpot(x, y, 340, 340);
  return (
    <div className={`map-tooltip belt-card landmark-card ledger-card${above ? ' above' : ''}`} style={{ left, width, top }} role="dialog" aria-label={l.name}>
      <div className="belt-card-head">
        <strong><LandmarkBadge kind="battle" size={18} />{l.name}</strong>
        {pinned && <button onClick={onClose} aria-label="Close">×</button>}
      </div>
      <span className="landmark-meta">{l.dates} · {l.where}</span>
      <span className="landmark-meta">Part of the {b.war}</span>
      <span className="ledger-status battle-result">{b.result}</span>
      <BattleLedgerTable b={b} />
      <p>{l.note}</p>
      {pinned && <a className="landmark-wiki" href={wikiLink(l.wiki)} target="_blank" rel="noreferrer">Wikipedia ›</a>}
    </div>
  );
}

/** The star in a capital's seal */
const CAPITAL_STAR = 'M0.00,-2.90L0.75,-1.03L2.76,-0.90L1.21,0.39L1.70,2.35L0.00,1.28L-1.70,2.35L-1.21,0.39L-2.76,-0.90L-0.75,-1.03Z';

const Cities = memo(function Cities({ cities }: { cities: { c: City; x: number; y: number; side: LabelSide }[] }) {
  return (
    <g className="cities" pointerEvents="none">
      {cities.map(({ c, x, y, side }) => (
        <g key={c.n + c.x} style={screenSized(x, y)} className={c.c ? 'city capital' : 'city'}>
          <circle r={c.c ? 3.7 : 2.2} />
          {c.c && <path d={CAPITAL_STAR} />}
          <text x={LABEL_TEXT[side].x} y={LABEL_TEXT[side].y} textAnchor={LABEL_TEXT[side].anchor}>{c.n}</text>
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
    <svg className="paper-grain" viewBox={`0 0 ${WIDTH} ${FOOT}`} preserveAspectRatio={narrow ? 'xMidYMid slice' : 'xMidYMid meet'} aria-hidden>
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

// ── Energy layers ────────────────────────────────────────────────────────────

/** Nuclear share of electricity, in three washes of the nuclear violet, for the reactors layer's land. */
const NUCLEAR_STEPS = [
  { upTo: 20, colour: '#ddd0e6', label: 'under 20%' },
  { upTo: 50, colour: '#bfa6d2', label: '20–50%' },
  { upTo: 101, colour: '#9a78b8', label: 'over half' },
];

/** Land colour for the energy layers: the main power source, or how much power comes from the atom. */
function energyColour(mode: MapMode['id'], energy: EnergyData | null | undefined, iso3?: string) {
  const mix = iso3 ? energy?.mix.countries[iso3] : undefined;
  if (mode === 'powerMix') return mix ? mixSlices(mix)[0]?.colour ?? NO_DATA : NO_DATA;
  if (!mix || mix.nuclear < 0.5) return DENSITY_LAND;
  return NUCLEAR_STEPS.find((s) => mix.nuclear < s.upTo)!.colour;
}

/** A country's reactors, operating and building, and its nuclear share of electricity. */
function nuclearCount(energy: EnergyData, iso3: string) {
  let op = 0;
  let uc = 0;
  for (const s of energy.nuclear.sites) if (s.c === iso3) { op += s.op; uc += s.uc; }
  return { op, uc, share: energy.mix.countries[iso3]?.nuclear };
}

const pct = (v: number) => `${v < 10 ? v.toFixed(1) : Math.round(v)}%`;

/** Pie path of radius 1 from fraction a to b of the turn, clockwise from 12 o'clock. */
function arc(a: number, b: number) {
  if (b - a >= 0.9999) return 'M0,-1A1,1 0 1 1 0,1A1,1 0 1 1 0,-1Z';
  const pt = (f: number) => `${Math.sin(f * 2 * Math.PI).toFixed(4)},${(-Math.cos(f * 2 * Math.PI)).toFixed(4)}`;
  return `M0,0L${pt(a)}A1,1 0 ${b - a > 0.5 ? 1 : 0} 1 ${pt(b)}Z`;
}

/** The hovered country's electricity mix: a small pie and its five biggest sources. */
function MixGlance({ mix }: { mix: Mix }) {
  const slices = mixSlices(mix);
  const total = slices.reduce((a, s) => a + s.value, 0);
  const ends = slices.map((_, i) => slices.slice(0, i + 1).reduce((a, s) => a + s.value, 0) / total);
  const rest = slices.slice(5).reduce((a, s) => a + s.value, 0);
  return (
    <div className="glance-mix">
      <svg viewBox="-1.05 -1.05 2.1 2.1" aria-hidden>
        {slices.map((s, i) => <path key={s.id} d={arc(i ? ends[i - 1] : 0, ends[i])} fill={s.colour} />)}
      </svg>
      <div>
        <span className="glance-mix-title">Electricity, {mix.year}</span>
        <ul>
          {slices.slice(0, 5).map((s) => (
            <li key={s.id}><i style={{ background: s.colour }} />{s.label}<b>{pct(s.value)}</b></li>
          ))}
          {rest >= 0.5 && <li className="rest"><i />Others<b>{pct(rest)}</b></li>}
        </ul>
      </div>
    </div>
  );
}

/** A charted land shows its ledger's count, which is newer than the map's list of sites. */
function NuclearGlance({ op, uc, share, says }: { op: number; uc: number; share?: number; says?: string }) {
  return (
    <div className="glance-mode">
      <span>Nuclear reactors</span>
      <b>{says ?? `${op ? `${op} working` : 'None working'}${uc ? `, ${uc} being built` : ''}`}</b>
      {share !== undefined && share >= 0.5 && <small>{pct(share)} of its electricity</small>}
    </div>
  );
}

function MixLegend({ energy }: { energy: EnergyData }) {
  // Only sources that lead somewhere, so the key stays short
  const leaders = new Set(Object.values(energy.mix.countries).map((m) => mixSlices(m)[0]?.id));
  return (
    <>
      <div className="mode-legend swatches">
        {POWER_SOURCES.filter((s) => leaders.has(s.id)).map((s) => (
          <span key={s.id} className="swatch"><i style={{ background: s.colour }} />{s.label}</span>
        ))}
        <span className="no-data"><i style={{ background: NO_DATA }} /> no data</span>
      </div>
    </>
  );
}

const month = (ym: string) => {
  const [y, m] = ym.split('-').map(Number);
  return m ? `${new Date(y, m - 1).toLocaleString('en-GB', { month: 'long' })} ${y}` : ym;
};

function ReactorLegend({ energy }: { energy: EnergyData }) {
  const op = energy.nuclear.sites.reduce((a, s) => a + s.op, 0);
  const uc = energy.nuclear.sites.reduce((a, s) => a + s.uc, 0);
  return (
    <>
      <div className="mode-legend swatches">
        <span className="swatch"><svg viewBox="-8 -8 16 16" className="site-key"><circle r="5" className="site-op" /></svg>{op} reactors working</span>
        <span className="swatch"><svg viewBox="-8 -8 16 16" className="site-key"><circle r="5" className="site-uc-under" /><circle r="5" className="site-uc" /></svg>{uc} being built</span>
        <span className="legend-gap">Nuclear share of power:</span>
        {NUCLEAR_STEPS.map((s) => <span key={s.label} className="swatch"><i style={{ background: s.colour }} />{s.label}</span>)}
      </div>
      <a className="layer-source" href={energy.nuclear.source.url} target="_blank" rel="noreferrer">
        Reactors as of {month(energy.nuclear.asOf)}: {sourceTitle(energy.nuclear.source.name)}
      </a>
    </>
  );
}

type PlacedSite = { s: NuclearSite; x: number; y: number };

/**
 * Nuclear sites as engraved seals: a solid gold disc for reactors at work (bigger with more units),
 * a dashed ring for those being built. Sizes stay constant on screen whatever the zoom.
 */
const NuclearSites = memo(function NuclearSites({ sites, onPick }: { sites: PlacedSite[]; onPick: (s: NuclearSite | null, x: number, y: number, pressed: boolean) => void }) {
  return (
    <g className="nuclear-sites">
      {sites.map(({ s, x, y }) => {
        const r = 1.9 + Math.sqrt(s.op + s.uc) * 1.15;
        return (
          <g
            key={s.c + s.n}
            style={screenSized(x, y)}
            className="site"
            // Hover is for a mouse only; a tap opens the card through the click below and keeps it open
            onPointerEnter={(e) => e.pointerType === 'mouse' && onPick(s, e.clientX, e.clientY, false)}
            onPointerLeave={(e) => e.pointerType === 'mouse' && onPick(null, 0, 0, false)}
            onClick={(e) => { e.stopPropagation(); onPick(s, e.clientX, e.clientY, true); }}
            role="button"
            aria-label={s.n}
          >
            <circle r={r + 5} className="site-hit" />
            {s.uc > 0 && <><circle r={s.op ? r + 2.2 : r + 0.6} className="site-uc-under" /><circle r={s.op ? r + 2.2 : r + 0.6} className="site-uc" /></>}
            {s.op > 0 && <circle r={r} className="site-op" />}
            {s.op > 0 && r > 3 && <circle r={0.9} className="site-core" />}
          </g>
        );
      })}
    </g>
  );
});

function SiteCard({ s, x, y, pressed, onClose }: PlacedSite & { pressed: boolean; onClose: () => void }) {
  usePinRead(`reactor:${s.c}:${s.n}`, pressed);
  const left = Math.max(12, Math.min(x + 14, window.innerWidth - 252));
  const top = y + 150 > window.innerHeight ? y - 14 : y + 14;
  const gw = (mw: number) => (mw >= 1000 ? `${(mw / 1000).toFixed(1)} GW` : `${mw} MW`);
  return (
    <div className={`map-tooltip site-card${top < y ? ' above' : ''}`} style={{ left, top }} role="dialog" aria-label={s.n}>
      <div className="belt-card-head">
        <strong>{s.n}</strong>
        <button onClick={onClose} aria-label="Close">×</button>
      </div>
      {s.op > 0 && <p><b>{s.op}</b> {s.op === 1 ? 'reactor' : 'reactors'} working{s.mw > 0 && `, ${gw(s.mw)}`}</p>}
      {s.uc > 0 && <p><b>{s.uc}</b> being built{s.ucmw > 0 && `, ${gw(s.ucmw)}`}</p>}
    </div>
  );
}
