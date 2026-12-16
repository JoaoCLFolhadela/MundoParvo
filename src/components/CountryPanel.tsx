import { Children, createContext, useContext, useState, type ReactNode } from 'react';
import type { CountryProfile, Confidence, ShareBar, Stat, StatSection, Source } from '../data/types';
import { latestRank, ordinal, type IndicatorKey } from '../data/indicators';
import { factOfTheDay } from '../data/factOfTheDay';
import { useIndicators } from '../hooks/useIndicators';
import { useGodMode } from '../hooks/useExplorer';
import { ClimateChart } from './ClimateChart';
import { Hemicycle } from './Hemicycle';
import { TemperamentIcon } from './TemperamentIcons';

/** ISO3 of the country whose ledger is open, for world ranks. */
const CountryCode = createContext<string>('');

type Tab = 'economy' | 'politics' | 'population' | 'culture' | 'geography';

const TABS: { id: Tab; label: string; icon: string }[] = [
  { id: 'economy', label: 'Economy', icon: 'M4 18h16M6 18v-6m4 6V8m4 10v-4m4 4V5' },
  { id: 'politics', label: 'Politics', icon: 'M3 9l9-5 9 5M5 9v9m4-9v9m6-9v9m4-9v9M3 20h18' },
  { id: 'population', label: 'Population', icon: 'M8 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6zm8 0a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM2 20c0-3 3-6 6-6s6 3 6 6m0-5c1-1 2-1 2-1 3 0 6 3 6 6' },
  { id: 'geography', label: 'Land', icon: 'M2 20l7-12 4 6 3-4 6 10z' },
  { id: 'culture', label: 'Culture', icon: 'M4 19V5a2 2 0 0 1 2-2h13v15H6a2 2 0 0 0-2 2 2 2 0 0 0 2 2h13M8 7h7M8 11h5' },
];

const CONFIDENCE_LABEL: Record<Confidence, string> = {
  official: 'Official figure',
  computed: 'Calculated from official figures',
  estimate: 'Estimate, to be verified',
};

function SourceLink({ source }: { source?: Source }) {
  if (!source) return null;
  return (
    <a className="source" href={source.url} target="_blank" rel="noreferrer" title={source.name}>
      ✒ {source.name}
    </a>
  );
}

function Seal({ c }: { c: Confidence }) {
  return <span className={`seal seal-${c}`} title={CONFIDENCE_LABEL[c]} aria-label={CONFIDENCE_LABEL[c]} />;
}

/** "34th of 190" world-rank tag, from the World Bank / IMF snapshot. */
function RankTag({ indicator }: { indicator: string }) {
  const iso3 = useContext(CountryCode);
  const data = useIndicators();
  if (!data) return null;
  const r = latestRank(data, indicator, iso3);
  if (!r) return null;
  const src = data.indicators[indicator].source.name;
  return (
    <span className="rank-tag" title={`${ordinal(r.rank)} highest of ${r.of} countries in ${r.year} (${src})`}>
      ♜ {ordinal(r.rank)} of {r.of}
    </span>
  );
}

/** A ledger line. Its year, note, rank and source unfold in place on click (always shown in God mode). */
function StatRow({ stat }: { stat: Stat }) {
  const god = useGodMode();
  const [open, setOpen] = useState(false);
  const hasMeta = Boolean(stat.year || stat.note || stat.source);
  const shown = hasMeta && (god || open);
  return (
    <div className={`stat${hasMeta && !god ? ' expandable' : ''}${shown ? ' open' : ''}`}>
      <div
        className="stat-line"
        onClick={hasMeta && !god ? () => setOpen((o) => !o) : undefined}
        role={hasMeta && !god ? 'button' : undefined}
        aria-expanded={hasMeta && !god ? open : undefined}
      >
        <span className="stat-label">
          <Seal c={stat.confidence} /> {stat.label}
        </span>
        <span className="stat-dots" />
        {stat.indicator && <RankTag indicator={stat.indicator} />}
        <span className="stat-value">{stat.value}</span>
      </div>
      {shown && <StatMeta stat={stat} rank={false} />}
    </div>
  );
}

