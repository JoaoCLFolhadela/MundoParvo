import { useEffect, useImperativeHandle, useRef, useState, type CSSProperties, type Ref } from 'react';
import { LayerIcon, type LayerIconId } from '../../components/LayerIcons';
import { LANDMARKS } from '../../data/landmarks';
import { AURORA, BELTS, FLEETS, INCIDENTS, JUNK, SATELLITES, SHIELD, type Info } from './data';
import { drawnHeight, makeDots } from './dots';
import { drawAurora, drawShields, see, sunAbove, type View } from './fields';
import { explorer } from '../../hooks/useExplorer';
import { useHoverOpen } from '../../hooks/useHoverOpen';
import './layers.css';

export interface LayerLook extends View {
  /** How far we have turned among the orbits (the Earth itself also spins) */
  turn: number;
  /** 0–1, fading in on arrival and out as we leave */
  shown: number;
}

export interface LayersHandle {
  /** How far the camera should draw back for what is switched on: 1 not at all */
  fit(dt: number, w: number, h: number, radius: number, still: boolean): number;
  draw(look: LayerLook): void;
  /** A card of ours is up */
  readonly open: boolean;
  /** The night lights are switched on (the globe itself draws them) */
  readonly night: boolean;
}

type Id = 'night' | 'sats' | 'junk' | 'belts' | 'shield' | 'aurora' | 'spaceports' | 'telescopes' | 'incidents';
const GROUPS: [string, [Id, string, string][]][] = [
  ['In orbit', [['sats', 'Satellites', '#7db4ff'], ['junk', 'Space junk', '#b9a58c']]],
  ['Unseen', [['belts', 'Radiation belts', '#be78ff'], ['shield', 'Magnetic shield', '#55e6e6'], ['aurora', 'Auroras', '#5aff96']]],
  ['Places', [['spaceports', 'Spaceports', '#ffe27a'], ['telescopes', 'Telescopes', '#ffffff'], ['incidents', 'Incidents', '#ff6f5e'], ['night', 'Night lights', '#ffc46b']]],
];
/** Each group is a seal on the dock */
const SEALS: Record<string, LayerIconId> = { 'In orbit': 'orbit', Unseen: 'field', Places: 'pin' };
const ABOUT: Partial<Record<Id, Info>> = { sats: SATELLITES, junk: JUNK, belts: BELTS, shield: SHIELD, aurora: AURORA };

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
  const [on, setOn] = useState<Partial<Record<Id, boolean>>>({ night });
  /** The group whose list is up */
  const [open, setOpen] = useState<string | null>(null);
  const dock = useRef<HTMLDivElement>(null);
  const list = useRef<HTMLDivElement>(null);
  const [more, setMore] = useState(false);
  /** The one fleet picked out, by its place in FLEETS */
  const [only, setOnly] = useState(-1);
  const [card, setCard] = useState<Info | null>(null);
  const dotsAt = useRef<HTMLCanvasElement>(null);
  const linesAt = useRef<HTMLCanvasElement>(null);
  const pins = useRef<(HTMLButtonElement | null)[]>([]);

  const live = useRef({ on, only, open: false });
  useEffect(() => {
    live.current = { on, only, open: !!card && !busy };
  });

  const state = useRef({ fit: 1, dots: undefined as ReturnType<typeof makeDots> | undefined, size: '' });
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
    get night() {
      return !!live.current.on.night;
    },
    fit(dt, w, h, radius, still) {
      const { on } = live.current;
      // Across the Sun's line the belts need 7 Earth radii each way and the shield's nose 11
      const half = (sunAbove(w, h) ? h * 0.36 : w * 0.46) / radius;
      let goal = 1;
      if (on.sats || on.junk) goal = 0.64;
      if (on.belts) goal = Math.min(goal, half / 7.2);
      if (on.shield) goal = Math.min(goal, half / 12);
      const s = state.current;
      s.fit = still ? goal : s.fit * (goal / s.fit) ** (1 - Math.exp(-dt / 280));
      return s.fit;
    },
    draw(look) {
      const { on, only } = live.current;
      const { w, h, shown } = look;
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
      if (shown && (on.belts || on.shield)) drawShields(g, look, { belts: on.belts ? shown : 0, shield: on.shield ? shown : 0 });
      if (shown && on.aurora) drawAurora(g, look, shown);

      const wanted = shown > 0 && !!(on.sats || on.junk);
      if (wanted && s.dots === undefined) s.dots = makeDots(dotsAt.current!);
      dotsAt.current!.style.visibility = wanted ? 'visible' : 'hidden';
      if (wanted) s.dots?.draw(look, { sats: !!on.sats, junk: !!on.junk }, only);

      // Pins on the ground, gone once the Earth is too small to hold them
      const room = shown * Math.min(1, Math.max(0, (look.radius - 55) / 30));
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
  useEffect(checkMore, [open, on.sats]);

  const show = (info: Info | null) => {
    setCard(info);
    if (info) onOpen();
  };
  const toggle = (id: Id) => {
    const next = !on[id];
    setOn({ ...on, [id]: next });
    if (id === 'sats') setOnly(-1);
    // Those that are also layers of the map count once for both
    if (next) explorer.recordLayer(id === 'spaceports' ? 'pins:spaceport' : id === 'telescopes' ? 'pins:telescope' : id === 'night' ? id : `space:${id}`);
    const about = ABOUT[id];
    // A phone has no room for the card beside the list: the ⓘ on its row opens it
    if (!next && card === about) show(null);
    else if (next && about && !small()) show(about);
  };
  /** A card asked for from the list, which makes way for it on a phone */
  const read = (info: Info) => {
    show(info);
    if (small()) setOpen(null);
  };
  const pickFleet = (i: number) => {
    const next = only === i ? -1 : i;
    setOnly(next);
    read(next < 0 ? SATELLITES : FLEETS[i]);
  };
  /** The dock's own press, and on a phone the card makes way for the list */
  const press = (title: string) => {
    const seal = hover.seal(title);
    return { ...seal, onClick: () => { seal.onClick(); if (small()) show(null); } };
  };
  const up = atEarth && arrived;
  const about = card && !busy && atEarth ? card : null;
  const group = GROUPS.findIndex(([title]) => title === open);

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
        {atEarth && (
          <div className="space-toggles">
            <div className="space-dock" ref={dock} {...hover.area}>
              {group >= 0 && (
                <section className="space-pop" aria-label={open!} style={{ '--at': group } as CSSProperties} {...hover.list}>
                  <div key={open} ref={list} className={`space-list${more ? ' more' : ''}`} onScroll={checkMore}>
                    {GROUPS[group][1].map(([id, name, colour]) => (
                      <div key={id} className="space-row">
                        <button role="switch" aria-checked={!!on[id]} onClick={() => toggle(id)}><i style={{ color: colour }} />{name}</button>
                        {on[id] && ABOUT[id] && <button className="space-info" aria-label={`About ${name}`} onClick={() => read(ABOUT[id]!)}>ⓘ</button>}
                      </div>
                    ))}
                    {open === 'In orbit' && on.sats && (
                      <div role="group" aria-label="Whose satellites">
                        <h3>Whose satellites</h3>
                        <div className="space-fleets">
                          {FLEETS.map((f, i) => (
                            <button key={f.id} aria-pressed={only === i} onClick={() => pickFleet(i)}>
                              <i style={{ background: f.colour }} />{f.name}
                            </button>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </section>
              )}
              <div className="space-seals" role="toolbar" aria-label="Layers around the Earth">
                {GROUPS.map(([title, items]) => {
                  const lit = items.filter(([id]) => on[id]).length;
                  return (
                    <button key={title} aria-expanded={open === title} {...press(title)}>
                      <span className="dock-seal"><LayerIcon id={SEALS[title]} />{lit > 0 && <b>{lit}</b>}</span>
                      <span>{title}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        )}
        {about && (
          <section className="space-card" aria-label={about.title}>
            <button className="space-close" onClick={() => show(null)} aria-label="Close">×</button>
            <h2>{about.title}</h2>
            <p>{about.about}</p>
            <dl>{about.facts.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
          </section>
        )}
      </div>
    </>
  );
}
