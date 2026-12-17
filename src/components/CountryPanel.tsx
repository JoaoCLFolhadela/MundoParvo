import { createContext, useContext, useState, type ReactNode } from 'react';
import type { Company, CountryProfile, Confidence, HeritageSite, Leader, ShareBar, Stat, StatSection, Source } from '../data/types';
import { formatValue, latest, latestRank, type IndicatorKey, type Point, type Unit } from '../data/indicators';
import { Sparkline } from './TrendsWindow';
import { factOfTheDay } from '../data/factOfTheDay';
import { useIndicators } from '../hooks/useIndicators';
import { useGodMode } from '../hooks/useExplorer';
import { ClimateChart } from './ClimateChart';
import { Hemicycle } from './Hemicycle';
import { TemperamentIcon } from './TemperamentIcons';
import { TEMPERAMENT_INFO } from '../data/temperament';
import { useMoney } from '../hooks/useCurrency';
import { convertText } from '../data/money';
import { RankLaurel } from './RankLaurel';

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

/** World-rank laurel ("34th of 190" on hover/tap), from the World Bank / IMF snapshot. */
function RankTag({ indicator }: { indicator: string }) {
  const iso3 = useContext(CountryCode);
  const data = useIndicators();
  if (!data) return null;
  const r = latestRank(data, indicator, iso3);
  if (!r) return null;
  return <RankLaurel rank={r.rank} of={r.of} />;
}

