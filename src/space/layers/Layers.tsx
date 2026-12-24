import { useEffect, useImperativeHandle, useRef, useState, type Ref } from 'react';
import { LANDMARKS } from '../../data/landmarks';
import { AURORA, BELTS, FLEETS, INCIDENTS, JUNK, SATELLITES, SHIELD, type Info } from './data';
import { makeDots } from './dots';
import { drawAurora, drawShields, see, sunAbove, type View } from './fields';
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
const ABOUT: Partial<Record<Id, Info>> = { sats: SATELLITES, junk: JUNK, belts: BELTS, shield: SHIELD, aurora: AURORA };

interface Pin extends Info {
  layer: Id;
  at: [number, number];
  colour: string;
  /** Named from afar */
  famous: boolean;
}
const ground = (layer: Id, kind: 'spaceport' | 'telescope', colour: string): Pin[] =>
  LANDMARKS.filter((l) => l.kind === kind).map((l) => ({
    layer, colour, at: l.at, famous: l.tier === 1, title: l.name, about: l.note,
    facts: [['Where', l.where], ['Since', l.since]],
  }));
const PINS: Pin[] = [
  ...ground('spaceports', 'spaceport', '#ffe27a'),
  ...ground('telescopes', 'telescope', '#ffffff'),
  ...INCIDENTS.map((i): Pin => ({ ...i, layer: 'incidents', colour: '#ff6f5e', famous: true })),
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
  const [menu, setMenu] = useState(false);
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
        const [x, y, z] = see(look, p.at[0] * DEG, p.at[1] * DEG);
        const visible = room > 0 && z > 0.08;
        el.style.visibility = visible ? 'visible' : 'hidden';
        if (!visible) return;
        const sx = look.x + x * look.radius;
        const sy = look.y - y * look.radius;
        el.style.transform = `translate(${sx}px, ${sy}px)`;
        el.style.opacity = String(room);
        const name = el.lastElementChild as HTMLElement;
        const wide = name.offsetWidth;
        const clear = p.famous && z > 0.45 && sx + 12 + wide < w - 8 && named.every(([a, b, len]) => Math.abs(sy - b) > 18 || sx + 12 > a + len || sx + 12 + wide < a);
        name.style.opacity = clear ? '1' : '0';
        if (clear) named.push([sx + 12, sy, wide]);
      });
    },
  }), []);

  useEffect(() => {
    if (!menu && !card) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      if (card) setCard(null);
      else setMenu(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [menu, card]);

  const show = (info: Info | null) => {
    setCard(info);
    if (info) onOpen();
  };
  const toggle = (id: Id) => {
    const next = !on[id];
    setOn({ ...on, [id]: next });
    if (id === 'sats') setOnly(-1);
    const about = ABOUT[id];
    const phone = small();
    // A phone's list covers the sky, so it gets out of the way; satellites stay, to choose whose
    if (phone && next && id !== 'sats') setMenu(false);
    // A phone has no room for the card beside the list: the name on the list opens it
    if (!next && card === about) show(null);
    else if (next && about && !phone) show(about);
  };
  const pickFleet = (i: number) => {
    const next = only === i ? -1 : i;
    setOnly(next);
    show(next < 0 ? SATELLITES : FLEETS[i]);
    if (small()) setMenu(false);
  };
  const count = Object.values(on).filter(Boolean).length;
  const up = atEarth && arrived;
  const about = card && !busy && atEarth ? card : null;

  return (
    <>
      <canvas ref={dotsAt} className="space-layer" />
      <canvas ref={linesAt} className="space-layer" />
      <div className="space-pins" inert={!up}>
        {PINS.map((p, i) => on[p.layer] && (
          <button key={`${p.layer} ${p.title}`} ref={(el) => { pins.current[i] = el; }} className="space-pin" style={{ color: p.colour }} aria-label={p.title} onClick={() => { show(p); setMenu(false); }}>
            <i /><span>{p.title}</span>
          </button>
        ))}
      </div>
      <div className={`space-ui space-layers-ui${menu ? ' with-menu' : ''}`} inert={!up}>
        {atEarth && (
          <div className="space-toggles">
            <button className="space-btn space-layers-btn" aria-expanded={menu} onClick={() => { setMenu(!menu); if (small()) show(null); }}>
              <svg viewBox="0 0 16 16" aria-hidden><path d="M8 2 2 5l6 3 6-3zM2 8l6 3 6-3M2 11l6 3 6-3" /></svg>Layers{count > 0 && <b>{count}</b>}
            </button>
          </div>
        )}
        {atEarth && menu && (
          <section className="space-panel" aria-label="Layers">
            <button className="space-close" onClick={() => setMenu(false)} aria-label="Close">×</button>
            {GROUPS.map(([title, items]) => (
              <div key={title} role="group" aria-label={title}>
                <h3>{title}</h3>
                <div className="space-grid">
                  {items.map(([id, name, colour]) => (
                    <button key={id} className="space-btn" aria-pressed={!!on[id]} onClick={() => toggle(id)}><i style={{ background: colour }} />{name}</button>
                  ))}
                </div>
              </div>
            ))}
            {on.sats && (
              <div role="group" aria-label="Whose satellites">
                <h3><button onClick={() => { setOnly(-1); show(SATELLITES); if (small()) setMenu(false); }}>Whose satellites ⓘ</button></h3>
                <div className="space-fleets">
                  {FLEETS.map((f, i) => (
                    <button key={f.id} aria-pressed={only === i} onClick={() => pickFleet(i)}>
                      <i style={{ background: f.colour }} />{f.name}
                    </button>
                  ))}
                </div>
              </div>
            )}
            {(on.junk || on.belts || on.shield || on.aurora) && (
              <p className="space-reads">
                {(['junk', 'belts', 'shield', 'aurora'] as const).filter((id) => on[id]).map((id) => (
                  <button key={id} onClick={() => { show(ABOUT[id]!); if (small()) setMenu(false); }}>{ABOUT[id]!.title} ⓘ</button>
                ))}
              </p>
            )}
          </section>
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