function StatMeta({ stat, rank = true }: { stat: Stat; rank?: boolean }) {
  return (
    <div className="stat-meta">
      {rank && stat.indicator && <RankTag indicator={stat.indicator} />}
      {stat.year && <span className="year">{stat.year}</span>}
      {stat.note && <span>{stat.note}</span>}
      <SourceLink source={stat.source} />
    </div>
  );
}

/** Shows the first `cap` children; the rest wait behind "Show more" (all shown in God mode). */
function Capped({ cap = 5, children }: { cap?: number; children: ReactNode }) {
  const god = useGodMode();
  const [all, setAll] = useState(false);
  const items = Children.toArray(children);
  if (god || all || items.length <= cap + 1) return <>{items}</>;
  return (
    <>
      {items.slice(0, cap)}
      <button className="more-btn" onClick={() => setAll(true)}>Show {items.length - cap} more</button>
    </>
  );
}

/**
 * A folded ledger section: just its title until opened. Open by default in God mode.
 * Keyed by mode at the call site, so switching modes resets it.
 */
function Fold({ title, count, children }: { title: string; count?: number; children: ReactNode }) {
  const god = useGodMode();
  const [open, setOpen] = useState(god);
  return (
    <section className={`ledger-section fold${open ? ' open' : ''}`}>
      <h3>
        <button onClick={() => setOpen((o) => !o)} aria-expanded={open}>
          <span className="fold-arrow" aria-hidden>{open ? '▾' : '▸'}</span>
          {title}
          {!open && count ? <small>{count}</small> : null}
        </button>
      </h3>
      {open && <div className="fold-body">{children}</div>}
    </section>
  );
}

/* ---------- Headlines: the 3–4 numbers each tab leads with ---------- */

interface Tile {
  label: string;
  value: string;
  sub?: string;
  indicator?: IndicatorKey;
  /** Shown in place when the tile is clicked */
  detail?: ReactNode;
}

/** Tiles show the gist of a long value ("Portuguese; Mirandese (…)" → "Portuguese"); the rest is in the detail. */
const brief = (v: string) => (v.length > 22 ? v.split(/[;(]/)[0].trim() || v : v);

function Headlines({ tiles, onDeepDive, max = 4 }: { tiles: Tile[]; onDeepDive?: () => void; max?: number }) {
  const [open, setOpen] = useState<number | null>(null);
  const active = open !== null ? tiles[open] : null;
  return (
    <div className="headlines">
      <div className="tiles">
        {tiles.slice(0, max).map((t, i) => (
          <button key={t.label} className={`tile${open === i ? ' active' : ''}`} onClick={() => setOpen(open === i ? null : i)} aria-expanded={open === i}>
            <span className="tile-label">{t.label}</span>
            <span className={`tile-value${brief(t.value).length > 14 ? ' long' : ''}`}>{brief(t.value)}</span>
            {t.indicator ? <RankTag indicator={t.indicator} /> : t.sub ? <span className="tile-sub">{t.sub}</span> : null}
          </button>
        ))}
      </div>
      {active?.detail && <div className="tile-detail">{active.detail}</div>}
      {onDeepDive && (
        <button className="deep-dive" onClick={onDeepDive}>
          <svg viewBox="0 0 24 24" aria-hidden><path d="M3 20h18M4 16l5-6 4 3 7-8" /></svg>
          Trends &amp; world ranks
        </button>
      )}
    </div>
  );
}

const statTile = (s: Stat): Tile => ({
  label: s.label,
  value: s.value,
  indicator: s.indicator,
  detail: <><strong><Seal c={s.confidence} /> {s.label}: {s.value}</strong><StatMeta stat={s} /></>,
});

/** Picks the headline stats: marked ones first, then by preferred indicators, then in ledger order. */
function pickHeadlines(sections: StatSection[], prefer: IndicatorKey[]): Tile[] {
  const all = sections.flatMap((s) => s.stats ?? []);
  const marked = all.filter((s) => s.headline);
  const byIndicator = prefer.map((k) => all.find((s) => s.indicator === k)).filter((s): s is Stat => Boolean(s));
  const picked = [...new Set([...marked, ...byIndicator, ...all])].slice(0, 4);
  return picked.map(statTile);
}

const sectionCount = (s: StatSection) => (s.stats?.length ?? 0) + (s.items?.length ?? 0) + (s.bars?.length ?? 0);

function Bar({ bar }: { bar: ShareBar }) {
  return (
    <div className="share">
      <div className="share-title">
        <Seal c={bar.confidence} /> {bar.title} {bar.year && <span className="year">{bar.year}</span>}
      </div>
      <div className="share-bar">
        {bar.segments.map((s) => (
          <div key={s.label} style={{ width: `${s.value}%`, background: s.color }} title={`${s.label}: ${s.value}%`} />
        ))}
      </div>
      <div className="share-legend">
        {bar.segments.map((s) => (
          <span key={s.label}>
            <i style={{ background: s.color }} /> {s.label} <b>{s.value}%</b>
          </span>
        ))}
      </div>
      <SourceLink source={bar.source} />
    </div>
  );
}

/**
 * A name whose description shows on hover (desktop) or on tap (phone), to keep the ledger short.
 * God mode prints the description inline instead.
 */
function Tip({ as: Tag = 'div', className = '', text, children }: { as?: 'div' | 'li'; className?: string; text: string; children: ReactNode }) {
  const god = useGodMode();
  const [open, setOpen] = useState(false);
  if (god) {
    return <Tag className={className}>{children}<p className="tip-inline">{text}</p></Tag>;
  }
  return (
    <Tag
      className={`tip ${className}${open ? ' open' : ''}`}
      tabIndex={0}
      onClick={() => setOpen((o) => !o)}
      onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && (e.preventDefault(), setOpen((o) => !o))}
      onPointerLeave={(e) => e.pointerType === 'mouse' && setOpen(false)}
      aria-expanded={open}
    >
      {children}
      <span className="tip-pop" role="tooltip">{text}</span>
    </Tag>
  );
}

