import { useEffect, useImperativeHandle, useRef, useState, type CSSProperties, type Ref } from 'react';
import { LANDMARKS } from '../../data/landmarks';
import { AURORA, BELTS, FLEETS, INCIDENTS, JUNK, SATELLITES, SHIELD, type Info } from './data';
import { drawnHeight, makeDots } from './dots';
import { drawAurora, drawShields, see, sunAbove, type View } from './fields';
import { explorer } from '../../hooks/useExplorer';
import { useHoverOpen } from '../../hooks/useHoverOpen';
import { useFloating } from '../../hooks/useFloating';
import { SpaceIcon } from './icons';
import './layers.css';

export interface LayerLook extends View {
  /** How far we have turned among the orbits (the Earth itself also spins) */
  turn: number;
  /** 0–1, fading in on arrival and out as we leave */
  shown: number;
  /** 0–1, whether we are close enough for what is on the ground */
  close: number;
}

/** How the Earth is painted out here: one at a time */
export type Look = 'atlas' | 'natural' | 'clouds' | 'seasons' | 'daynight' | 'night';

export interface LayersHandle {
  /** How far the camera draws the Earth back for what is switched on (1 not at all): up close, and seen with the Moon */
  fit(dt: number, w: number, h: number, radius: number, still: boolean): [near: number, far: number];
  draw(look: LayerLook): void;
  /** A card of ours is up */
  readonly open: boolean;
  /** The globe itself draws this */
  /** The look picked from the menu, or null while the game chooses: the atlas up close, the photograph with the Moon */
  readonly look: Look | null;
  /** The month the seasons show, moved on if they are playing: 0 is January, 11 December */
  month(dt: number): number;
}

type Id = 'sats' | 'junk' | 'belts' | 'shield' | 'aurora' | 'spaceports' | 'telescopes' | 'incidents';
const GROUPS: [string, [Id, string, string][]][] = [
  ['In orbit', [['sats', 'Satellites', '#7db4ff'], ['junk', 'Space junk', '#b9a58c']]],
  ['Unseen', [['belts', 'Radiation belts', '#be78ff'], ['shield', 'Magnetic shield', '#55e6e6'], ['aurora', 'Auroras', '#5aff96']]],
  ['Places', [['spaceports', 'Spaceports', '#ffe27a'], ['telescopes', 'Telescopes', '#ffffff'], ['incidents', 'Incidents', '#ff6f5e']]],
];
/** Ways of painting the Earth */
const LOOKS: [Look, string, Info][] = [
  ['natural', 'Natural', { title: 'Natural', about: 'The land and sea in their own colours, with the clouds taken away.', facts: [] }],
  ['clouds', 'Clouds', { title: 'Clouds', about: 'As astronauts see it, with weather. About two thirds of the Earth is under cloud at any moment.', facts: [] }],
  ['seasons', 'Seasons', { title: 'Seasons', about: 'The Earth month by month: snow spreads and melts, and the land turns green with the rains.', facts: [] }],
  ['daynight', 'Day and night', { title: 'Day and night', about: 'Lit from where the Sun really is at this moment, with city lights on the side that is in the dark.', facts: [] }],
  ['night', 'Night lights', { title: 'Night lights', about: 'The whole world after dark at once: where the lamps are, the people and the money are.', facts: [] }],
  ['atlas', 'Atlas', { title: 'Atlas', about: 'The map’s own countries and borders, wrapped round the globe.', facts: [] }],
];
/** Each group is a seal on the dock, and the looks have one too */
const LOOK = 'Look';
const SEALS: Record<string, string> = { [LOOK]: 'look', 'In orbit': 'orbit', Unseen: 'unseen', Places: 'places' };
/** Each seal, resting and open (lit), seals/<name>.webp */
const SEAL_ART = import.meta.glob<string>('./seals/*.webp', { eager: true, import: 'default' });
const DOCK = [LOOK, ...GROUPS.map(([title]) => title)];
/** How long a finger rests on a row to read about it */
const HOLD_MS = 450;
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
/** How long each month takes when the year plays by */
const MONTH_MS = 1100;
const ABOUT: Partial<Record<Id, Info>> = { sats: SATELLITES, junk: JUNK, belts: BELTS, shield: SHIELD, aurora: AURORA };