/** A ledger line. Its year, note, rank and source unfold in place on click (always shown in God mode). */
function StatRow({ stat, rank }: { stat: Stat; rank?: { rank: number; of: number } }) {
  const god = useGodMode();
  const value = convertText(stat.value, useMoney());
  // Details start folded (open in God mode); the small arrow after the name toggles them
  const [open, setOpen] = useState(god);
  const hasMeta = Boolean(stat.year || stat.note || stat.source);
  const shown = hasMeta && open;
  // Grid: seal | name (rank and details beneath it) | value
  return (
    <div
      className={`stat${hasMeta ? ' expandable' : ''}${shown ? ' open' : ''}`}
      onClick={hasMeta ? () => setOpen((o) => !o) : undefined}
      role={hasMeta ? 'button' : undefined}
      aria-expanded={hasMeta ? open : undefined}
    >
      <Seal c={stat.confidence} />
      <span className="stat-label">
        {stat.label}
        {hasMeta && <span className="stat-toggle" aria-hidden>{open ? '▾' : '▸'}</span>}
      </span>
      <span className={`stat-value${value.length <= 18 ? ' short' : ''}`}>{value}</span>
      {rank ? <div className="stat-rank"><RankLaurel rank={rank.rank} of={rank.of} /></div>
        : stat.indicator && <div className="stat-rank"><RankTag indicator={stat.indicator} /></div>}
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

/**
 * A ledger section, open by default; its title folds it away.
 */
function Fold({ title, count, children }: { title: string; count?: number; children: ReactNode }) {
  const [open, setOpen] = useState(true);
  return (
    <section className={`ledger-section fold${open ? ' open' : ''}`}>
      <h3>
        <button onClick={() => setOpen((o) => !o)} aria-expanded={open}>
          {title}
          {!open && count ? <small>{count}</small> : null}
        </button>
      </h3>
      {open && <div className="fold-body">{children}</div>}
    </section>
  );
}

/** Tiles show the gist of a long value ("Portuguese; Mirandese (…)" → "Portuguese"); the rest is in the detail. */
const brief = (v: string) => (v.length > 22 ? v.split(/[;(]/)[0].trim() || v : v);
const sectionCount = (s: StatSection) => (s.stats?.length ?? 0) + (s.items?.length ?? 0) + (s.bars?.length ?? 0);

/** A split bar. Its year, note and source unfold on click, like a ledger line. */
function Bar({ bar }: { bar: ShareBar }) {
  const god = useGodMode();
  const [open, setOpen] = useState(god);
  // One decimal for every segment when any has one, so "16.0%" never shows as "16%" beside "15.6%"
  const dp = bar.segments.some((s) => !Number.isInteger(s.value)) ? 1 : 0;
  return (
    <div className={`share${open ? ' open' : ''}`} onClick={() => setOpen((o) => !o)} role="button" aria-expanded={open}>
      <div className="share-title">
        {bar.title}<span className="stat-toggle" aria-hidden>{open ? '▾' : '▸'}</span>
      </div>
      <div className="share-bar">
        {bar.segments.map((s) => (
          <div key={s.label} style={{ width: `${s.value}%`, background: s.color }} title={`${s.label}: ${s.value.toFixed(dp)}%`} />
        ))}
      </div>
      <div className="share-legend">
        {bar.segments.map((s) => (
          <span key={s.label}>
            <i style={{ background: s.color }} /> {s.label} <b>{s.value.toFixed(dp)}%</b>
          </span>
        ))}
      </div>
      {open && (
        <div className="stat-meta flush">
          <Seal c={bar.confidence} />
          {bar.year && <span className="year">{bar.year}</span>}
          {bar.note && <span>{bar.note}</span>}
          <SourceLink source={bar.source} />
        </div>
      )}
    </div>
  );
}

/** A slice path for a pie of radius 1 centred on 0,0, from fraction a to b of the turn (clockwise from 12 o'clock). */
function slice(a: number, b: number) {
  if (b - a >= 0.9999) return 'M0,-1A1,1 0 1 1 0,1A1,1 0 1 1 0,-1Z';
  const pt = (f: number) => `${Math.sin(f * 2 * Math.PI).toFixed(4)},${(-Math.cos(f * 2 * Math.PI)).toFixed(4)}`;
  return `M0,0L${pt(a)}A1,1 0 ${b - a > 0.5 ? 1 : 0} 1 ${pt(b)}Z`;
}

/**
 * A split shown as a pie. Only the title and the largest slice show at a glance; hovering (or tapping)
 * a slice names it, and hovering the pie shows the whole legend. The title unfolds year, note and source.
 */
function Pie({ bar }: { bar: ShareBar }) {
  const god = useGodMode();
  const [open, setOpen] = useState(god);
  const [active, setActive] = useState<number | null>(null);
  const dp = bar.segments.some((s) => !Number.isInteger(s.value)) ? 1 : 0;
  const total = bar.segments.reduce((a, s) => a + s.value, 0);
  const ends = bar.segments.map((_, i) => bar.segments.slice(0, i + 1).reduce((a, s) => a + s.value, 0) / total);
  const arcs = ends.map((end, i) => slice(i ? ends[i - 1] : 0, end));
  // At a glance, name the largest slice that is not a catch-all "other"
  const named = (i: number) => !/other/i.test(bar.segments[i].label);
  const top = bar.segments.reduce((m, s, i) => (named(i) && (!named(m) || s.value > bar.segments[m].value) ? i : m), 0);
  const shown = bar.segments[active ?? top];
  return (
    <div className={`pie${open ? ' open' : ''}`}>
      <button className="share-title" onClick={() => setOpen((o) => !o)} aria-expanded={open}>
        {bar.title}<span className="stat-toggle" aria-hidden>{open ? '▾' : '▸'}</span>
      </button>
      <div className="pie-body" onPointerLeave={() => setActive(null)}>
        <svg viewBox="-1.08 -1.08 2.16 2.16" role="img" aria-label={bar.segments.map((s) => `${s.label} ${s.value.toFixed(dp)}%`).join(', ')}>
          <circle r="1.05" className="pie-rim" />
          {bar.segments.map((s, i) => (
            <path
              key={s.label}
              d={arcs[i]}
              fill={s.color}
              className={active === i ? 'on' : ''}
              onPointerEnter={() => setActive(i)}
              onClick={() => setActive((x) => (x === i ? null : i))}
            />
          ))}
        </svg>
        <div className="pie-legend" role="tooltip">
          {bar.segments.map((s, i) => (
            <span key={s.label} className={active === i ? 'on' : ''}>
              <i style={{ background: s.color }} /> {s.label} <b>{s.value.toFixed(dp)}%</b>
            </span>
          ))}
        </div>
      </div>
      <div className="pie-caption">
        <i style={{ background: shown.color }} /> {shown.label} <b>{shown.value.toFixed(dp)}%</b>
      </div>
      {open && (
        <div className="stat-meta flush">
          <Seal c={bar.confidence} />
          {bar.year && <span className="year">{bar.year}</span>}
          {bar.note && <span>{bar.note}</span>}
          <SourceLink source={bar.source} />
        </div>
      )}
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

/** A company card: logo, name and revenue only; sector, year, profit and caveats unfold on click. */
function CompanyCard({ company: c }: { company: Company }) {
  const god = useGodMode();
  const money = useMoney();
  const [open, setOpen] = useState(god);
  return (
    <div className={`company${open ? ' open' : ''}`} onClick={() => setOpen((o) => !o)} role="button" aria-expanded={open}>
      {c.logo ? (
        <div className="company-logo"><img src={c.logo} alt="" loading="lazy" /></div>
      ) : (
        <div className="company-crest" style={{ background: c.color }} aria-hidden>{c.initials}</div>
      )}
      <strong className="company-name">{c.name}<span className="stat-toggle" aria-hidden>{open ? '▾' : '▸'}</span></strong>
      <b className="company-figure">{convertText(c.figure, money)}</b>
      {open && (
          <div className="company-more">
            <span className="company-sector">{c.sector} · {c.figureLabel}</span>
            {c.detail && <span>{c.detail}</span>}
            <div className="stat-meta flush">
              <Seal c={c.confidence} />
              {c.note && <span>{c.note}</span>}
              {c.source ? <SourceLink source={c.source} /> : c.sourceName && <span className="source">✒ {c.sourceName}</span>}
            </div>
          </div>
      )}
    </div>
  );
}

/** UNESCO World Heritage: picture cards; a click shows the story in place. */
function HeritageCard({ site }: { site: HeritageSite }) {
  const [open, setOpen] = useState(false);
  return (
    <figure className={`heritage${open ? ' open' : ''}`} onClick={() => setOpen((o) => !o)} role="button" aria-expanded={open}>
      <img src={site.image} alt={site.name} loading="lazy" />
      <figcaption>
        <strong>{site.name}</strong>
        <span>{site.place} · {site.inscribed}</span>
        {open && (
          <>
            <p>{site.detail}</p>
            <span className="heritage-credit">
              Photo: <a href={site.imagePage} target="_blank" rel="noreferrer" onClick={(e) => e.stopPropagation()}>{site.imageCredit}</a>
              {site.wiki && <> · <a href={site.wiki} target="_blank" rel="noreferrer" onClick={(e) => e.stopPropagation()}>Wikipedia</a></>}
            </span>
          </>
        )}
      </figcaption>
    </figure>
  );
}

function Section({ section }: { section: StatSection }) {
  return (
    <>
      {/* Companies lead; their share of the economy follows under its own small heading */}
      {section.companies && (
        <div className="companies">
          {section.companies.map((c) => <CompanyCard key={c.name} company={c} />)}
        </div>
      )}
      {section.shareTitle && <h4 className="subhead">{section.shareTitle}</h4>}
      {section.intro && <Intro text={section.intro} />}
      {/* Headline rows (ranked ones first) lead; breakdown bars and lists follow them */}
      {section.stats?.map((s) => <StatRow key={s.label} stat={s} />)}
      {section.bars?.some((b) => b.pie) && (
        <div className="pies">{section.bars.filter((b) => b.pie).map((b) => <Pie key={b.title} bar={b} />)}</div>
      )}
      {section.bars?.filter((b) => !b.pie).map((b) => <Bar key={b.title} bar={b} />)}
      {section.items && (
        <ol className="roster">
            {section.items.map((i) => (
              <Tip as="li" key={i.name} text={i.detail}>
                <strong>{i.name}</strong>
              </Tip>
            ))}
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

/** Title and name only; portrait, bio and dates appear on hover (tap on phone). */
function LeaderCard({ leader, detail }: { leader: Leader; detail?: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div
      className={`leader${open ? ' open' : ''}`}
      tabIndex={0}
      onClick={() => setOpen((o) => !o)}
      onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && (e.preventDefault(), setOpen((o) => !o))}
      onPointerLeave={(e) => e.pointerType === 'mouse' && setOpen(false)}
      aria-expanded={open}
    >
      <small>{leader.title}</small>
      <strong>{leader.name}</strong>
      <div className="leader-pop" role="tooltip">
        {leader.portrait && (
          <figure>
            <img src={leader.portrait} alt={`Portrait of ${leader.name}`} />
            {leader.portraitCredit && <figcaption>{leader.portraitCredit}</figcaption>}
          </figure>
        )}
        <div>
          <strong>{leader.name}</strong>
          <span className="leader-since">{leader.title} since {leader.since}{detail ? ` · ${detail}` : ''}</span>
          {leader.bio && <p>{leader.bio}</p>}
          {leader.wiki && <a className="source" href={leader.wiki} target="_blank" rel="noreferrer" onClick={(e) => e.stopPropagation()}>✒ Wikipedia</a>}
        </div>
      </div>
    </div>
  );
}

function PoliticsView({ country }: { country: CountryProfile }) {
  const p = country.politics;
  const govSeats = p.parliament.parties.filter((x) => x.inGovernment).reduce((a, x) => a + x.seats, 0);
  const majority = Math.floor(p.parliament.seats / 2) + 1;
  return (
    <>

      <Fold title="Court & Crown" count={2}>
        {p.systemDefinition ? (
          <Tip className="stat system-row" text={p.systemDefinition}>
            <span aria-hidden /><span className="stat-label">System</span><strong className="stat-value">{p.system}</strong>
          </Tip>
        ) : (
          <div className="stat system-row"><span aria-hidden /><span className="stat-label">System</span><span className="stat-value">{p.system}</span></div>
        )}
        <div className="ruler">
          <LeaderCard leader={p.headOfState} />
          <LeaderCard leader={p.headOfGovernment} detail={p.headOfGovernment.party} />
        </div>
        {p.power && (
          <div className="power">
            <h4 className="subhead">Who holds power</h4>
            <ol className="power-list">
              {p.power.holders.map((h) => (
                <Tip as="li" key={h.name} text={h.detail}>
                  <strong>{h.name}</strong>
                  <span>{h.role}</span>
                </Tip>
              ))}
            </ol>
            <SourceLink source={p.power.source} />
          </div>
        )}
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
          {p.ideas.map((i) => (
            <Tip className="idea" key={i.title} text={i.text}>
              <strong>{i.title}</strong>
            </Tip>
          ))}
      </Fold>

      <Fold title="Laws of the realm" count={p.laws.length}>
        <ul className="laws">
            {p.laws.map((l) => (
              <Tip as="li" key={l.topic} text={l.summary}>
                <span className={`law-badge law-${l.status}`}>{l.status}</span>
                <div>
                  <strong><Seal c={l.confidence} /> {l.topic}</strong>
                  {l.since && <span className="year">{l.since}</span>}
                </div>
              </Tip>
            ))}
        </ul>
        <div className="source-list">
          {p.lawSources.map((s) => <SourceLink key={s.url} source={s} />)}
        </div>
      </Fold>
    </>
  );
}

type Dim = CountryProfile['culture']['behaviour']['dimensions'][number];

/** One Temperament axis; hovering (or tapping) the name explains it in a line or two. */
function Dimension({ d }: { d: Dim }) {
  const god = useGodMode();
  const tip = [TEMPERAMENT_INFO[d.id], d.example].filter(Boolean).join(' ');
  return (
    <div className="dimension">
      <Tip className="dimension-head" text={tip}><span>{d.name}</span><b>{d.score}</b></Tip>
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
  );
}

const COURSE = { starter: 'Starter', main: 'Main', dessert: 'Dessert' } as const;

function CultureView({ country }: { country: CountryProfile }) {
  const c = country.culture;
  const r = c.gastronomy.ranking;
  return (
    <>

      <SectionFold section={c.customs} />

      <Fold title="Temperament" count={c.behaviour.dimensions.length}>
        <Intro text="How people tend to behave at work and in life, each on a 0–100 scale between two poles. Scores compare countries with each other: 50 is the middle, not the average person. Hover a trait to see what it means." />
        {c.behaviour.dimensions.map((d) => <Dimension key={d.id} d={d} />)}
        <SourceLink source={c.behaviour.source} />
        <div style={{ marginTop: '0.8rem' }}>
            {c.behaviour.traits.map((t) => (
              <Tip className="idea" key={t.title} text={t.text}><strong>{t.title}</strong></Tip>
            ))}
        </div>
      </Fold>

      <Fold title="Chronicle" count={c.history.length}>
        <ol className="timeline">
            {c.history.map((h) => (
              <li key={h.year}><span className="when">{h.year}</span><p>{h.event}</p></li>
            ))}
        </ol>
      </Fold>

      <Fold title="Gastronomy" count={c.gastronomy.dishes.length}>
        {r && (
          <StatRow
            rank={r}
            stat={{
              label: 'Cuisine',
              value: `${r.score.toFixed(2)} of 5`,
              year: r.edition,
              confidence: 'official',
              source: r.source,
            }}
          />
        )}
        <ol className="dishes">
            {c.gastronomy.dishes.map((d) => (
              <li key={d.course}>
                {d.image && <img src={d.image} alt={d.name} loading="lazy" />}
                <div>
                  <small className="course">{COURSE[d.course]}</small>
                  <Tip text={d.imageCredit ? `${d.detail.replace(/\.$/, '')}. Photo: ${d.imageCredit}, Wikimedia Commons.` : d.detail}><strong>{d.name}</strong></Tip>
                </div>
              </li>
            ))}
        </ol>
      </Fold>

      <Fold title="Music" count={c.music.length}>
          {c.music.map((m) => (
            <Tip className="idea" key={m.name} text={m.detail}><strong>{m.name}</strong></Tip>
          ))}
      </Fold>

      {c.heritage && (
        <Fold title="World Heritage">
          <p className="heritage-intro">{c.heritage.total} UNESCO sites · the most visited <SourceLink source={c.heritage.source} /></p>
          <div className="heritage-grid">
            {c.heritage.sites.map((h) => <HeritageCard key={h.name} site={h} />)}
          </div>
        </Fold>
      )}
    </>
  );
}

function GeographyView({ country }: { country: CountryProfile }) {
  const g = country.geography;
  // Order: Territory, Climate (+ its chart), Terrain (+ the landscapes it shapes), Land & resources
  return (
    <>
      {g.sections.map((s) => (
        <div key={s.title}>
          <SectionFold section={s} />
          {s.title === 'Climate' && g.climateNormals && (
            <Fold title={`Climate of ${g.climateNormals.city}`}>
              <ClimateChart normals={g.climateNormals} />
              <div className="stat-meta flush">
                <span className="year">{g.climateNormals.period}</span>
                <SourceLink source={g.climateNormals.source} />
              </div>
            </Fold>
          )}
          {s.title === 'Terrain' && g.landscapes && (
            <Fold title="Landscapes" count={g.landscapes.length}>
                {g.landscapes.map((l) => (
                  <Tip className="idea" key={l.name} text={l.detail}><strong>{l.name}</strong></Tip>
                ))}
            </Fold>
          )}
        </div>
      ))}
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
/** Change on the previous year: % for money and counts, plain points for rates and indexes. */
function changeText(points: Point[], unit: Unit) {
  if (points.length < 2) return null;
  const [y1, v1] = points[points.length - 1];
  const [y0, v0] = points[points.length - 2];
  const d = v1 - v0;
  const sign = d >= 0 ? '+' : '−';
  const abs = Math.abs(d);
  const text =
    unit === 'eur' || unit === 'count' ? `${sign}${((abs / Math.abs(v0)) * 100).toFixed(1)}%`
    : unit === 'index' ? `${sign}${abs.toFixed(3)}`
    : unit === 'score' ? `${sign}${abs.toFixed(2)} pts`
    : unit === 'years' ? `${sign}${abs.toFixed(1)} yrs`
    : `${sign}${abs.toFixed(1)} pts`;
  return { text, up: d >= 0, since: y0, year: y1 };
}

const OVERVIEW: { key: IndicatorKey; label: string }[] = [
  { key: 'population', label: 'Population' },
  { key: 'gdpPerCapita', label: 'GDP per person' },
  { key: 'area', label: 'Total area' },
  { key: 'lifeExpectancy', label: 'Life expectancy' },
  { key: 'hdi', label: 'Human development' },
  { key: 'happiness', label: 'Happiness' },
];

/**
 * Overview card: the ledger's own figure where it has one (national sources), else the world series.
 * Clicking shows a 15-year sparkline and the change on the previous year.
 */
function OverviewCard({ k, label, stat, open, onToggle }: { k: IndicatorKey; label: string; stat?: Stat; open: boolean; onToggle: () => void }) {
  const iso3 = useContext(CountryCode);
  const data = useIndicators();
  const ind = data?.indicators[k];
  const series = ind?.series[iso3] ?? [];
  const last = series[series.length - 1];
  const money = useMoney();
  const value = stat ? convertText(stat.value, money) : last && ind ? formatValue(last[1], ind.unit, false, money) : '–';
  const change = ind && k !== 'area' ? changeText(series, ind.unit) : null;
  const density = k === 'area' && data ? latest(data.indicators.population?.series[iso3]) : undefined;
  return (
    <div className={`tile${open ? ' active' : ''}`}>
      <button className="tile-main" onClick={onToggle} aria-expanded={open}>
        <span className="tile-label">{label}<span className="stat-toggle" aria-hidden>{open ? '▾' : '▸'}</span></span>
        <span className={`tile-value${value.length > 14 ? ' long' : ''}`}>{brief(value)}</span>
        {ind && <RankTag indicator={k} />}
      </button>
      {open && ind && (
        <div className="tile-more">
          {k === 'area' ? (
            <span>{density && last ? `${Math.round(density[1] / last[1])} people per km²` : 'Borders rarely move.'}</span>
          ) : (
            <>
              <Sparkline points={series.slice(-15)} color="#a3321f" stretch />
              {change && (
                <span className={`tile-change ${change.up ? 'up' : 'down'}`}>
                  {change.up ? '▲' : '▼'} {change.text} <small>on {change.since}</small>
                </span>
              )}
            </>
          )}
          <small className="tile-src">{last ? `${last[0]} · ` : ''}{ind.source.name}</small>
        </div>
      )}
    </div>
  );
}

/** The default view when a country opens: its basic stats at a glance, before any section is picked. */
function OverviewView({ country }: { country: CountryProfile }) {
  const [open, setOpen] = useState<IndicatorKey | null>(null);
  const all = [...country.economy, ...country.population, ...country.geography.sections, country.culture.customs].flatMap((s) => s.stats ?? []);
  const byLabel = (l: string) => all.find((s) => s.label === l);
  const p = country.politics;
  const facts: [string, string][] = [
    ['Capital', country.capital],
    [p.headOfGovernment.title, p.headOfGovernment.name],
    ['System', p.system],
    ...(['Languages', 'Currency'].map((l) => [l, byLabel(l)?.value]).filter((x): x is [string, string] => Boolean(x[1]))),
  ];
  return (
    <>
      <div className="headlines">
        <div className="tiles">
          {OVERVIEW.map((o) => (
            <OverviewCard
              key={o.key}
              k={o.key}
              label={o.label}
              stat={all.find((s) => s.indicator === o.key)}
              open={open === o.key}
              onToggle={() => setOpen(open === o.key ? null : o.key)}
            />
          ))}
        </div>
      </div>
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
          <div className="crest">{country ? <img src={country.flag} alt={`Flag of ${country.name}`} /> : '⚑'}</div>
          <div>
            <h2>{country?.name ?? fallbackName}</h2>
            {country && <p className="subtitle">{country.nativeName} · Capital: {country.capital}</p>}
          </div>
        </header>
        {country && (
          <button className="trends-btn" onClick={onOpenTrends}>
            <svg viewBox="0 0 24 24" aria-hidden><path d="M3 20h18M4 16l5-6 4 3 7-8" /></svg>
            Open trends &amp; world ranks
          </button>
        )}
        {fact && (
          <div className="fact" title="Changes every day">
            <span className="fact-label">Fact of the day</span>
            <p>{fact}</p>
          </div>
        )}

        {!country ? (
          <div className="uncharted">
            <p>Our cartographers have not yet charted this land.</p>
            <p className="intro">Only Portugal and Germany have a full ledger so far. More nations will be added.</p>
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
                {tab === null && <OverviewView country={country} />}
                {tab === 'economy' && (
                  <>
                    {country.economy.map((s) => <SectionFold key={s.title} section={s} />)}
                  </>
                )}
                {tab === 'politics' && <PoliticsView country={country} />}
                {tab === 'population' && (
                  <>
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