/** A section's introduction, folded into a small "About" hint. */
function Intro({ text }: { text: string }) {
  return (
    <Tip className="intro-tip" text={text}>
      <span className="about">ⓘ About this</span>
    </Tip>
  );
}

function Section({ section }: { section: StatSection }) {
  return (
    <>
      {section.intro && <Intro text={section.intro} />}
      {section.bars?.map((b) => <Bar key={b.title} bar={b} />)}
      {section.stats && <Capped>{section.stats.map((s) => <StatRow key={s.label} stat={s} />)}</Capped>}
      {section.items && (
        <ol className="roster">
          <Capped>
            {section.items.map((i) => (
              <Tip as="li" key={i.name} text={i.detail}>
                <strong>{i.name}</strong>
              </Tip>
            ))}
          </Capped>
        </ol>
      )}
    </>
  );
}

function SectionFold({ section }: { section: StatSection }) {
  return (
    <Fold title={section.title} count={sectionCount(section)}>
      <Section section={section} />
    </Fold>
  );
}

function PoliticsView({ country }: { country: CountryProfile }) {
  const p = country.politics;
  const govSeats = p.parliament.parties.filter((x) => x.inGovernment).reduce((a, x) => a + x.seats, 0);
  const majority = Math.floor(p.parliament.seats / 2) + 1;
  const tiles: Tile[] = [
    { label: p.headOfGovernment.title, value: p.headOfGovernment.name, sub: `${p.headOfGovernment.party} · since ${p.headOfGovernment.since}`,
      detail: <p>{p.system}. {p.headOfState.title}: <b>{p.headOfState.name}</b> (since {p.headOfState.since}).</p> },
    { label: 'Government seats', value: `${govSeats} of ${p.parliament.seats}`, sub: govSeats < majority ? 'minority' : 'majority',
      detail: <p>A majority needs {majority} seats in the {p.parliament.name}. Last election {p.parliament.lastElection}.</p> },
    { label: 'Next election', value: p.parliament.nextElection, sub: `last ${p.parliament.lastElection}` },
    { label: 'Laws charted', value: String(p.laws.length), sub: `${p.laws.filter((l) => l.status === 'legal').length} legal`,
      detail: <p>{p.laws.map((l) => `${l.topic}: ${l.status}`).join(' · ')}</p> },
  ];
  return (
    <>
      <Headlines tiles={tiles} />

      <Fold title="Court & Crown" count={2}>
        <div className="stat"><div className="stat-line"><span className="stat-label">System</span><span className="stat-dots" /><span className="stat-value">{p.system}</span></div></div>
        <div className="ruler">
          <div><small>{p.headOfState.title}</small><strong>{p.headOfState.name}</strong><span>since {p.headOfState.since}</span></div>
          <div><small>{p.headOfGovernment.title}</small><strong>{p.headOfGovernment.name}</strong><span>{p.headOfGovernment.party} · since {p.headOfGovernment.since}</span></div>
        </div>
      </Fold>

      <Fold title={p.parliament.name} count={p.parliament.parties.length}>
        <Hemicycle parties={p.parliament.parties} total={p.parliament.seats} />
        <p className="intro center">
          {p.parliament.seats} seats · majority {majority} · government holds <b>{govSeats}</b>
          {govSeats < majority ? ' (minority)' : ''}
          <br />Last election {p.parliament.lastElection} · next due {p.parliament.nextElection}
        </p>
        <ul className="parties">
          {p.parliament.parties.map((party) => (
            <li key={party.short}>
              <i style={{ background: party.color }} />
              <span className="party-name">
                <span>{party.name} {party.inGovernment && <em title="In government">♛</em>}</span>
                <small>{party.ideology}</small>
              </span>
              <b>{party.seats}</b>
            </li>
          ))}
        </ul>
        <SourceLink source={p.parliament.source} />
      </Fold>

      <Fold title="Prevailing ideas" count={p.ideas.length}>
        <Capped cap={3}>
          {p.ideas.map((i) => (
            <Tip className="idea" key={i.title} text={i.text}>
              <strong>{i.title}</strong>
            </Tip>
          ))}
        </Capped>
      </Fold>

      <Fold title="Laws of the realm" count={p.laws.length}>
        <ul className="laws">
          <Capped>
            {p.laws.map((l) => (
              <Tip as="li" key={l.topic} text={l.summary}>
                <span className={`law-badge law-${l.status}`}>{l.status}</span>
                <div>
                  <strong><Seal c={l.confidence} /> {l.topic}</strong>
                  {l.since && <span className="year">{l.since}</span>}
                </div>
              </Tip>
            ))}
          </Capped>
        </ul>
        <div className="source-list">
          {p.lawSources.map((s) => <SourceLink key={s.url} source={s} />)}
        </div>
      </Fold>
    </>
  );
}

