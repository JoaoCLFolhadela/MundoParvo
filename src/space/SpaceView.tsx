import { Suspense, lazy, useCallback, useEffect, useRef, useState, type RefObject } from 'react';
import { Ascent } from './Ascent';
import { STEPS } from './ascent';
import { makeBalls } from './ball';
import { EARTH, WORLDS, isEarth, moonOf, type Focus } from './bodies';
import { writeSpaceLink, type SpacePlace } from './link';
import { makeClouds, ramp, seeded } from './clouds';
import { FAMOUS } from './craft';
import { Layers, type LayersHandle } from './layers/Layers';
import { OPENS, makeCosmos, sizeAt } from './cosmos';
import { FAR, FULL, SWAP, type Flight } from './flight';
import { HOLE, LENS, makeGalaxy } from './galaxy3d';
import { GalaxyCamera } from './galaxyCamera';
import { makeGlobe } from './globe';
import { LEVELS, PLANETS, moonAngle, type Card, type Level } from './levels';
import { focalOf, makeLight } from './light';
import { FlatMap } from './FlatMap';
import { createPortal } from 'react-dom';
import { SearchBox } from '../components/SearchBox';
import { FINDS, needs, reached, searchSpace, type Find } from './search';
import { onPhone } from './onPhone';
import type { Landing } from './Swallowed';
import { drawStars, makeOrbits } from './orbits';
import { Catch } from '../components/Catch';
import { explorer } from '../hooks/useExplorer';
import { POINTS } from '../data/ranks';
import { THING_IDS, WORLD_IDS } from '../data/spaceFinds';
import { STATIONS } from './stations';
import './space.css';
import './menus.css';

// The long ledgers come only when one is opened
const WorldLedger = lazy(() => import('./ledger/WorldLedger'));
// The models and their 3D library come only when one is visited
const loadStation = () => import('./IssStation');
const IssStation = lazy(loadStation);
const CraftStation = lazy(() => import('./CraftStation'));
const loadRover = () => import('./rover/RoverStation');
const RoverStation = lazy(loadRover);
const loadIcarus = () => import('./Icarus');
const Icarus = lazy(loadIcarus);
/** How long the fall into the Sun lasts */
const BURN_MS = 10_600;
const Swallowed = lazy(() => import('./Swallowed'));
// The ending, fetched once the oldest light is in sight
const loadEclipse = () => import('./Eclipse');
const Eclipse = lazy(loadEclipse);
/** The worlds that have a ledger so far */
const LEDGERS = new Set(['sun', 'mercury', 'venus', 'earth', 'moon', 'mars', 'jupiter', 'saturn', 'uranus', 'neptune',
  'io', 'europa', 'ganymede', 'callisto', 'enceladus', 'titan', 'triton']);
// A place added out here but not to the list would earn nothing
if (import.meta.env.DEV) {
  const listed = new Set([...WORLD_IDS, ...THING_IDS, 'earth', 'milky-way']);
  const cards = [...LEVELS.flatMap((l) => l.places), ...FAMOUS, ...Object.values(WORLDS).flatMap((w) => [...w.moons, ...w.probes, ...w.sites, ...w.moons.flatMap((m) => m.sites ?? [])])];
  for (const c of cards) if (!listed.has(c.id)) console.warn(`Missing from data/spaceFinds.ts: ${c.id}`);
}
/** Counts something found out here; true the first time */
const found = (kind: 'view' | 'thing' | 'world', id: string | number) => explorer.recordFound(`${kind}:${id}`);
/** How many times closer the close-up, the planet with its moons and the Solar System can be looked at */
const CLOSEST = [2.5, 2.5, 4].map(Math.log);
/** And the Sun, down to its boiling surface */
const SUN_CLOSEST = Math.log(9);

export interface SpaceViewProps {
  flight: Flight;
  /** The map's drawing, to lay the flat Earth exactly over it */
  mapRef: RefObject<SVGGElement | null>;
  /** The longitude in the middle of the flat map */
  mapCentre: number;
  /** The flat map was showing its night lights as we left */
  night: boolean;
  /** The view to open on, after a refresh */
  start: SpacePlace | null;
  onAway: (away: boolean) => void;
  /** The Earth is reached: from here on, the way back leads to a map with its night lights on */
  onArrived: () => void;
  onHome: () => void;
  /** Thrown out of the black hole, over this place */
  onThrown: (to: Landing) => void;
}

/** From here on the craft and buttons are up */
const THERE = 0.94;
const DEG = Math.PI / 180;
/** How long the fall through the black hole takes to go dark */
const FALL_MS = 4200;
const HOME_TILT = 20 * DEG;
/** Where the ending's Earth sets us down: the middle of its face. No name, so the map doesn't announce a landing */
const HOME: Landing = { name: '', lon: 12, lat: 40 };
const smooth = (t: number) => t * t * (3 - 2 * t);
/** What can be pressed at each stop; the Earth's own are the spacecraft around it */
const PLACES: Card[][] = LEVELS.map((l, i) => (i === 0 ? FAMOUS : i === 2 ? [...PLANETS, ...l.places] : l.places));
const NONE: Card[] = [];
const SUN = LEVELS[2].places[0];
function placesAt(level: number, focus: Focus): Card[] {
  if (level > 1 || (!level && isEarth(focus))) return PLACES[level];
  const world = WORLDS[focus.planet];
  return level ? [...world.moons, ...world.probes] : (moonOf(focus) ?? world).sites ?? NONE;
}
/** The name, line and card of a stop */
function stopAt(level: number, focus: Focus): Pick<Level, 'title' | 'line' | 'card'> {
  if (level > 1 || (focus.planet === 'earth' && (level || !focus.moon))) return LEVELS[level];
  const card = (!level && moonOf(focus)) || PLANETS.find((p) => p.id === focus.planet) || SUN;
  return { title: card.name, line: level ? WORLDS[focus.planet].line : placesAt(0, focus).length ? 'Where we have landed' : 'Drag to look around', card };
}

/** The day sky at the top of the clouds, darkening into space */
function skyAt(dark: number) {
  const mix = (a: number, b: number) => Math.round(a + (b - a) * dark);
  return `rgb(${mix(79, 4)},${mix(147, 6)},${mix(220, 13)})`;
}