/** Fades the foot of a list that goes on below */
const fade = (l: HTMLElement | null) => {
  l?.classList.toggle('more', l.scrollTop + l.clientHeight < l.scrollHeight - 2);
};

interface Pin extends Info {
  layer: Id;
  /** The same as the map's pin of the same place, so it counts once */
  key: string;
  at: [number, number];
  colour: string;
  /** Set for what happened in orbit, which floats above the ground */
  km?: number;
  /** Named from afar */
  famous: boolean;
}
const ground = (layer: Id, kind: 'spaceport' | 'telescope', colour: string): Pin[] =>
  LANDMARKS.filter((l) => l.kind === kind).map((l) => ({
    layer, colour, key: `${kind}:${l.name}`, at: l.at, famous: l.tier === 1, title: l.name, about: l.note,
    facts: [['Where', l.where], ['Since', l.since]],
  }));
const PINS: Pin[] = [
  ...ground('spaceports', 'spaceport', '#ffe27a'),
  ...ground('telescopes', 'telescope', '#ffffff'),
  ...INCIDENTS.map((i): Pin => ({ ...i, key: `incident:${i.title}`, layer: 'incidents', colour: '#ff6f5e', famous: true })),
];
const DEG = Math.PI / 180;
/** The drawn distance of the Moon's orbit, in Earth radii (bodies.ts): what the shield and belts are squeezed inside */
const MOON_FAR = 3.7;
/** A phone, either way up: the list and a card can't both be open */
const small = () => window.matchMedia('(max-width: 700px), (max-height: 510px)').matches;

interface Props {
  ref: Ref<LayersHandle>;
  /** We are resting by the Earth, where these belong */
  atEarth: boolean;
  arrived: boolean;
  /** The flat map was showing its night lights as we left, so they stay on */
  night: boolean;
  /** Something else's card is up, so ours makes way */
  busy: boolean;
  /** One of our cards opened */
  onOpen: () => void;
}