function CultureView({ country }: { country: CountryProfile }) {
  const god = useGodMode();
  const c = country.culture;
  const r = c.gastronomy.ranking;
  const dish = c.gastronomy.dishes[0];
  const music = c.music[0];
  const custom = c.customs.stats?.[0];
  const tiles: Tile[] = [
    ...(r ? [{ label: 'Cuisine', value: `${ordinal(r.rank)} of ${r.of}`, sub: 'TasteAtlas', detail: <p>{r.edition} <SourceLink source={r.source} /></p> }] : []),
    ...(dish ? [{ label: 'Signature dish', value: dish.name, detail: <p>{dish.detail}</p> }] : []),
    ...(music ? [{ label: 'Music', value: music.name, detail: <p>{music.detail}</p> }] : []),
    ...(custom ? [statTile(custom)] : []),
  ];
  return (
    <>
      <Headlines tiles={tiles} />

      <SectionFold section={c.customs} />

      <Fold title="Gastronomy" count={c.gastronomy.dishes.length}>
        {r && (
          <div className="rank-medal">
            <div className="medal"><small>No.</small>{r.rank}</div>
            <div>
              <strong>{ordinal(r.rank)} best cuisine of {r.of}</strong>
              <span>{r.edition}</span>
              <SourceLink source={r.source} />
            </div>
          </div>
        )}
        <ol className="roster">
          <Capped>
            {c.gastronomy.dishes.map((d) => (
              <Tip as="li" key={d.name} text={d.detail}><strong>{d.name}</strong></Tip>
            ))}
          </Capped>
        </ol>
      </Fold>

      <Fold title="Music" count={c.music.length}>
        <Capped cap={3}>
          {c.music.map((m) => (
            <Tip className="idea" key={m.name} text={m.detail}><strong>{m.name}</strong></Tip>
          ))}
        </Capped>
      </Fold>

      <Fold title="Chronicle" count={c.history.length}>
        <ol className="timeline">
          <Capped>
            {c.history.map((h) => (
              <li key={h.year}><span className="when">{h.year}</span><p>{h.event}</p></li>
            ))}
          </Capped>
        </ol>
      </Fold>

      <Fold title="Temperament" count={c.behaviour.dimensions.length}>
        <Intro text="How people tend to behave at work and in life, each on a 0–100 scale between two poles." />
        {c.behaviour.dimensions.map((d) => (
          <div className="dimension" key={d.id}>
            {d.note ? (
              <Tip className="dimension-head" text={`${d.note}${d.year ? ` (${d.year})` : ''}`}><span>{d.name}</span><b>{d.score}</b></Tip>
            ) : (
              <div className="dimension-head"><span>{d.name}</span><b>{d.score}</b></div>
            )}
            <div className="dimension-row">
              <TemperamentIcon id={d.id} end="low" />
              <div className="dimension-track">
                <div className="dimension-fill" style={{ width: `${d.score}%` }} />
                <div className="dimension-marker" style={{ left: `${d.score}%` }} />
              </div>
              <TemperamentIcon id={d.id} end="high" />
            </div>
            <div className="dimension-ends"><span>{d.low}</span><span>{d.high}</span></div>
            {god && (d.note || d.source) && (
              <div className="stat-meta flush">
                {d.year && <span className="year">{d.year}</span>}
                {d.note && <span>{d.note}</span>}
                <SourceLink source={d.source} />
              </div>
            )}
          </div>
        ))}
        <SourceLink source={c.behaviour.source} />
        <div style={{ marginTop: '0.8rem' }}>
          <Capped cap={3}>
            {c.behaviour.traits.map((t) => (
              <Tip className="idea" key={t.title} text={t.text}><strong>{t.title}</strong></Tip>
            ))}
          </Capped>
        </div>
      </Fold>
    </>
  );
}