export default function SpaceView({ flight, mapRef, mapCentre, night, start, onAway, onArrived, onHome, onThrown }: SpaceViewProps) {
  // The map changes its layer while we are away: only the one we left matters here
  const [mapNight] = useState(night);
  const [from] = useState(start);
  const root = useRef<HTMLDivElement>(null);
  const bar = useRef<HTMLDivElement>(null);
  const labels = useRef(new Map<string, HTMLButtonElement>());
  const [arrived, setArrived] = useState(false);
  /** Which stop we are at or nearest to, and whether we rest there */
  const [level, setLevel] = useState(0);
  const [resting, setResting] = useState(true);
  /** The planet or moon the first two stops are at */
  const [focus, setFocus] = useState(EARTH);
  const [picked, setPicked] = useState<string | null>(null);
  /** The world whose ledger is open */
  const [ledger, setLedger] = useState<string | null>(null);
  const closeLedger = useCallback(() => setLedger(null), []);
  /** Up close at the space station or another spacecraft (see stations.ts) */
  const [station, setStation] = useState<string | null>(null);
  /** The black hole has taken us */
  const [swallowed, setSwallowed] = useState(false);
  const leaveStation = useCallback(() => setStation(null), []);
  /** Flown too close to the Sun */
  const [burning, setBurning] = useState(false);
  // Fetched once we are at the Sun, so that the fall never waits for its wings
  useEffect(() => { if (focus.planet === 'sun') loadIcarus().then((m) => m.preload(), () => {}); }, [focus]);
  /** Falling into it all the while, until the flash */
  const plunging = useRef(false);
  /** The film of Icarus is over all of it, so nothing here needs drawing */
  const covered = useRef(false);
  const cover = useCallback(() => { covered.current = true; }, []);
  const throwBack = useCallback(() => {
    plunging.current = false;
    explorer.recordFound('icarus');
    flight.go(1);
  }, [flight]);
  const cooled = useCallback(() => setBurning(false), []);
  /** Past the oldest light */
  const [eclipse, setEclipse] = useState(false);
  /** What reaching it has just earned: nothing after the first time */
  const [bonus, setBonus] = useState(0);
  /** Nothing closer to see here */
  const [closest, setClosest] = useState(false);
  /** The planet or moon that was pressed, on the way there */
  const wish = useRef<Focus | null>(null);
  /** And its name, to open what it has once we arrive */
  const asked = useRef<string | null>(null);
  /** A tap on the planet in the middle */
  const tapBall = useRef(() => {});
  /** Flies to a place in our galaxy */
  const glideTo = useRef<(id: 'sgr' | 'here') => void>(() => {});

  /** Searched for, and not yet arrived at */
  const [errand, setErrand] = useState<Find | null>(null);
  /** A landing place the world is turning to show */
  const seek = useRef<string | null>(null);
  const layers = useRef<LayersHandle>(null);
  /** The discovery the climb to the Earth has just passed, and the one being read */
  const [passing, setPassing] = useState(-1);
  const [step, setStep] = useState<number | null>(null);
  const openStep = useCallback((i: number | null) => {
    if (i !== null) setPicked(null);
    setStep(i);
  }, []);

  // The drawing loop reads these without restarting
  const live = useRef({ picked, ledger, station, step, onAway, onArrived, onHome });
  useEffect(() => {
    live.current = { picked, ledger, station, step, onAway, onArrived, onHome };
  });

  useEffect(() => {
    const box = root.current!;
    const layer = (name: string) => {
      const c = document.createElement('canvas');
      c.className = `space-layer ${name}`;
      box.prepend(c);
      return c;
    };
    // Stacked from the top down, since each goes in first
    const cloudsAt = layer('space-clouds');
    const orbitsAt = layer('space-orbits');
    const globeAt = layer('space-globe');
    const ballsAt = layer('space-balls');
    const lightAt = layer('space-light');
    const cosmosAt = layer('space-cosmos');
    // Under the rest of the cosmos, so that the Sun and its planets stay on top of it
    const galaxyAt = layer('space-galaxy');
    const starsAt = layer('space-stars');
    const clouds = makeClouds(cloudsAt);
    const orbits = makeOrbits(orbitsAt);
    const cosmos = makeCosmos(cosmosAt);
    /** Our galaxy in 3D, made on the way there. Null if this device can't, and cosmos draws it flat instead */
    let galaxy: ReturnType<typeof makeGalaxy> | undefined;
    const camera = new GalaxyCamera();
    /** When the black hole took us */
    let fell = 0;
    /** The ending is up, or has been fetched */
    let ending = false;
    let fetched = false;
    /** Planets and moons up close. Null if this device can't draw them */
    let balls: ReturnType<typeof makeBalls> | undefined;
    let at = EARTH;
    /** The stop we last came to rest at. Only from there does a zoom choose where it goes: passing by, it is always towards the Earth */
    let rested: number | null = null;
    let quiet = 0;
    /** How far out we were when the zoom chose a planet or moon, until we rest there */
    let chosen: number | null = null;
    let spots = new Map<string, { x: number; y: number; hidden: boolean; gap?: number }>();
    /** Seconds that the planets have been turning, which waits while a card is open */
    let turning = 0;
    /** The oldest light, made on the way there. Null if this device can't draw it */
    let light: ReturnType<typeof makeLight> | undefined;
    let globe: Awaited<ReturnType<typeof makeGlobe>> | null = null;

    let w = 0;
    let h = 0;
    let radius = 0;
    let midY = 0;
    let middle = 0;
    /** How far the Earth has moved up to make room for a card (phones) */
    let lift = 0;
    let gone = false;
    const atlas = mapRef.current?.closest<HTMLElement>('.map-box');
    let flat = { x: 0, y: 0, half: 0 };
    /** What was last told to the app */
    let away = false;
    let there = false;
    let raf = 0;
    let met = -1;
    /** Where the zoom was when a discovery's card opened: zooming on puts it away */
    let readingAt: number | null = null;
    /** How long we have been falling into the Sun, 0–1 */
    let plunge = 0;
    let last = 0;
    let wind = 0;
    let seconds = 0;
    let spin = 0;
    /** How far the night lights have come on, 0–1 */
    let dusk = mapNight ? 1 : 0;
    /** How strongly each look of the Earth shows, each 0–1 */
    const paints = { natural: 0, clouds: 0, daynight: 0, seasons: 0 };
    /** How far the Earth is drawn back, as last drawn (1 not at all) */
    let drawnBack = 1;
    /** The map below has its night lights on: always, once we have been out here */
    let lamplit = mapNight;
    let turn = 10 * DEG;
    let tilt = HOME_TILT;
    /** Half the width of a level drawn as a disc, and as a ball */
    let disc = 0;
    let ball = 0;
    let yaw = 0.5;
    let pitch = 0;
    /** Near a planet we look at its moons more from the side */
    let nearPitch = 20 * DEG;
    /** Where we look, up or down, from inside the oldest light */
    let lookUp = 0;
    /** How far there still is to swing round, on the way to our Moon */
    let swing = 0;
    let stop = 0;
    let rests = true;
    let full = false;
    /** Each name's width, and the side of its place it is on */
    const widths: Record<string, number> = {};
    const sides: Record<string, number> = {};
    let drag: { id: number; x: number; y: number; moved: number } | null = null;

    const resize = () => {
      w = box.clientWidth;
      h = box.clientHeight;
      // Room for the highest orbit, and for the buttons underneath
      // (a phone on its side has them in the corner instead)
      const foot = h < 450 ? 10 : 30;
      middle = h / 2 - foot;
      radius = Math.min(w * 0.335, (h - foot * 4.5) * 0.345);
      ball = Math.min(w * 0.45, (h - foot * 5) * 0.5);
      disc = Math.min(w * 0.45, ball * 1.32);
      // Tall screens look down more steeply, which fills them better
      pitch ||= (w < h ? 62 : 46) * DEG;
      clouds.resize(w, h);
      cosmos.resize(w, h);
      light?.resize(w, h);
      balls?.resize(w, h);
      galaxy?.resize(w, h);
      orbits.resize(w, h);
      globe?.resize(w, h);
      drawStars(starsAt, w, h, seeded(17));
      if (atlas) atlas.style.transform = '';
      flat = flatMap();
    };
    makeGlobe(globeAt, radius * Math.min(2, window.devicePixelRatio || 1) * 2 * Math.PI > 2300, mapCentre, (p) => { flight.loaded = p; }).then((made) => {
      if (gone) return made.dispose();
      globe = made;
      globe.resize(w, h);
      flight.ready = true;
    }, (e: unknown) => {
      console.warn('Space could not be drawn', e);
      if (!gone) flight.abort();
    });
    const lost = () => { if (!gone) flight.abort(); };
    globeAt.addEventListener('webglcontextlost', lost);

    /** The flat map on screen: its middle, and half the width of the world */
    const flatMap = () => {
      const m = mapRef.current?.getScreenCTM();
      if (!m) return { x: 0, y: 0, half: w / 2 };
      const at = box.getBoundingClientRect();
      return { x: m.a * 500 + m.e - at.left - w / 2, y: m.d * 260 + m.f - at.top - h / 2, half: m.a * 460 };
    };

    const sizes = new ResizeObserver(resize);
    sizes.observe(box);
    resize();

    /** Which of the places on screen the zoom is aimed at: the one with its card open, or the one under the fingers */
    const aimedAt = (ids: string[], reach = 70) => {
      const open = live.current.picked;
      if (open && ids.includes(open)) return open;
      if (!flight.pointer) return null;
      const edge = box.getBoundingClientRect();
      let best: string | null = null;
      let least = reach;
      for (const id of ids) {
        const s = spots.get(id);
        if (!s || s.hidden) continue;
        const d = Math.hypot(s.x - flight.pointer.x + edge.left, s.y - flight.pointer.y + edge.top) - (s.gap ?? 0);
        if (d < least) [best, least] = [id, d];
      }
      return best;
    };
    /** Whether a point of the screen lies on the planet in the middle, seen with its moons */
    const onPlanet = (p: { x: number; y: number }) => {
      const edge = box.getBoundingClientRect();
      return Math.hypot(p.x - edge.left - w / 2, p.y - edge.top - midY) < Math.max(22, WORLDS[at.planet].r * disc * flight.magnified * drawnBack);
    };
    flight.room = (stop) => {
      // Zooming at another planet or a moon goes there; anywhere else looks closer first
      // The Sun takes up the middle, so a zoom must be right on it, or nobody could look closer there
      if (stop === 2 && (aimedAt(PLANETS.map((p) => p.id), 16) || aimedAt(['sun'], 0))) return 0;
      if (stop === 1 && aimedAt(WORLDS[at.planet].moons.map((m) => m.id), 16) && !(flight.pointer && onPlanet(flight.pointer))) return 0;
      if (!stop && at.planet === 'sun') return SUN_CLOSEST;
      if (stop < 3) return CLOSEST[stop];
      return galaxy ? camera.limit : 0;
    };
    // At the galaxy the zoom roams freely. Only close to the Sun, and aimed at it, does it lead on to the planets
    const onScreen = () => {
      const edge = box.getBoundingClientRect();
      return flight.pointer ? { x: flight.pointer.x - edge.left, y: flight.pointer.y - edge.top } : { x: w / 2, y: midY };
    };
    flight.homeward = () => {
      if (!galaxy) return true;
      const sun = spots.get('here');
      const p = onScreen();
      return stop === 3 && !!sun && camera.bySun(flight.closeness.goal) && Math.hypot(sun.x - p.x, sun.y - p.y) < 80;
    };
    flight.burn = () => {
      // On past Mars at its closest, while the landing place faces us: down to the rover
      const rover = at.planet === 'mars' && spots.get('perseverance');
      if (rover && !rover.hidden) {
        setPicked(null);
        setStation('perseverance');
        return true;
      }
      if (at.planet !== 'sun') return false;
      setBurning(true);
      setPicked(null);
      setLedger(null);
      plunging.current = true;
      covered.current = false;
      return true;
    };
    flight.onZoom = (was, now) => {
      const p = onScreen();
      camera.zoomed(was, now, p.x, p.y);
    };
    flight.onTake = () => camera.hold();
    flight.onSteer = () => {
      seek.current = null;
      setErrand(null);
    };
    flight.onSlide = (x, y, dx, dy) => {
      const edge = box.getBoundingClientRect();
      camera.slide(x - edge.left, y - edge.top, dx, dy, flight.closeness.goal);
    };
    glideTo.current = (id) => { if (galaxy) flight.glide(camera.glide(id)); };
    flight.dive = (x, y) => {
      const id = aimedAt([...FAMOUS.map((c) => c.id), 'perseverance'].filter((c) => STATIONS.has(c)), 56);
      if (stop !== 0 || !id) return false;
      const s = spots.get(id)!;
      const edge = box.getBoundingClientRect();
      if (Math.hypot(s.x - x + edge.left, s.y - y + edge.top) > 56) return false;
      setPicked(null);
      setStation(id);
      return true;
    };
    const turnTo = ({ planet, moon }: Focus, deep: number) => {
      if (planet === at.planet && moon === at.moon) return;
      const left = at.moon;
      at = { planet, moon };
      // The picture turns under the fingers from here, so the choice stands until we rest again
      chosen = isEarth(at) ? null : deep;
      quiet = 0;
      flight.grounded = isEarth(at);
      setFocus(at);
      // To the Moon we come round to the side it always turns to us, where people landed
      if (moon === 'moon' || left === 'moon') {
        // And back out, to where the Moon stands beside the Earth and not behind it
        swing = ((moon ? 65 : 155) * DEG - moonAngle(Date.now()) - yaw) % (2 * Math.PI);
        if (Math.abs(swing) > Math.PI) swing -= Math.sign(swing) * 2 * Math.PI;
      }
      balls?.load(moonOf(at) ?? WORLDS[planet]);
    };
    /** Decides what lies below, while we are far enough out for it not to show */
    const choose = () => {
      const deep = flight.t - 1;
      // Pressed: that settles it
      if (wish.current) {
        turnTo(wish.current, deep);
        wish.current = null;
        return;
      }
      let { planet, moon } = at;
      const home = flight.heading === 'home';
      // Resting at a stop, or only just setting off from it
      const from = (stop: number) => !home && chosen === null && rested === stop && Math.abs(deep - stop) < 0.06;
      // Changed our mind and going back out
      if (chosen !== null && (home || deep > chosen + 0.03)) chosen = null;
      if (deep >= 1.995 && chosen === null) planet = 'earth';
      if (from(2)) planet = aimedAt(PLANETS.map((p) => p.id)) ?? aimedAt(['sun'], 0) ?? 'earth';
      if (deep >= 0.995 && chosen === null && (planet === 'earth' || !home)) moon = null;
      if (from(1)) {
        // Aimed at the planet itself, even if a moon is passing by
        const middle = flight.pointer && !live.current.picked && onPlanet(flight.pointer);
        moon = middle ? null : aimedAt(WORLDS[planet].moons.map((m) => m.id));
      }
      turnTo({ planet, moon }, deep);
    };

    if (from) wish.current = { planet: from.planet, moon: from.moon };

    const frame = (now: number) => {
      // Asked for first, so that an error while drawing one frame can never freeze the view and its buttons
      raf = requestAnimationFrame(frame);
      const dt = Math.min(50, last ? now - last : 16);
      last = now;
      choose();
      const reading = live.current.step !== null;
      flight.reading = reading;
      flight.linger = STEPS.filter((s) => !explorer.foundSoFar().includes(`step:${s.id}`)).map((s) => s.at);
      flight.tick(dt);
      if (!reading) readingAt = null;
      else if (Math.abs(flight.goal - (readingAt ??= flight.goal)) > 0.07) setStep(null);
      // On the way out only: coming home nobody is stopped
      const climbing = flight.grounded && flight.heading !== 'home' && flight.t < THERE;
      const passed = climbing ? STEPS.filter((s) => flight.t >= s.at).length - 1 : -1;
      if (passed !== met) setPassing((met = passed));
      if (flight.eclipsed !== ending) {
        setEclipse((ending = flight.eclipsed));
        if (ending) setBonus(explorer.recordFound('ending') ? POINTS.ending : 0);
      }
      // Behind the ending nothing needs drawing
      if (ending && box.dataset.past === 'dark') return;
      if (plunging.current && covered.current) return;
      if (flight.past > 0) box.dataset.past = ending ? 'dark' : '';
      else delete box.dataset.past;
      if (galaxy && !flight.swallowed && stop === 3 && camera.fallen(flight.closeness.now)) flight.swallowed = true;
      if (flight.swallowed && !fell) {
        fell = now;
        setSwallowed(true);
        explorer.recordFound('fall');
      }
      const t = flight.t;
      // Seen all the way out: that opens the higher ranks
      if (t > FAR - 0.05) explorer.recordSpace();
      if (!flight.active) return live.current.onHome();
      if (!flight.still) {
        wind += dt;
        // The station waits where we left it
        if (!live.current.station) seconds += dt / 1000;
        // The Earth goes on turning beside its own ledger
        const reading = live.current.ledger && live.current.ledger !== 'earth';
        if (t > THERE && !drag && !live.current.picked && !reading && !live.current.station) {
          if (t < 3) spin += dt * 0.00004;
          turning += dt / 1000;
          if (t > 1.5 || !flight.grounded) yaw += dt * 0.00002;
        }
      }

      const swung = swing * (flight.still ? 1 : 1 - Math.exp(-dt / 450));
      yaw += swung;
      swing -= swung;

      const nowAway = t > SWAP;
      if (nowAway !== away) live.current.onAway((away = nowAway));
      const nowThere = t > THERE;
      if (nowThere !== there) {
        there = nowThere;
        setArrived(there);
        if (there) {
          lamplit = true;
          live.current.onArrived();
        }
        if (!there) { setPicked(null); if (flight.heading === 'home') setStep(null); setLedger(null); setStation(null); }
      }
      const deep = Math.max(0, t - 1);
      if (t >= 1) cosmos.prepare();
      if (Math.round(deep) !== stop) {
        stop = Math.round(deep);
        setLevel(stop);
        setPicked(null);
        setStep(null);
        setLedger(null);
        setStation(null);
      }
      if (Math.abs(deep - (rested ?? deep)) > 0.5) rested = null;
      const nowRests = Math.abs(deep - stop) < 0.05;
      quiet = nowRests ? quiet + dt : 0;
      if (quiet > 200) {
        rested = stop;
        chosen = null;
      }
      if (nowRests !== rests) setResting((rests = nowRests));
      if (flight.closest !== full) setClosest((full = flight.closest));
      // Under the flash we are let go of at once
      plunge = plunging.current ? plunge + (flight.still ? 0 : dt / BURN_MS) : 0;
      const lens = flight.magnified * (1 + 1.6 * plunge ** 2);

      if (galaxy === undefined && deep > 1.4) {
        galaxy = makeGalaxy(galaxyAt, false);
        galaxy?.resize(w, h);
      }
      if (galaxy?.lost) galaxy = null;
      // A little of it is made each frame on the way
      if (galaxy && deep > 1.4 && !galaxy.step() && deep > 2.3) while (!galaxy.step());
      // There the galaxy can be seen from its side and from below, but nothing else can
      if (Math.abs(deep - 3) > 0.4 && pitch < 0.15) pitch += (0.15 - pitch) * (1 - Math.exp(-dt / 160));

      const unit = disc + (ball - disc) * smooth(ramp(4, 5, deep));
      const tall = deep < 0.5 ? radius * 1.42 : deep > 5.5 ? unit * 0.6 : unit * 0.9;
      const room = (live.current.picked || layers.current?.open) && w <= 700 ? Math.max(0, middle - 70 - tall) : 0;
      lift += (room - lift) * (flight.still ? 1 : 1 - Math.exp(-dt / 160));
      midY = middle - lift;

      orbitsAt.style.visibility = away && deep < 0.4 && flight.grounded ? 'visible' : 'hidden';
      const globeOn = away && deep < 2.62;
      const beyond = deep > 0 || !flight.grounded;
      globeAt.style.visibility = globeOn ? 'visible' : 'hidden';
      cosmosAt.style.visibility = beyond ? 'visible' : 'hidden';
      ballsAt.style.visibility = beyond && deep < 2.62 ? 'visible' : 'hidden';
      lightAt.style.visibility = deep > 5.1 ? 'visible' : 'hidden';
      box.style.backgroundColor = away ? skyAt(ramp(0.48, 0.68, t)) : 'transparent';
      // Everything draws back the whole way: the map under the clouds, then the Earth and the stars
      if (atlas && !away) atlas.style.transform = `scale(${1 - 0.14 * ramp(0, SWAP, t)})`;
      starsAt.style.transform = `scale(${1.45 - 0.3 * ramp(SWAP, 1, t) - 0.15 * ramp(1, 4, t)})`;
      // Beyond our galaxy there are no stars left to pass
      starsAt.style.opacity = String(ramp(0.54, 0.74, t) * (1 - ramp(2.5, 3.6, deep)));
      clouds.draw(t, wind);
      if (bar.current) {
        const show = t < FULL + 0.05 && flight.heading !== 'home';
        bar.current.style.opacity = show ? String(Math.min(ramp(0, 0.03, t), 1 - ramp(FULL, FULL + 0.05, t))) : '0';
        const full = flight.bar;
        bar.current.setAttribute('aria-valuenow', String(Math.round(full * 100)));
        bar.current.style.setProperty('--full', String(full));
      }

      spots = new Map();
      let earth: ReturnType<typeof cosmos.draw>['earth'] = { x: w / 2, y: midY, size: 1, shown: 1, under: false };
      // The camera draws back for wide layers, while we are by the Earth or seeing it with its Moon
      const byEarth = flight.grounded && deep < 1.6;
      const [close, wide] = (byEarth && layers.current?.fit(dt, w, h, radius, flight.still)) || [1, 1];
      const together = smooth(ramp(0, 1, deep));
      const fit = byEarth ? (close ** (1 - together) * wide ** together) ** (1 - ramp(1.2, 1.6, deep)) : 1;
      drawnBack = fit;
      if (balls === undefined && t >= 1) {
        balls = makeBalls(ballsAt);
        balls?.resize(w, h);
        balls?.load(WORLDS.earth.moons[0]);
        // Somewhere else already, if we came straight here
        if (!isEarth(at)) balls?.load(moonOf(at) ?? WORLDS[at.planet]);
      }
      if (deep < 2.02 || deep > 3.98) camera.reset();
      camera.frame(w, h, midY, disc, yaw, pitch);
      camera.tick(dt, flight.still);
      if (beyond) {
        const drawn = cosmos.draw({
          w, h, x: w / 2, y: midY, unit: unit * lens, earth: radius * lens, lens, deep, yaw, pitch: nearPitch + (pitch - nearPitch) * smooth(ramp(1, 2, deep)), focus: at, seconds: turning,
          solid: !!galaxy, pan: camera.at, moonSize: Math.sqrt(fit), seek: seek.current,
        });
        ({ spots, earth } = drawn);
        // Round to face the place searched for
        if (drawn.face) {
          const [to, up] = drawn.face;
          const by = Math.atan2(Math.sin(to - yaw), Math.cos(to - yaw));
          const rise = Math.max(-1.4, Math.min(1.4, up)) - nearPitch;
          swing = by;
          nearPitch += rise * (flight.still ? 1 : 1 - Math.exp(-dt / 450));
          if (Math.abs(by) < 0.02 && Math.abs(rise) < 0.02) seek.current = null;
        }
        if (deep < 2.62) balls?.draw(drawn.shapes, seconds);
        const g = drawn.galaxy;
        galaxyAt.style.visibility = g && g.shown > 0 ? 'visible' : 'hidden';
        if (galaxy && g && g.shown > 0) {
          galaxyAt.style.opacity = String(g.shown);
          const gone = fell ? (now - fell) / FALL_MS : 0;
          // Going in: the last stretch to the edge of the hole
          const size = g.size * (1 + 2 * smooth(ramp(0, 0.2, gone)));
          if (gone < 0.2) galaxy.draw({ at: g.at, far: h / 2 / LENS / size, yaw, pitch, shift: deep > 3 ? [g.x - w / 2, g.y - h / 2] : [0, midY - h / 2] }, seconds);
          if (fell) galaxy.plunge(flight.still ? 1 : gone, (midY - h / 2) * (1 - ramp(0, 0.3, gone)));
          if (stop === 3 && Math.abs(deep - 3) < 0.05) {
            for (const p of LEVELS[3].places) {
              const at = camera.spot(p.at, g.size);
              // The black hole's name makes way for the thing itself
              spots.set(p.id, { x: at?.x ?? 0, y: at?.y ?? 0, hidden: !at || !!fell || (p.id === 'sgr' && 11 * HOLE * g.size > 16) });
            }
          }
        }
      } else galaxyAt.style.visibility = 'hidden';
      globeAt.style.opacity = String(earth.shown);
      // The Moon passes in front of the Earth: moved over it in the page, since a z-index would cover the names too
      if (earth.under !== (ballsAt.previousSibling === globeAt)) globeAt[earth.under ? 'after' : 'before'](ballsAt);
      if (light === undefined && ((stop >= 3 && rests) || deep > 4.3)) {
        light = makeLight(lightAt, w > 700);
        light?.resize(w, h);
      }
      if (!fetched && deep > 5.9) {
        fetched = true;
        loadEclipse().then((m) => m.preload(), () => { fetched = false; });
      }
      if (light && deep > 5.1) {
        const through = smooth(ramp(5 + OPENS + 0.02, 5.99, deep));
        const small = unit * sizeAt(6, deep);
        light.draw({
          // The ball grows past the corners of the screen, and by then we are looking round from inside it
          x: 0, y: midY - h / 2, radius: small + (Math.hypot(w, h) * 0.75 - small) * through ** 2,
          inside: smooth(ramp(0.45, 1, through)), solid: smooth(ramp(5.3, 5.68, deep)), shown: smooth(ramp(5.1, 5.4, deep)) * (1 - flight.past),
          turn: yaw, tilt: 0.4 - pitch * 0.2, lookUp, away: flight.past,
        });
      }

      if (globe && globeOn && earth.shown > 0) {
        // The map is already bending when the white lifts, so the sky never clears on a map that just sits there
        const fold = 1 - (1 - ramp(0.44, 0.9, t)) ** 1.4;
        // Out of the clouds the Earth fills the view, then keeps shrinking for as long as you zoom out
        const size = (1 + 0.7 * (1 - ramp(SWAP, 0.98, t)) ** 2) * earth.size * fit * lens;
        const look = layers.current?.look ?? (mapNight ? 'night' : null);
        const lamps = look === 'night';
        for (const id of ['natural', 'clouds', 'daynight', 'seasons'] as const) {
          // With no look picked the atlas turns into the photograph on the way out to the Moon
          const goal = look ? Number(look === id) : id === 'natural' ? smooth(ramp(0.1, 0.7, deep)) : 0;
          paints[id] += (goal - paints[id]) * (flight.still ? 1 : 1 - Math.exp(-dt / 220));
          if (Math.abs(goal - paints[id]) < 0.005) paints[id] = goal;
        }
        // The pictures come in once the map has become a ball, and the other way about on the way home
        const painted = ramp(0.55, 0.9, t);
        dusk += ((lamps ? 1 : 0) - dusk) * (flight.still ? 1 : 1 - Math.exp(-dt / 220));
        if (Math.abs((lamps ? 1 : 0) - dusk) < 0.005) dusk = lamps ? 1 : 0;
        globe.draw({
          fold,
          // The flat sheet matches the map below it, whatever was switched out here: dark if that is dark, else day.
          // Never quite none on the way back, so that the lamps are fetched in time
          night: lamplit ? Math.max(dusk, 1 - ramp(0.5, 0.8, t), 0.001) : dusk * ramp(0.5, 0.8, t),
          cold: smooth(ramp(0.5, 0.8, t)),
          natural: paints.natural * painted,
          clouds: paints.clouds * painted,
          daynight: paints.daynight * painted,
          seasons: paints.seasons * painted,
          month: layers.current?.month(dt) ?? 0,
          radius: radius * size,
          halfWidth: flat.half * 0.86 * size,
          x: flat.x * (1 - fold) + earth.x - w / 2,
          y: flat.y * (1 - fold) + (earth.y - h / 2) * fold,
          lon: turn - spin,
          lat: tilt,
          light: earth.light,
        });
        const there = byEarth ? ramp(0.86, 0.95, t) : 0;
        const nearby = 1 - ramp(0.08, 0.35, deep);
        const craft = orbits.draw({ w, h, x: earth.x, y: earth.y, radius: radius * size, turn, tilt, seconds, shown: there * nearby }, live.current.picked);
        layers.current?.draw({ w, h, x: earth.x, y: earth.y, radius: radius * size, turn, lon: turn - spin, tilt, seconds, shown: there * (1 - ramp(1.2, 1.5, deep)), close: nearby });
        if (!stop) craft.forEach((s, i) => spots.set(FAMOUS[i].id, s));
      }
      if (t > 0.8) {
        // Each name goes where it is clear of the other names and places, the screen's edge and an open card,
        // and stays there for as long as it can
        const edge = w - 8 - (live.current.picked && w > 700 ? 310 : 0);
        const here = placesAt(stop, at).flatMap((p) => {
          const at = spots.get(p.id);
          const el = labels.current.get(p.id);
          return at && el ? [{ ...at, id: p.id, el, gap: at.gap ?? 13 }] : [];
        });
        // One that is no longer drawn must not stay where it last was
        for (const p of placesAt(stop, at)) if (!spots.has(p.id)) labels.current.get(p.id)?.classList.add('behind');
        const taken: [number, number, number, number][] = [];
        for (const s of here) {
          s.el.style.transform = `translate(${s.x}px, ${s.y}px)`;
          s.el.classList.toggle('behind', s.hidden);
          if (s.hidden) continue;
          const name = s.el.lastElementChild as HTMLElement;
          const wide = (widths[s.id] ||= name.offsetWidth);
          const g = s.gap;
          const ways = [[g, 0], [-g - wide, 0], [g * 0.7, -15], [g * 0.7, 15], [-g * 0.7 - wide, -15], [-g * 0.7 - wide, 15], [-wide / 2, -g - 9], [-wide / 2, g + 9]];
          const onScreen = ([dx]: number[]) => s.x + dx > 8 && s.x + dx + wide < edge;
          const clear = ([dx, dy]: number[]) => {
            const [l, t, r, b] = [s.x + dx, s.y + dy - 9, s.x + dx + wide, s.y + dy + 9];
            return onScreen([dx, dy]) && taken.every((k) => l > k[2] || r < k[0] || t > k[3] || b < k[1])
              && here.every((o) => o === s || o.hidden || o.x + o.gap - 4 < l || o.x - o.gap + 4 > r || o.y + o.gap - 4 < t || o.y - o.gap + 4 > b);
          };
          let way = sides[s.id] ?? 0;
          if (!clear(ways[way])) {
            const free = ways.findIndex(clear);
            way = sides[s.id] = free >= 0 ? free : Math.max(0, ways.findIndex(onScreen));
          }
          const [dx, dy] = ways[way];
          name.style.transform = `translate(${dx}px, ${dy}px)`;
          taken.push([s.x + dx, s.y + dy - 9, s.x + dx + wide, s.y + dy + 9]);
        }
      }
    };
    raf = requestAnimationFrame(frame);

    // Drag to turn the Earth. Two fingers are a zoom, which SpaceGate handles.
    const down = (e: PointerEvent) => {
      if (!e.isPrimary) { drag = null; return; }
      if (flight.t < THERE || (e.target as Element).closest('button, .space-card, .space-pop, .space-seals, .space-key')) return;
      drag = { id: e.pointerId, x: e.clientX, y: e.clientY, moved: 0 };
      box.setPointerCapture(e.pointerId);
    };
    const move = (e: PointerEvent) => {
      if (drag?.id !== e.pointerId || flight.touching) return;
      const near = flight.t < 2.5;
      const by = (flight.t < 1.5 ? radius : disc) * flight.magnified;
      const [dx, dy] = [(e.clientX - drag.x) / by, (e.clientY - drag.y) / by];
      const upTo = (v: number) => Math.max(-1.4, Math.min(1.4, v));
      if (near) {
        turn -= dx;
        tilt = upTo(tilt + dy);
      }
      if (near && (flight.t > 1.5 || !flight.grounded)) {
        yaw += dx;
        nearPitch = upTo(nearPitch + dy);
      } else if (flight.t > 6.6) {
        // Inside the oldest light the sky follows the finger, any way round
        const by = focalOf(w, h);
        yaw += (e.clientX - drag.x) / by;
        lookUp = Math.max(-1.5, Math.min(1.5, lookUp + (e.clientY - drag.y) / by));
      } else if (!near) {
        yaw += (e.clientX - drag.x) / disc;
        pitch = Math.max(stop === 3 && galaxy ? -1.5 : 0.15, Math.min(1.5, pitch + (e.clientY - drag.y) / disc));
      }
      drag.moved += Math.abs(e.clientX - drag.x) + Math.abs(e.clientY - drag.y);
      // Turning it by hand takes over
      if (drag.moved >= 6) seek.current = null;
      drag.x = e.clientX;
      drag.y = e.clientY;
    };
    const up = (e: PointerEvent) => {
      if (drag?.id !== e.pointerId) return;
      // A tap on empty sky or on the Earth puts the card away
      if (drag.moved < 6 && e.type === 'pointerup') {
        setStep(null);
        if (!live.current.picked && stop === 1 && onPlanet({ x: e.clientX, y: e.clientY })) tapBall.current();
        else if (!live.current.picked && !stop) {
          const edge = box.getBoundingClientRect();
          if (Math.hypot(e.clientX - edge.left - w / 2, e.clientY - edge.top - midY) < radius * flight.magnified * drawnBack) tapBall.current();
        }
        setPicked(null);
      }
      drag = null;
    };
    box.addEventListener('pointerdown', down);
    box.addEventListener('pointermove', move);
    box.addEventListener('pointerup', up);
    box.addEventListener('pointercancel', up);

    return () => {
      gone = true;
      cancelAnimationFrame(raf);
      sizes.disconnect();
      if (atlas) atlas.style.transform = '';
      globe?.dispose();
      light?.dispose();
      balls?.dispose();
      galaxy?.dispose();
      for (const c of [cloudsAt, orbitsAt, globeAt, ballsAt, lightAt, cosmosAt, galaxyAt, starsAt]) c.remove();
      box.removeEventListener('pointerdown', down);
      box.removeEventListener('pointermove', move);
      box.removeEventListener('pointerup', up);
      box.removeEventListener('pointercancel', up);
    };
  }, [flight, mapRef, mapCentre, mapNight, from]);

  useEffect(() => {
    if (!picked) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setPicked(null); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [picked]);

  // At a planet its ledger opens by itself, except on a phone. Whatever was pressed shows what it has on arrival.
  // The Earth's opens by itself only the first time on a trip out, since every trip passes it
  useEffect(() => flight.dock(!!station || burning), [flight, station, burning]);
  // The station's model is fetched once the Earth has been looked at for a moment, so the way in never waits
  const byStation = arrived && resting && !level && isEarth(focus);
  useEffect(() => {
    if (!byStation || (navigator as { connection?: { saveData?: boolean } }).connection?.saveData) return;
    // Asking for the station's code brings Three.js along too
    const soon = setTimeout(() => Promise.all([loadStation(), import('./issModel').then((m) => m.fetchIss())]).catch(() => {}), 1200);
    return () => clearTimeout(soon);
  }, [byStation]);
  // And the rover's pictures of the way down, while Mars is looked at up close
  const byMars = arrived && resting && !level && focus.planet === 'mars' && !focus.moon;
  useEffect(() => {
    if (!byMars || (navigator as { connection?: { saveData?: boolean } }).connection?.saveData) return;
    const soon = setTimeout(() => Promise.all([loadRover(), import('./rover/descend').then((m) => m.preloadDescent())]).catch(() => {}), 1200);
    return () => clearTimeout(soon);
  }, [byMars]);
  const stationRef = useRef(station);
  if (station) stationRef.current = station;
  const stationSpot = useCallback(() => labels.current.get(stationRef.current ?? '')?.querySelector('i')?.getBoundingClientRect(), []);

  const greeted = useRef(false);
  useEffect(() => {
    if (level || !resting || !arrived) return;
    const id = focus.moon ?? focus.planet;
    const pressed = asked.current === id;
    if (pressed) asked.current = null;
    if (LEDGERS.has(id)) {
      // The Earth's only where there is room beside it for its legend and menu
      if (pressed || (!onPhone() && !(id === 'earth' && live.current.step !== null) && !(id === 'earth' && (greeted.current || window.innerWidth < 1100)))) setLedger(id);
      if (id === 'earth') greeted.current = true;
    } else if (pressed && id !== 'earth') setPicked(id);
  }, [level, resting, arrived, focus]);

  // To what was searched for, one leg at a time. Another planet or moon is changed to from far enough out that the
  // change doesn't show: the Solar System for a planet, the planet with its moons for a moon
  useEffect(() => {
    if (!errand || !arrived) return;
    const { id, stop, planet, moon, what } = errand;
    const elsewhere = stop < 2 && (focus.planet !== planet || (!stop && focus.moon !== moon));
    if (elsewhere) {
      const from = focus.planet !== planet ? 2 : 1;
      if (level !== from || !resting) return flight.travel(from);
      wish.current = { planet, moon };
    }
    flight.travel(stop);
    if (elsewhere || level !== stop || !resting) return;
    setErrand(null);
    if (what === 'view') return;
    if (STATIONS.has(id)) return setStation(id);
    if (what === 'world' && LEDGERS.has(id)) return setLedger(id);
    // A card instead of the ledger that opens by itself here
    setLedger(null);
    // The Earth's and a world's own card go by the stop's name for it
    setPicked(id);
    if (level === 3) glideTo.current(id as 'sgr' | 'here');
    else if (!stop && what === 'thing') seek.current = id;
  }, [errand, arrived, level, resting, focus, flight]);

  /** Sets off for something searched for */
  const seekOut = (id: string) => {
    setStep(null);
    const to = FINDS.find((f) => f.id === id)!;
    wish.current = asked.current = seek.current = null;
    setPicked(null);
    setLedger(null);
    setStation(null);
    setErrand(to);
  };
  const results = (query: string) => {
    const seen = explorer.foundSoFar();
    return searchSpace(query, seen).map((f) => {
      const shut = !reached(f, seen);
      const world = f.what === 'world' ? (f.moon ? moonOf(f) : WORLDS[f.planet]) : null;
      return {
        id: f.id, name: f.name, shut,
        note: shut ? `Zoom out ${needs(f) === 2 ? 'to the Solar System' : 'further'} to find it` : f.kind,
        icon: <i className={`search-orb${world ? '' : ' ring'}`} style={world ? { background: f.planet === 'earth' && !f.moon ? '#55a8e6' : world.colour } : undefined} aria-hidden />,
      };
    });
  };
  // Looked for once the page is drawn: the top bar turns to space in the same go as we arrive
  const [searchSlot, setSearchSlot] = useState<HTMLElement | null>(null);
  useEffect(() => setSearchSlot(arrived ? document.getElementById('space-search') : null), [arrived]);

  // Each stop reached is a view discovered, and each planet or moon arrived at up close a world
  useEffect(() => {
    if (!arrived) return;
    const world = level ? focus.planet : focus.moon ?? focus.planet;
    if (level > 1 || world === 'earth') found('view', level);
    else if (resting && WORLD_IDS.includes(world)) found('world', world);
  }, [level, resting, arrived, focus]);
  useEffect(() => {
    const id = station ?? picked;
    if (id && THING_IDS.includes(id)) found('thing', id);
  }, [picked, station]);

  // The address follows the view. After a refresh at a spacecraft, we go back up to it once its planet is there
  const craft = useRef(from?.craft ?? null);
  useEffect(() => {
    if (!arrived || !resting) return;
    if (craft.current) {
      const id = craft.current;
      const soon = setTimeout(() => {
        craft.current = null;
        if (STATIONS.has(id)) setStation(id);
      }, 600);
      return () => clearTimeout(soon);
    }
    writeSpaceLink({ stop: level, planet: focus.planet, moon: focus.moon, craft: station });
  }, [arrived, resting, level, focus, station]);

  /** Down to a planet or one of its moons: up close (stop 0), or the planet among its moons (stop 1) */
  const fly = (planet: string, moon: string | null, stop = 0) => {
    wish.current = { planet, moon };
    asked.current = stop ? null : moon ?? planet;
    setPicked(null);
    flight.go(stop);
  };

  const { title, line, card: about } = stopAt(level, focus);
  const places = placesAt(level, focus);
  const home = !level && isEarth(focus);
  /** The Earth is in front of us, alone or with its Moon */
  const ours = level <= 1 && isEarth(focus);
  const card = [about, ...places].find((c) => c.id === picked);
  /** Places that can be seen by themselves need no dot */
  const drawn = (c: Card) => (level === 1 && 'days' in c) || (level === 2 && c.id !== 'voyager') || level === 4;
  /** Pressing a planet or a moon goes there, and a world with a ledger opens it; everything else shows its card.
   * From the Solar System a planet is first seen among its moons */
  const pick = (id: string) => {
    setStep(null);
    setErrand(null);
    if (STATIONS.has(id)) { setPicked(null); setStation(id); }
    else if (level === 2 && (id === 'sun' || PLANETS.some((p) => p.id === id))) fly(id, null, 1);
    else if (level === 1 && WORLDS[focus.planet].moons.some((m) => m.id === id)) fly(focus.planet, id);
    else if (level <= 1 && LEDGERS.has(id)) setLedger(id);
    else if (home && id === about.id) setLedger('earth');
    else if (level === 3 && (id === 'sgr' || id === 'here') && picked !== id) { setPicked(id); glideTo.current(id); }
    else setPicked(picked === id ? null : id);
  };
  useEffect(() => {
    tapBall.current = () => {
      // Up close the ball is the moon we went to; further out it is the planet
      const id = level ? focus.planet : focus.moon ?? focus.planet;
      if (level <= 1 && !(level && focus.moon) && LEDGERS.has(id)) setLedger(id);
      else if (level === 1) fly(focus.planet, null);
    };
  });
  return (
    <>
    <div ref={root} className={`space-view${arrived ? ' arrived' : ''}${resting ? ' resting' : ''}${ledger ? ' with-ledger' : ''}${ledger === 'earth' ? ' of-earth' : ''}${station ? ' with-station' : ''}${swallowed ? ' falling' : ''}`}>
      <div ref={bar} className="space-bar" role="progressbar" aria-label="Leaving Earth" aria-valuemin={0} aria-valuemax={100}>
        <p>You are about to leave Earth for outer space</p>
        <span><i /></span>
      </div>
      {searchSlot && createPortal(
        <SearchBox label="Search space" placeholder="Find in space" none="Nothing by that name out here" search={results} onPick={seekOut} />,
        searchSlot,
      )}
      <Layers ref={layers} atEarth={ours} arrived={arrived} night={mapNight} busy={picked !== null} onOpen={() => setPicked(null)} />
      <Ascent passing={passing} atEarth={arrived && resting && home && !picked && !station && !(ledger && onPhone())} open={step} onOpen={openStep} />
      <div className="space-ui" inert={!arrived}>
        <div className="space-places" inert={!resting}>
          {places.map((c) => (
            <button
              key={`${level} ${c.id}`}
              ref={(el) => { if (el) labels.current.set(c.id, el); else labels.current.delete(c.id); }}
              className={`space-craft${drawn(c) ? ' drawn' : ''}${picked === c.id ? ' picked' : ''}`}
              aria-pressed={picked === c.id}
              onClick={() => pick(c.id)}
            >
              <i /><span>{c.name}</span>
            </button>
          ))}
        </div>
        <button className="space-btn space-home" onClick={() => flight.home()} aria-label="Back to the map" title="Back to the map">
          <FlatMap />
        </button>
        {card && (
          <section className="space-card" aria-label={card.full}>
            <button className="space-close" onClick={() => setPicked(null)} aria-label="Close">×</button>
            <h2>{card.full}</h2>
            <p>{card.about}</p>
            <dl>{card.facts.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
          </section>
        )}
        <nav className="space-nav" aria-label="Zoom">
          <button onClick={() => flight.step(-1)} disabled={!level && !home && closest && focus.planet !== 'sun' && !(focus.planet === 'mars' && !focus.moon)} aria-label="Zoom in"><svg viewBox="0 0 16 16" aria-hidden><path d="M3 8h10M8 3v10" /></svg></button>
          <button className="space-title" aria-pressed={picked === about.id} onClick={() => pick(about.id)}><b>{title}</b>{line && <small>{line}</small>}</button>
          <button onClick={() => flight.step(1)} aria-label="Zoom out"><svg viewBox="0 0 16 16" aria-hidden><path d="M3 8h10" /></svg></button>
        </nav>
      </div>
      {swallowed && <Catch onFail={() => onThrown(HOME)}><Suspense><Swallowed onOut={onThrown} /></Suspense></Catch>}
      {eclipse && <Catch onFail={() => flight.wake()}><Suspense><Eclipse bonus={bonus} onBack={() => flight.wake()} onHome={() => onThrown(HOME)} /></Suspense></Catch>}
    </div>
    {burning && <Catch onFail={() => { throwBack(); cooled(); }}><Suspense><Icarus lasts={BURN_MS} onCover={cover} onThrown={throwBack} onOut={cooled} /></Suspense></Catch>}
    {ledger && <Catch onFail={closeLedger}><Suspense><WorldLedger id={ledger} onClose={closeLedger} /></Suspense></Catch>}
    {station && (
      <Catch onFail={leaveStation}><Suspense>
        {station === 'perseverance' ? <RoverStation onClose={leaveStation} behind={root} from={stationSpot} back="Back to Mars" />
          : station === 'iss'
          ? <IssStation onClose={leaveStation} behind={root} from={stationSpot} back="Back to Earth" />
          : <CraftStation id={station} onClose={leaveStation} behind={root} from={stationSpot} back={station === 'hubble' || station === 'webb' ? 'Back to Earth' : 'Back'} />}
      </Suspense></Catch>
    )}
    </>
  );
}