export function Layers({ ref, atEarth, arrived, night, busy, onOpen }: Props) {
  const [on, setOn] = useState<Partial<Record<Id, boolean>>>({});
  const [chosen, setLook] = useState<Look | null>(night ? 'night' : null);
  /** Whether we have moved out from the Earth alone towards the Moon */
  const [away, setAway] = useState(false);
  const look = chosen ?? (away ? 'natural' : 'atlas');
  /** The group whose list is up */
  const [open, setOpen] = useState<string | null>(null);
  const dock = useRef<HTMLDivElement>(null);
  const list = useRef<HTMLDivElement>(null);
  const [more, setMore] = useState(false);
  /** The fleets picked out, by their places in FLEETS; none picked shows them all */
  const [picks, setPicks] = useState<number[]>([]);
  const [card, setCard] = useState<Info | null>(null);
  /** What the mouse is resting on, told about while it does */
  const [peek, setPeek] = useState<{ info: Info; legend: boolean } | null>(null);
  /** A finger resting on a row, and whether it has been there long enough */
  const hold = useRef({ timer: 0, done: false });
  const legend = useFloating('space', true);
  const [month, setMonth] = useState(() => new Date().getMonth());
  const [playing, setPlaying] = useState(false);
  /** Where the year has got to, between months too */
  const year = useRef({ at: month, playing: false });
  const dotsAt = useRef<HTMLCanvasElement>(null);
  const linesAt = useRef<HTMLCanvasElement>(null);
  const pins = useRef<(HTMLButtonElement | null)[]>([]);

  const live = useRef({ on, picks, look: chosen, open: false });
  useEffect(() => {
    live.current = { on, picks, look: chosen, open: !!card && !busy };
  });
  useEffect(() => () => window.clearTimeout(hold.current.timer), []);

  const state = useRef({ fit: 1, far: 1, dots: undefined as ReturnType<typeof makeDots> | undefined, size: '' });
  useEffect(() => {
    const s = state.current;
    return () => {
      s.dots?.dispose();
      s.dots = undefined;
    };
  }, []);

  useImperativeHandle(ref, () => ({
    get open() {
      return live.current.open;
    },
    get look() {
      return live.current.look;
    },
    month(dt) {
      const y = year.current;
      // Leaving the seasons stops the year where it was
      if (y.playing && live.current.look !== 'seasons') {
        y.playing = false;
        y.at = Math.floor(y.at);
        setPlaying(false);
      } else if (y.playing) {
        const next = (y.at + dt / MONTH_MS) % 12;
        if (Math.floor(next) !== Math.floor(y.at)) setMonth(Math.floor(next));
        y.at = next;
      }
      return y.at;
    },
    fit(dt, w, h, radius, still) {
      const { on } = live.current;
      // Across the Sun's line the belts need 7 Earth radii each way and the shield's nose 11
      const half = (sunAbove(w, h) ? h * 0.36 : w * 0.46) / radius;
      let goal = 1;
      if (on.sats || on.junk) goal = 0.64;
      if (on.belts) goal = Math.min(goal, half / 7.2);
      if (on.shield) goal = Math.min(goal, half / 12);
      // With the Moon in view they must stay well inside its orbit
      const far = on.shield ? MOON_FAR / 14 : on.belts ? MOON_FAR / 10 : 1;
      const s = state.current;
      const ease = still ? 1 : 1 - Math.exp(-dt / 280);
      s.fit *= (goal / s.fit) ** ease;
      s.far *= (far / s.far) ** ease;
      return [s.fit, s.far];
    },
    draw(look) {
      const { on, picks } = live.current;
      const { w, h, shown, close } = look;
      setAway(close < 0.5);
      const s = state.current;
      const lines = linesAt.current!;
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      if (s.size !== `${w} ${h}`) {
        s.size = `${w} ${h}`;
        lines.width = Math.round(w * dpr);
        lines.height = Math.round(h * dpr);
      }
      const g = lines.getContext('2d')!;
      g.setTransform(dpr, 0, 0, dpr, 0, 0);
      g.clearRect(0, 0, w, h);
      if (shown && (on.belts || on.shield)) drawShields(g, look, { belts: on.belts ? shown : 0, shield: on.shield ? shown : 0 }, close);
      if (shown && on.aurora) drawAurora(g, look, shown);

      const wanted = shown > 0 && !!(on.sats || on.junk);
      if (wanted && s.dots === undefined) s.dots = makeDots(dotsAt.current!);
      dotsAt.current!.style.visibility = wanted ? 'visible' : 'hidden';
      if (wanted) s.dots?.draw(look, { sats: !!on.sats, junk: !!on.junk }, picks);

      // Pins on the ground, gone once the Earth is too small to hold them
      const room = shown * close * Math.min(1, Math.max(0, (look.radius - 55) / 30));
      const named: [number, number, number][] = [];
      PINS.forEach((p, i) => {
        const el = pins.current[i];
        if (!el) return;
        const [gx, gy, z] = see(look, p.at[0] * DEG, p.at[1] * DEG);
        // The fixed ring is drawn lower than the satellites' dot of it, to stay on the screen
        const high = p.km ? Math.min(1.6, drawnHeight(p.km)) : 1;
        const x = gx * high;
        const y = gy * high;
        // Aloft, it still shows past the Earth's edge
        const visible = room > 0 && (z > 0.08 || (!!p.km && Math.hypot(x, y) > 1));
        el.style.visibility = visible ? 'visible' : 'hidden';
        if (!visible) return;
        const sx = look.x + x * look.radius;
        const sy = look.y - y * look.radius;
        el.style.transform = `translate(${sx}px, ${sy}px)`;
        el.style.opacity = String(room);
        const name = el.lastElementChild as HTMLElement;
        const wide = name.offsetWidth;
        const clear = p.famous && (z > 0.45 || (!!p.km && Math.hypot(x, y) > 1)) && sx + 12 + wide < w - 8 && named.every(([a, b, len]) => Math.abs(sy - b) > 18 || sx + 12 > a + len || sx + 12 + wide < a);
        name.style.opacity = clear ? '1' : '0';
        if (clear) named.push([sx + 12, sy, wide]);
      });
    },
  }), []);

  const hover = useHoverOpen<string>(open, setOpen);
  useEffect(() => {
    if (!open && !card) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      if (card) setCard(null);
      else setOpen(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, card]);

  // A press anywhere else puts the list away, as on the map; its own card doesn't count as elsewhere
  useEffect(() => {
    if (!open) return;
    const press = (e: PointerEvent) => {
      const at = e.target as Element;
      if (!dock.current?.contains(at) && !at.closest('.space-layers-ui .space-card')) setOpen(null);
    };
    window.addEventListener('pointerdown', press, true);
    return () => window.removeEventListener('pointerdown', press, true);
  }, [open]);

  const checkMore = () => {
    const l = list.current;
    setMore(!!l && l.scrollTop + l.clientHeight < l.scrollHeight - 2);
  };
  // The list's length changes with the group, and with the satellites' owners
  useEffect(checkMore, [open]);

  const show = (info: Info | null) => {
    setCard(info);
    setPeek(null);
    if (info) onOpen();
  };
  const toggle = (id: Id) => {
    const next = !on[id];
    setOn({ ...on, [id]: next });
    if (id === 'sats') setPicks([]);
    // Those that are also layers of the map count once for both
    if (next) explorer.recordLayer(id === 'spaceports' ? 'pins:spaceport' : id === 'telescopes' ? 'pins:telescope' : `space:${id}`);
  };
  const play = (on: boolean) => {
    year.current.playing = on;
    // Stopping rests on a whole month
    if (!on) year.current.at = Math.floor(year.current.at);
    setPlaying(on);
  };
  const pickMonth = (m: number) => {
    play(false);
    year.current.at = m;
    setMonth(m);
  };
  const paint = (id: Look) => {
    setLook(id);
    if (id === 'night') explorer.recordLayer('night');
  };
  const pickFleet = (i: number) => {
    setPicks(picks.includes(i) ? picks.filter((p) => p !== i) : [...picks, i]);
    setCard(null);
  };
  /**
   * What a row or a fleet says about itself: shown while a mouse rests on it, or the keyboard is there, and after a
   * finger has been held on it. A short press only switches it.
   */
  const read = (info: Info | undefined, press: () => void, fromLegend = false) => {
    const drop = () => window.clearTimeout(hold.current.timer);
    const tell = () => setPeek(info ? { info, legend: fromLegend } : null);
    return {
      onPointerEnter: (e: React.PointerEvent) => { if (e.pointerType === 'mouse') tell(); },
      onPointerLeave: () => { drop(); setPeek(null); },
      onPointerDown: (e: React.PointerEvent) => {
        hold.current.done = false;
        if (e.pointerType === 'mouse' || !info) return;
        hold.current.timer = window.setTimeout(() => {
          hold.current.done = true;
          show(info);
          if (small()) setOpen(null);
        }, HOLD_MS);
      },
      onPointerUp: drop,
      onPointerCancel: drop,
      onContextMenu: (e: React.MouseEvent) => e.preventDefault(),
      onFocus: (e: React.FocusEvent) => { if (e.target.matches(':focus-visible')) tell(); },
      onBlur: () => setPeek(null),
      onClick: () => {
        if (!hold.current.done) press();
        hold.current.done = false;
      },
    };
  };
  /** The dock's own press, and on a phone the card makes way for the list */
  const press = (title: string) => {
    const seal = hover.seal(title);
    return { ...seal, onClick: () => { seal.onClick(); if (small()) show(null); } };
  };
  const up = atEarth && arrived;
  const about = card && !busy && atEarth ? card : null;
  const tip = !about && !busy && atEarth && peek && (peek.legend || open) ? peek : null;
  const group = open ? DOCK.indexOf(open) : -1;
  const items = GROUPS.find(([title]) => title === open)?.[1];
  const info = (i: Info) => (
    <>
      <h2>{i.title}</h2>
      <p>{i.about}</p>
      {i.facts.length > 0 && <dl>{i.facts.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>}
    </>
  );

  return (
    <>
      <canvas ref={dotsAt} className="space-layer" />
      <canvas ref={linesAt} className="space-layer" />
      <div className="space-pins" inert={!up}>
        {PINS.map((p, i) => on[p.layer] && (
          <button key={`${p.layer} ${p.title}`} ref={(el) => { pins.current[i] = el; }} className={p.km ? 'space-pin aloft' : 'space-pin'} style={{ color: p.colour }} aria-label={p.title} onClick={() => { explorer.recordPin(p.key); show(p); setOpen(null); }}>
            <i /><span>{p.title}</span>
          </button>
        ))}
      </div>
      <div className={`space-ui space-layers-ui${open ? ' with-menu' : ''}${busy ? ' busy' : ''}`} inert={!up}>
        {atEarth && on.sats && (
          <div className="space-key" role="group" aria-label="Whose satellites" {...legend.box}>
            {legend.grip}
            <h3>
              Whose satellites
              {picks.length > 0 && !legend.min && <button className="space-all" onClick={() => setPicks([])}>Show all</button>}
              {legend.toggle}
            </h3>
            {!legend.min && (
              <div className="space-fleets" ref={fade} onScroll={(e) => fade(e.currentTarget)}>
                {FLEETS.map((f, i) => (
                  <button key={f.id} aria-pressed={picks.includes(i)} {...read(f, () => pickFleet(i), true)}>
                    <i style={{ background: f.colour }} />{f.name}
                  </button>
                ))}
              </div>
            )}
          </div>
        )}
        {atEarth && look === 'seasons' && (
          <div className="space-months" role="group" aria-label="Month of the year">
            <button onClick={() => play(!playing)} aria-label={playing ? 'Stop the year' : 'Play the year'}>
              <svg viewBox="0 0 16 16" aria-hidden><path d={playing ? 'M4 3h3v10H4zM9 3h3v10H9z' : 'M4 2.5 13 8l-9 5.500z'} /></svg>
            </button>
            <label>
              <b>{MONTHS[month]}</b>
              <input type="range" min={0} max={11} step={1} value={month} aria-valuetext={MONTHS[month]} onChange={(e) => pickMonth(Number(e.target.value))} />
            </label>
          </div>
        )}
        {atEarth && (
          <div className="space-toggles">
            <div className="space-dock" ref={dock} {...hover.area}>
              {group >= 0 && (
                <section className="space-pop" aria-label={open!} style={{ '--at': group } as CSSProperties} {...hover.list}>
                  <div key={open} ref={list} className={`space-list${more ? ' more' : ''}`} onScroll={checkMore} role={open === LOOK ? 'radiogroup' : undefined}>
                    {open === LOOK
                      ? LOOKS.map(([id, name, what]) => (
                        <div key={id} className="space-row">
                          <button role="radio" aria-checked={look === id} {...read(what, () => paint(id))}><SpaceIcon id={id} />{name}</button>
                        </div>
                      ))
                      : items!.map(([id, name, colour]) => (
                        <div key={id} className="space-row" style={{ '--tint': colour } as CSSProperties}>
                          <button role="switch" aria-checked={!!on[id]} {...read(ABOUT[id], () => toggle(id))}><SpaceIcon id={id} />{name}</button>
                        </div>
                      ))}
                  </div>
                  {/* Only fingers need telling */}
                  <p className="space-hold">Hold one to read about it</p>
                </section>
              )}
              <div className="space-seals" role="toolbar" aria-label="Layers around the Earth">
                {DOCK.map((title) => {
                  const lit = GROUPS.find(([t]) => t === title)?.[1].filter(([id]) => on[id]).length ?? 0;
                  return (
                    <button key={title} aria-expanded={open === title} {...press(title)}>
                      <span className="dock-seal">
                        <img src={SEAL_ART[`./seals/${SEALS[title]}.webp`]} alt="" draggable={false} />
                        <img className="lit" src={SEAL_ART[`./seals/${SEALS[title]}-open.webp`]} alt="" draggable={false} />
                        {lit > 0 && <b>{lit}</b>}
                      </span>
                      <span>{title}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        )}
        {tip && <div className={`space-card peek${tip.legend ? '' : ' by-menu'}`} role="tooltip">{info(tip.info)}</div>}
        {about && (
          <section className="space-card" aria-label={about.title}>
            <button className="space-close" onClick={() => show(null)} aria-label="Close">×</button>
            {info(about)}
          </section>
        )}
      </div>
    </>
  );
}