function GeographyView({ country }: { country: CountryProfile }) {
  const g = country.geography;
  return (
    <>
      <Headlines tiles={pickHeadlines(g.sections, ['area', 'forest'])} />
      {g.sections.map((s, i) => (
        <div key={s.title}>
          <SectionFold section={s} />
          {i === 1 && g.climateNormals && (
            <Fold title={`Climate of ${g.climateNormals.city}`}>
              <ClimateChart normals={g.climateNormals} />
              <div className="stat-meta flush">
                <span className="year">{g.climateNormals.period}</span>
                <SourceLink source={g.climateNormals.source} />
              </div>
            </Fold>
          )}
        </div>
      ))}
      {g.landscapes && (
        <Fold title="Landscapes" count={g.landscapes.length}>
          <Capped cap={3}>
            {g.landscapes.map((l) => (
              <Tip className="idea" key={l.name} text={l.detail}><strong>{l.name}</strong></Tip>
            ))}
          </Capped>
        </Fold>
      )}
    </>
  );
}

/** Every source cited anywhere in a country's ledger, for God mode's "All sources" list. */
function collectSources(value: unknown, out = new Map<string, Source>()): Map<string, Source> {
  if (Array.isArray(value)) value.forEach((v) => collectSources(v, out));
  else if (value && typeof value === 'object') {
    const o = value as Record<string, unknown>;
    if (typeof o.url === 'string' && typeof o.name === 'string') out.set(o.url, { name: o.name, url: o.url });
    else Object.values(o).forEach((v) => collectSources(v, out));
  }
  return out;
}

/** The default view when a country opens: its basic stats at a glance, before any section is picked. */
function OverviewView({ country, onDeepDive }: { country: CountryProfile; onDeepDive: () => void }) {
  const all = [...country.economy, ...country.population, ...country.geography.sections, country.culture.customs].flatMap((s) => s.stats ?? []);
  const byIndicator = (k: IndicatorKey) => all.find((s) => s.indicator === k);
  const byLabel = (l: string) => all.find((s) => s.label === l);
  const tiles = (['population', 'gdpPerCapita', 'gdpGrowth', 'area', 'lifeExpectancy', 'unemployment'] as IndicatorKey[])
    .map(byIndicator)
    .filter((s): s is Stat => Boolean(s))
    .map(statTile);
  const p = country.politics;
  const facts: [string, string][] = [
    ['Capital', country.capital],
    [p.headOfGovernment.title, p.headOfGovernment.name],
    ['System', p.system],
    ...(['Languages', 'Currency'].map((l) => [l, byLabel(l)?.value]).filter((x): x is [string, string] => Boolean(x[1]))),
  ];
  return (
    <>
      <Headlines tiles={tiles} max={6} onDeepDive={onDeepDive} />
      <dl className="overview-facts">
        {facts.map(([k, v]) => (
          <div key={k}><dt>{k}</dt><dd>{brief(v)}</dd></div>
        ))}
      </dl>
      <p className="overview-hint">Pick a section above to read more of the ledger.</p>
    </>
  );
}

interface Props {
  country: CountryProfile | null;
  fallbackName: string;
  onClose: () => void;
  onOpenTrends: () => void;
}

export function CountryPanel({ country, fallbackName, onClose, onOpenTrends }: Props) {
  // No tab selected = the overview. Clicking the open tab again goes back to it.
  const [tab, setTab] = useState<Tab | null>(null);
  const god = useGodMode();
  const fact = country ? factOfTheDay(country) : null;
  // Remount the ledger when the mode changes, so folds open (God) or close (observer) together
  const modeKey = god ? 'god' : 'observer';

  return (
    <aside className={`panel${god ? ' god' : ''}`} aria-label={`${country?.name ?? fallbackName} ledger`}>
      <div className="panel-inner">
        <button className="close" onClick={onClose} aria-label="Close">✕</button>
        <header className="panel-head">
          <div className="crest">{country?.flag ?? '⚑'}</div>
          <div>
            <h2>{country?.name ?? fallbackName}</h2>
            {country && <p className="subtitle">{country.nativeName} · Capital: {country.capital}</p>}
          </div>
        </header>
        {fact && (
          <div className="fact" title="Changes every day">
            <span className="fact-label">Fact of the day</span>
            <p>{fact}</p>
          </div>
        )}

        {!country ? (
          <div className="uncharted">
            <p>Our cartographers have not yet charted this land.</p>
            <p className="intro">Only Portugal has a full ledger so far. More nations will be added.</p>
          </div>
        ) : (
          <>
            <nav className="tabs">
              {TABS.map((t) => (
                <button key={t.id} className={tab === t.id ? 'active' : ''} onClick={() => setTab(tab === t.id ? null : t.id)} aria-pressed={tab === t.id}>
                  <svg viewBox="0 0 24 24" aria-hidden><path d={t.icon} /></svg>
                  {t.label}
                </button>
              ))}
            </nav>
            <CountryCode.Provider value={country.iso3}>
              <div className="ledger" key={(tab ?? 'overview') + modeKey}>
                {tab === null && <OverviewView country={country} onDeepDive={onOpenTrends} />}
                {tab === 'economy' && (
                  <>
                    <Headlines tiles={pickHeadlines(country.economy, ['gdpPerCapita', 'gdpGrowth', 'unemployment', 'debt'])} onDeepDive={onOpenTrends} />
                    {country.economy.map((s) => <SectionFold key={s.title} section={s} />)}
                  </>
                )}
                {tab === 'politics' && <PoliticsView country={country} />}
                {tab === 'population' && (
                  <>
                    <Headlines tiles={pickHeadlines(country.population, ['population', 'lifeExpectancy', 'fertility'])} onDeepDive={onOpenTrends} />
                    {country.population.map((s) => <SectionFold key={s.title} section={s} />)}
                  </>
                )}
                {tab === 'geography' && <GeographyView country={country} />}
                {tab === 'culture' && <CultureView country={country} />}
                {god && (
                  <Fold title="All sources" count={collectSources(country).size}>
                    <div className="source-list column">
                      {[...collectSources(country).values()].map((s) => <SourceLink key={s.url} source={s} />)}
                    </div>
                  </Fold>
                )}
              </div>
            </CountryCode.Provider>
            <footer className="panel-foot">
              <span><Seal c="official" /> official</span>
              <span><Seal c="computed" /> calculated</span>
              <span><Seal c="estimate" /> estimate</span>
              <span className="updated">Reviewed {country.updated}</span>
            </footer>
          </>
        )}
      </div>
    </aside>
  );
}
