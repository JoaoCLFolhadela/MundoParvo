import { createContext, useCallback, useContext, useEffect, useLayoutEffect, useMemo, useRef, useState, type ReactNode, type RefObject } from 'react';
import type { Company, CountryProfile, Dress, HeritageSite, Leader, ShareBar, Stat, StatSection, Visitors } from '../data/types';
import { signatureDrink } from '../data/types';
import { formatValue, latest, latestRank, type IndicatorKey, type Point } from '../data/indicators';
import { createPortal } from 'react-dom';
import { Sparkline } from './TrendsWindow';
import { factOfTheDay } from '../data/factOfTheDay';
import { useIndicators } from '../hooks/useIndicators';
import { explorer, useGodMode } from '../hooks/useExplorer';
import { ClimateChart } from './ClimateChart';
import { Hemicycle } from './Hemicycle';
import { compassParties, hasQuadrant, PartyQuadrant, placedParties } from './PartyQuadrant';
import { TemperamentIcon } from './TemperamentIcons';
import { TEMPERAMENT_INFO } from '../data/temperament';
import { useMoney } from '../hooks/useCurrency';
import { convertText } from '../data/money';
import { ledgerStats } from '../data/ledgerStats';
import { RankLaurel } from './RankLaurel';
import { mustCredit } from '../data/photoCredit';
import { SourcesView } from './SourcesView';
import { SourceDot } from './SourceDot';
import { Tip } from './Tip';
import { Term } from './Term';
import { DEFINITIONS, definitionOf } from '../data/definitions';
import { hasFigure } from '../data/microstates';
import { useUncounted } from '../hooks/useUncounted';
import { ReligionToken } from './ReligionIcons';
import { LivingTier } from './LivingTier';
import { clockFor } from '../data/clock';
import { isLandlocked, realmOf, seaZoneRank, useSeaZones } from '../data/eez';
import { useSheetDrag } from '../hooks/useSheetDrag';
import { popPlacement } from '../hooks/placePop';
import { useTapAway } from '../hooks/useTapAway';
import type { LedgerTab } from '../hooks/useCountryLink';
import { ShareButton } from './ShareButton';
import { societySections } from '../data/society';
import { roundFigure } from '../data/round';
import { dietPie, loadDiet, type DietEntry } from '../data/diet';

/** ISO3 of the country whose ledger is open, for world ranks. */
const CountryCode = createContext<string>('');
/** Opens the Trends window on one figure */
const OpenTrends = createContext<(key: IndicatorKey) => void>(() => {});

type Tab = LedgerTab;

const TABS: { id: Tab; label: string; icon: string }[] = [
  { id: 'economy', label: 'Economy', icon: 'M4 18h16M6 18v-6m4 6V8m4 10v-4m4 4V5' },
  { id: 'politics', label: 'Politics', icon: 'M3 9l9-6 9 6zM6 12v5m6-5v5m6-5v5M3 21h18' },
  { id: 'population', label: 'Society', icon: 'M8 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6zm8 0a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM2 20c0-3 3-6 6-6s6 3 6 6m0-5c1-1 2-1 2-1 3 0 6 3 6 6' },
  { id: 'geography', label: 'Land', icon: 'M2 20l7-12 4 6 3-4 6 10z' },
  { id: 'culture', label: 'Culture', icon: 'M4 19V5a2 2 0 0 1 2-2h13v15H6a2 2 0 0 0-2 2 2 2 0 0 0 2 2h13M8 7h7M8 11h5' },
];

/** World-rank laurel ("34th of 190" on hover/tap), from the World Bank / IMF snapshot. */
function RankTag({ indicator }: { indicator: string }) {
  const iso3 = useContext(CountryCode);
  const data = useIndicators();
  const uncounted = useUncounted();
  if (!data) return null;
  const r = latestRank(data, indicator, iso3, uncounted);
  if (!r) return null;
  return <RankLaurel rank={r.rank} of={r.of} />;
}

/** A ledger line: name, value and world rank. Year, notes and source live in the Sources view. */
function StatRow({ stat, rank }: { stat: Stat; rank?: { rank: number; of: number } }) {
  const value = convertText(stat.value, useMoney());
  const iso3 = useContext(CountryCode);
  const data = useIndicators();
  const uncounted = useUncounted();
  const ranked = rank ?? (stat.indicator && data ? latestRank(data, stat.indicator, iso3, uncounted) : null);
  // Grid: rank medal, or the dot where nothing is ranked | name | value
  return (
    <div className="stat ranked" data-row={stat.label}>
      {ranked ? <RankLaurel rank={ranked.rank} of={ranked.of} />
        /* A row with no figure has no source to grade */
        : stat.value === 'No comparable figure' ? <span aria-hidden />
        : <SourceDot c={stat.confidence} label={stat.label} />}
      <span className="stat-label"><Term text={DEFINITIONS[stat.label]}>{stat.label}</Term></span>
      <span className={`stat-value${value.length <= 18 ? ' short' : ''}`} title={stat.year}>{value}</span>
    </div>
  );
}

/**
 * A ledger section, open by default; its title folds it away.
 */
function Fold({ title, count, children }: { title: string; count?: number; children: ReactNode }) {
  const [open, setOpen] = useState(true);
  return (
    <section className={`ledger-section fold${open ? ' open' : ''}`} data-anchor={title}>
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
/** The rows worth drawing: not "Large firms" when a bar below already shows that share (its note stays in Sources). */
const shownStats = (s: StatSection) => (s.stats ?? []).filter((st) => st.label !== 'Large firms' || !s.bars?.some((b) =>
  b.segments.some((g) => g.label.startsWith('Large') && Math.abs(g.value - parseFloat(st.value)) <= 0.5)));

const sectionCount = (s: StatSection) => shownStats(s).length + (s.items?.length ?? 0) + (s.bars?.length ?? 0);

/** A split with no sourced figures stays hidden (its note is still in the Sources view). */
const withFigures = (bars: ShareBar[] = []) => bars.filter((b) => b.segments.length > 0);

/** A split bar. Its year, note and source are in the Sources view. */
function Bar({ bar }: { bar: ShareBar }) {
  // One decimal for every segment when any has one, so "16.0%" never shows as "16%" beside "15.6%"
  const dp = bar.segments.some((s) => !Number.isInteger(s.value)) ? 1 : 0;
  return (
    <div className="share" data-row={bar.title}>
      <div className="share-title"><SourceDot c={bar.confidence} /> <Term text={DEFINITIONS[bar.title]}>{bar.title}</Term>{bar.measure && `, ${bar.measure}`}</div>
      <div className="share-bar">
        {bar.segments.map((s) => (
          <div key={s.label} style={{ width: `${s.value}%`, background: s.color }} title={`${s.label}: ${s.value.toFixed(dp)}%`} />
        ))}
      </div>
      <div className="share-legend">
        {bar.segments.map((s) => (
          <span key={s.label}>
            <i style={{ background: s.color }} /> <Term text={!bar.measure && s.label.startsWith('Large') ? DEFINITIONS['Large firms'] : undefined}>{s.label}</Term> <b>{s.value.toFixed(dp)}%</b>
          </span>
        ))}
      </div>
    </div>
  );
}

/** A slice path for a pie of radius 1 centred on 0,0, from fraction a to b of the turn (clockwise from 12 o'clock). */
function slice(a: number, b: number) {
  if (b - a >= 0.9999) return 'M0,-1A1,1 0 1 1 0,1A1,1 0 1 1 0,-1Z';
  const pt = (f: number) => `${Math.sin(f * 2 * Math.PI).toFixed(4)},${(-Math.cos(f * 2 * Math.PI)).toFixed(4)}`;
  return `M0,0L${pt(a)}A1,1 0 ${b - a > 0.5 ? 1 : 0} 1 ${pt(b)}Z`;
}

/** A legend swatch: the faith token when the slice has a symbol, otherwise a plain square. */
const Swatch = ({ s }: { s: ShareBar['segments'][number] }) =>
  s.icon ? <ReligionToken icon={s.icon} color={s.color} /> : <i style={{ background: s.color }} />;

/** A pure catch-all slice ("Other"), which goes last whatever its size */
const catchAll = (label: string) => /^others?$/i.test(label.trim());

/**
 * A split shown as a pie, slices largest first, clockwise from 12 o'clock.
 * Two side by side show the title, the pie and one line under it: the largest slice, or the slice under the
 * pointer (tap on phone). Tapping the title opens the full legend, in the same order as the slices.
 * A lone pie has room for its legend, so it stands beside the pie, always shown. Year, note and source are in the Sources view.
 */
function Pie({ bar, side }: { bar: ShareBar; side?: boolean }) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<number | null>(null);
  const segs = useMemo(
    () => [...bar.segments].sort((a, b) => Number(catchAll(a.label)) - Number(catchAll(b.label)) || b.value - a.value),
    [bar.segments],
  );
  const dp = segs.some((s) => !Number.isInteger(s.value)) ? 1 : 0;
  const total = segs.reduce((a, s) => a + s.value, 0);
  const ends = segs.map((_, i) => segs.slice(0, i + 1).reduce((a, s) => a + s.value, 0) / total);
  const arcs = ends.map((end, i) => slice(i ? ends[i - 1] : 0, end));
  const shown = segs[active ?? 0];
  const showLegend = side || open;
  return (
    <div className={`pie${open ? ' open' : ''}${side ? ' side' : ''}${active !== null ? ' focus' : ''}`} data-row={bar.title}>
      {side ? (
        <div className="share-title"><SourceDot c={bar.confidence} /> <Term text={DEFINITIONS[bar.title]}>{bar.title}</Term></div>
      ) : (
        <button className="share-title" onClick={() => setOpen((o) => !o)} aria-expanded={open}>
          <SourceDot c={bar.confidence} /> {bar.title}<span className="stat-toggle" aria-hidden>{open ? '▾' : '▸'}</span>
        </button>
      )}
      <div className="pie-row" onPointerLeave={(e) => e.pointerType === 'mouse' && setActive(null)}>
        <div className="pie-body">
          <svg viewBox="-1.08 -1.08 2.16 2.16" role="img" aria-label={segs.map((s) => `${s.label} ${s.value.toFixed(dp)}%`).join(', ')}>
            <circle r="1.05" className="pie-rim" />
            {segs.map((s, i) => (
              <path
                key={s.label}
                d={arcs[i]}
                fill={s.color}
                className={active === i ? 'on' : ''}
                onPointerEnter={(e) => e.pointerType === 'mouse' && setActive(i)}
                onClick={() => setActive((x) => (x === i ? null : i))}
              />
            ))}
          </svg>
        </div>
        {showLegend && (
          <div className="pie-legend">
            {segs.map((s, i) => (
              <span key={s.label} className={active === i ? 'on' : ''} onPointerEnter={(e) => e.pointerType === 'mouse' && setActive(i)}>
                <Swatch s={s} /> <span className="pie-label">{s.label}</span> <b>{s.value.toFixed(dp)}%</b>
              </span>
            ))}
          </div>
        )}
      </div>
      {!showLegend && (
        <div className="pie-caption" aria-live="polite">
          {/* The last word sticks to the value, so a wrapped line never leaves the number alone */}
          <Swatch s={shown} /> {shown.label.replace(/\s*\S+$/, '')}{' '}
          <span className="nowrap">{shown.label.match(/\S+$/)?.[0]} <b>{shown.value.toFixed(dp)}%</b></span>
        </div>
      )}
    </div>
  );
}

/** A company card: logo, name and revenue only; sector and a short line unfold on click. */
function CompanyCard({ company: c }: { company: Company }) {
  const money = useMoney();
  const [open, setOpen] = useState(false);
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
            <span className="company-sector"><SourceDot c={c.confidence} /> {c.sector} · {c.figureLabel}</span>
            {c.detail && <span>{c.detail}</span>}
          </div>
      )}
    </div>
  );
}

interface PictureCardProps {
  name: string;
  /** Small italic line under the name */
  sub: string;
  detail: string;
  image?: string;
  imageCredit?: string;
  imagePage?: string;
  wiki?: string;
  className: string;
  frame?: 'top';
  /** Extra line under `sub` */
  extra?: ReactNode;
  /** Shown after `detail` once the card is open */
  extraOpen?: ReactNode;
  open: boolean;
  onToggle: () => void;
}

/** Which picture card shows its story: the view holds it, so opening one folds the other. */
type CardState = Pick<PictureCardProps, 'open' | 'onToggle'>;

/** Picture card (World Heritage, traditional dress); a click shows the story in place. */
function PictureCard({ name, sub, detail, image, imageCredit, imagePage, wiki, className, extra, extraOpen, open, onToggle, frame }: PictureCardProps) {
  const ref = useRef<HTMLElement>(null);
  // The card that folds may sit above this one and pull it out of sight
  useLayoutEffect(() => {
    if (open) ref.current?.scrollIntoView({ block: 'nearest' });
  }, [open]);
  return (
    <figure ref={ref} className={`${className}${open ? ' open' : ''}`} onClick={onToggle} role="button" aria-expanded={open}>
      {image && <img src={image} alt={name} loading="lazy" className={frame} />}
      <figcaption>
        <strong>{name}</strong>
        <span>{sub}</span>
        {extra}
        {open && (
          <>
            <p>{detail}</p>
            {extraOpen}
            {(mustCredit(imageCredit) || wiki) && (
              <span className="heritage-credit">
                {mustCredit(imageCredit) && <>Photo: <a href={imagePage} target="_blank" rel="noreferrer" onClick={(e) => e.stopPropagation()}>{imageCredit}</a></>}
                {mustCredit(imageCredit) && wiki && ' · '}
                {wiki && <a href={wiki} target="_blank" rel="noreferrer" onClick={(e) => e.stopPropagation()}>Wikipedia</a>}
              </span>
            )}
          </>
        )}
      </figcaption>
    </figure>
  );
}

/** 3399869 → "3.4M", 357116 → "357K" */
function shortCount(n: number) {
  if (n >= 1e6) return `${+(n / 1e6).toFixed(1)}M`;
  return `${Math.round(n / 1e3)}K`;
}

/** The cards are a pick of well-known places: not every one has a visitor count to rank it by */
const heritageIntro = (total: number) =>
  total === 0 ? 'The best-known sites' : `${total} UNESCO site${total === 1 ? '' : 's'} · the best known`;

/** Visitors a year: a short line on the card */
function VisitorLine({ v }: { v?: Visitors }) {
  if (!v) return null;
  return (
    <span className="heritage-visitors">
      <SourceDot c={v.confidence} />
      {shortCount(v.count)} yearly visitors
    </span>
  );
}

/** Once the card is open: the year, and what was counted when it isn't the whole site */
function VisitorDetail({ v }: { v: Visitors }) {
  return (
    <span className="heritage-visitors-detail">
      {[v.year, v.covers].filter(Boolean).join(' · ')}
    </span>
  );
}

const HeritageCard = ({ site, ...card }: { site: HeritageSite } & CardState) => (
  <PictureCard
    {...site}
    {...card}
    sub={`${site.place} · ${site.inscribed}`}
    className="heritage"
    extra={<VisitorLine v={site.visitors} />}
    extraOpen={site.visitors && <VisitorDetail v={site.visitors} />}
  />
);

const DressCard = ({ dress, ...card }: { dress: Dress } & CardState) => <PictureCard {...dress} {...card} sub={dress.region} className="heritage dress" />;

function Section({ section }: { section: StatSection }) {
  const iso3 = useContext(CountryCode);
  const pies = withFigures(section.bars).filter((b) => b.pie);
  const hdi = Number(section.stats?.find((s) => s.indicator === 'hdi')?.value);
  return (
    <>
      {section.livingTier && <LivingTier iso3={iso3} fallback={Number.isFinite(hdi) ? hdi : undefined} />}
      {/* Companies lead; their share of the economy follows under its own small heading */}
      {section.companies && (
        <div className="companies">
          {section.companies.map((c) => <CompanyCard key={c.name} company={c} />)}
        </div>
      )}
      {section.shareTitle && <h4 className="subhead">{section.shareTitle}</h4>}
      {/* Headline rows (ranked ones first) lead; breakdown bars and lists follow them */}
      {shownStats(section).filter((s) => hasFigure(iso3, s)).map((s) => <StatRow key={s.label} stat={s} />)}
      {withFigures(section.bars).filter((b) => !b.pie).map((b) => <Bar key={b.title} bar={b} />)}
      {section.items && (
        <ol className="roster">
            {section.items.map((i) => (
              <Tip as="li" key={i.name} text={i.detail}>
                <strong>{i.name}</strong>
              </Tip>
            ))}
        </ol>
      )}
      {/* Pies close the section, so a list stays next to the row it lists (e.g. Religion after the foreign groups) */}
      {pies.length > 0 && (
        <div className="pies">{pies.map((b) => <Pie key={b.title} bar={b} side={pies.length === 1} />)}</div>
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
  const ref = useTapAway<HTMLDivElement>(open, useCallback(() => setOpen(false), []));
  return (
    <div
      ref={ref}
      className={`leader${open ? ' open' : ''}`}
      tabIndex={0}
      {...popPlacement}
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
            {mustCredit(leader.portraitCredit) && <figcaption>{leader.portraitCredit}</figcaption>}
          </figure>
        )}
        <div>
          <strong>{leader.name}</strong>
          <span className="leader-since">{leader.title} since {leader.since}{detail ? ` · ${detail}` : ''}</span>
          {leader.bio && <p>{leader.bio}</p>}
        </div>
      </div>
    </div>
  );
}

function PoliticsView({ country }: { country: CountryProfile }) {
  const p = country.politics;
  const govSeats = p.parliament.parties.filter((x) => x.inGovernment).reduce((a, x) => a + x.seats, 0);
  const majority = Math.floor(p.parliament.seats / 2) + 1;
  // The government's parties in their own box, then the rest, each from the most seats down
  const bench = (inGovernment: boolean) => p.parliament.parties.filter((x) => !!x.inGovernment === inGovernment).sort((a, b) => b.seats - a.seats);
  const benches = [
    { name: 'Government', inGovernment: true, parties: bench(true) },
    { name: 'Other parties', inGovernment: false, parties: bench(false) },
  ].filter((x) => x.parties.length > 0);
  // Seats no listed party holds, so that the boxes add up to the total in the half-circle
  const unlisted = p.parliament.seats - p.parliament.parties.reduce((a, x) => a + x.seats, 0);
  // Party details live on the compass's cards; the list keeps them only where there is no compass
  const charted = compassParties(p);
  const compass = hasQuadrant(country.iso3, charted);
  // With one dot on the chart, the list is where the other parties' descriptions are found
  const onCards = compass && placedParties(country.iso3, charted).length > 1;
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
          {/* One card when the same person holds both offices */}
          {p.headOfState.name !== p.headOfGovernment.name && <LeaderCard leader={p.headOfState} />}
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
          </div>
        )}
      </Fold>

      <Fold title="Parliament" count={p.parliament.parties.length}>
        {p.parliament.name !== 'Parliament' && <p className="intro center house">{p.parliament.name}</p>}
        <Hemicycle parties={p.parliament.parties} total={p.parliament.seats} majority={majority} />
        {benches.map(({ name, inGovernment, parties }) => (
          <div key={name} className={`bench${inGovernment ? ' gov' : ''}`}>
            {/* With no government (an appointed council), there is nothing to set the rest apart from */}
            {govSeats > 0 && <h4><span>{name}</span>{parties.length > 1 && <span>{parties.reduce((a, x) => a + x.seats, 0) + (inGovernment ? 0 : unlisted)}</span>}</h4>}
            <ul className="parties">
              {parties.map((party) => {
                const mark = <i style={{ background: party.color }} />;
                const seats = <b>{party.seats}</b>;
                // What a party stands for opens from its name, unless the compass cards already say it
                return onCards ? (
                  <li key={party.short}>{mark}<span className="party-name">{party.name}</span>{seats}</li>
                ) : (
                  <Tip as="li" key={party.short} text={party.ideology}>
                    {mark}<span className="party-name"><span>{party.name}</span></span>{seats}
                  </Tip>
                );
              })}
              {!inGovernment && unlisted > 0 && (
                <li>
                  <i style={{ background: '#ccc' }} />
                  <span className="party-name"><span>Other or vacant seats</span></span>
                  <b>{unlisted}</b>
                </li>
              )}
            </ul>
          </div>
        ))}
        <dl className="elections">
          <div><dt>Last election</dt><dd>{p.parliament.lastElection}</dd></div>
          <div><dt>Next election</dt><dd>{p.parliament.nextElection}</dd></div>
        </dl>
      </Fold>

      {compass && (
        <Fold title="Political compass" count={onCards ? p.parliament.parties.length : undefined}>
          <PartyQuadrant key={country.iso3} iso3={country.iso3} parties={charted} />
        </Fold>
      )}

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
                  <strong><SourceDot c={l.confidence} label={l.topic} law /> {l.topic}</strong>
                  {l.since && <span className="year">{l.since}</span>}
                </div>
              </Tip>
            ))}
        </ul>
      </Fold>
    </>
  );
}

type Dim = CountryProfile['culture']['behaviour']['dimensions'][number];

/** One Temperament axis; hovering (or tapping) the name explains it in a line or two. */
function Dimension({ d }: { d: Dim }) {
  if (d.score === null) return null;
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
    </div>
  );
}

const COURSE = { starter: 'Starter', main: 'Main', dessert: 'Dessert' } as const;

interface Plate { name: string; label: string; /** A drink's plain kind, for the glass drawn when it has no photo */ kind?: string; detail: string; image?: string; imageCredit?: string; frame?: 'top' | 'whole' | 'drawn' }

/** One picture of the meal; a tap opens it full size. A drink without a photo shows a drawn glass. */
const PlateTile = ({ p, onOpen }: { p: Plate; onOpen: () => void }) => (
  <button className="plate" onClick={onOpen} aria-label={`${p.name}: show larger`}>
    <small className="course">{p.label}</small>
    {!p.image ? <span className="plate-blank" aria-hidden><GlassIcon kind={p.kind ?? ''} /></span>
      : p.frame === 'drawn' ? <span className="plate-pic drawn"><img src={p.image} alt="" loading="lazy" /></span>
      : p.frame === 'whole' ? (
        /* A glass, bottle or tall cake is shown whole, over a blurred copy of itself, so nothing (foam, cork) is cut off */
        <span className="plate-pic"><img src={p.image} alt="" loading="lazy" aria-hidden /><img src={p.image} alt="" loading="lazy" /></span>
      ) : <img src={p.image} alt="" loading="lazy" className={p.frame} />}
    <strong>{p.name}</strong>
  </button>
);

/** A drawn vessel for a drink without a photo, by kind */
const VESSELS: Record<string, { body: string; fill: string }> = {
  wine: { body: 'M6 3h12l-1 8a5 5 0 0 1-10 0z M12 16v10 M7 27h10', fill: 'M6.5 7h11l-.6 4a4.4 4.4 0 0 1-9.8 0z' },
  beer: { body: 'M5 5h11v21H5z M16 9h3a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2h-3', fill: 'M5 10h11v16H5z' },
  spirit: { body: 'M7 12h10l-1.2 14H8.2z', fill: 'M7.6 18h8.8l-.6 8H8.2z' },
  hot: { body: 'M4 13h14v6a6 6 0 0 1-6 6h-2a6 6 0 0 1-6-6z M18 15h2a2.5 2.5 0 0 1 0 5h-2.4 M9 4c-1 2 1 3 0 5 M13 4c-1 2 1 3 0 5 M3 28h18', fill: 'M4 15h14v4a6 6 0 0 1-6 6h-2a6 6 0 0 1-6-6z' },
  soft: { body: 'M6 6h12l-1.5 20h-9z M14 2l-2 10', fill: 'M6.6 13h10.8l-1 13h-8.8z' },
};
const vesselFor = (kind: string) =>
  /wine|mead|sherry/i.test(kind) ? VESSELS.wine : /beer|ale/i.test(kind) ? VESSELS.beer : /spirit|liqueur/i.test(kind) ? VESSELS.spirit : /hot/i.test(kind) ? VESSELS.hot : VESSELS.soft;

const GlassIcon = ({ kind }: { kind: string }) => {
  const v = vesselFor(kind);
  return (
    <svg viewBox="0 0 24 30" width="26" height="32">
      <path d={v.fill} fill="currentColor" opacity="0.3" />
      <path d={v.body} fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
};

/** The meal: a short intro, then the three courses and the drink after them, with a full-size viewer with arrows. */
function Plates({ about, items }: { about?: string; items: Plate[] }) {
  const [open, setOpen] = useState<number | null>(null);
  return (
    <>
      {about && <p className="heritage-intro">{about}</p>}
      <div className="plates">{items.map((p, i) => <PlateTile key={p.name} p={p} onOpen={() => setOpen(i)} />)}</div>
      {open !== null && <Lightbox items={items} index={open} onIndex={setOpen} onClose={() => setOpen(null)} />}
    </>
  );
}

/** Full-screen picture with its story; arrows or swipe-free buttons step through the strip, Esc or a tap outside closes. */
function Lightbox({ items, index, onIndex, onClose }: { items: Plate[]; index: number; onIndex: (i: number) => void; onClose: () => void }) {
  const p = items[index];
  const step = (d: number) => onIndex((index + d + items.length) % items.length);
  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      else if (e.key === 'ArrowRight') step(1);
      else if (e.key === 'ArrowLeft') step(-1);
    };
    window.addEventListener('keydown', key);
    return () => window.removeEventListener('keydown', key);
  });
  return createPortal(
    <div className="lightbox" role="dialog" aria-modal aria-label={p.name} onClick={onClose}>
      <figure onClick={(e) => e.stopPropagation()}>
        {/* The arrows are centred on this box, so they never reach the text under the picture */}
        <div className="lightbox-photo">
          {p.image ? <img src={p.image} alt={p.name} className={p.frame} /> : <span className="plate-blank big" aria-hidden><GlassIcon kind={p.kind ?? ''} /></span>}
          <button className="lightbox-step prev" onClick={() => step(-1)} aria-label="Previous">‹</button>
          <button className="lightbox-step next" onClick={() => step(1)} aria-label="Next">›</button>
        </div>
        <figcaption>
          <small className="course">{p.label}</small>
          <strong>{p.name}</strong>
          <p>{p.detail.replace(/\.?$/, '.')}</p>
          {mustCredit(p.imageCredit) && <span className="heritage-credit">Photo: {p.imageCredit}, Wikimedia Commons</span>}
        </figcaption>
        <button className="lightbox-close" onClick={onClose} aria-label="Close">×</button>
      </figure>
    </div>,
    document.body,
  );
}

/** Share of daily calories by food group, beside the total. */
function DietPie({ iso3 }: { iso3: string }) {
  const [d, setD] = useState<DietEntry | null>(null);
  useEffect(() => { loadDiet().then((all) => setD(all?.[iso3] ?? null)); }, [iso3]);
  if (!d) return null;
  return (
    <>
      <h4 className="subhead">On the plate</h4>
      <div className="pies"><Pie bar={{ ...dietPie(d), title: `${d.kcal.toLocaleString('en-GB')} calories a day` }} side /></div>
    </>
  );
}

function CultureView({ country }: { country: CountryProfile }) {
  const c = country.culture;
  const r = c.gastronomy.ranking?.hidden ? undefined : c.gastronomy.ranking;
  const drink = signatureDrink(c);
  const measured = c.behaviour.dimensions.filter((d) => d.score !== null);
  const [openCard, setOpenCard] = useState<string | null>(null);
  const card = (name: string): CardState => ({ open: openCard === name, onToggle: () => setOpenCard((o) => (o === name ? null : name)) });
  return (
    <>

      <SectionFold section={c.customs} />

      <Fold title="Temperament" count={measured.length || c.behaviour.traits.length}>
        {measured.length < c.behaviour.dimensions.length && (
          <p className="heritage-intro">
            {measured.length ? 'Only measures with published scores are shown.' : 'No comparable survey scores available.'}
          </p>
        )}
        {c.behaviour.dimensions.map((d) => <Dimension key={d.id} d={d} />)}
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

      <Fold title="Gastronomy" count={c.gastronomy.dishes.length + (drink ? 1 : 0)}>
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
        <Plates
          about={c.gastronomy.about}
          items={[
            ...c.gastronomy.dishes.map((d) => ({ name: d.name, label: COURSE[d.course], frame: d.frame, detail: d.detail, image: d.image, imageCredit: d.imageCredit })),
            ...(drink ? [{ name: drink.name, label: 'Drink', kind: drink.kind, frame: drink.frame ?? ('whole' as const), detail: drink.detail, image: drink.image, imageCredit: drink.imageCredit }] : []),
          ]}
        />
        <DietPie iso3={country.iso3} />
      </Fold>

      <Fold title="Traditional dress" count={c.dress.length}>
        <div className="heritage-grid dress-grid">
          {c.dress.map((d) => <DressCard key={d.name} dress={d} {...card(d.name)} />)}
        </div>
      </Fold>

      <Fold title="Music" count={c.music.length}>
          {c.music.map((m) => (
            <Tip className="idea" key={m.name} text={m.detail}><strong>{m.name}</strong></Tip>
          ))}
      </Fold>

      {c.heritage && (
        <Fold title="World Heritage">
          <p className="heritage-intro">{heritageIntro(c.heritage.total)}</p>
          <div className="heritage-grid">
            {c.heritage.sites.map((h) => <HeritageCard key={h.name} site={h} {...card(h.name)} />)}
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
              <div className="stat-meta flush"><span className="year">{g.climateNormals.period}</span></div>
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

const km2 = (n: number) => `${Math.round(n).toLocaleString('en')} km²`;

/** Overview card for land and sea zone together; opening it shows each part with its own rank. The parts add up to the total. */
function RealmCard({ label, stat, open, onToggle }: { label: string; stat?: Stat; open: boolean; onToggle: () => void }) {
  const iso3 = useContext(CountryCode);
  const data = useIndicators();
  const zones = useSeaZones();
  const landOf = (id: string) => latest(data?.indicators.area?.series[id])?.[1];
  // The ledger's own land figure where it is a plain number, else the world series
  const own = stat && /^[\d,]+ km²$/.test(stat.value) ? Number(stat.value.replace(/\D/g, '')) : undefined;
  const land = own ?? landOf(iso3);
  const uncounted = useUncounted();
  const realm = data && zones ? realmOf(zones, landOf, iso3, uncounted) : null;
  const sea = zones ? seaZoneRank(zones, iso3, uncounted) : null;
  const total = realm && land !== undefined ? land + realm.overseas + realm.sea : undefined;
  const value = total !== undefined ? roundFigure('area', km2(total)) : '–';
  return (
    <div className={`tile${open ? ' active' : ''}`} data-row={label}>
      <button className="tile-main" onClick={onToggle} aria-expanded={open}>
        <span className="tile-label"><Term text={DEFINITIONS.Realm} hoverOnly>{label}</Term><span className="stat-toggle" aria-hidden>{open ? '▾' : '▸'}</span></span>
        <span className="tile-line">
          <span className="tile-value">{value}</span>
          {realm?.rank && <RankLaurel rank={realm.rank.rank} of={realm.rank.of} />}
        </span>
      </button>
      {open && realm && land !== undefined && (
        <dl className="realm-parts">
          <div><dt>Land</dt><dd>{km2(land)}</dd><RankTag indicator="area" /></div>
          {realm.overseas > 0 && <div><dt>Territories</dt><dd>{km2(realm.overseas)}</dd></div>}
          <div>
            <dt><Term text={DEFINITIONS['Sea zone']}>Sea zone</Term></dt><dd>{isLandlocked(iso3) ? 'None, landlocked' : km2(realm.sea)}</dd>
            {sea && <RankLaurel rank={sea.rank} of={sea.of} />}
          </div>
          {/* Where the land is the whole realm, its own row has the figure already */}
          {total !== undefined && total !== land && <div><dt>Total</dt><dd>{km2(total)}</dd></div>}
        </dl>
      )}
    </div>
  );
}

/** The default view when a country opens: its basic stats at a glance, before any section is picked. */
/** Change on the previous year, in per cent: every figure charted here is a positive amount. */
function changeText(points: Point[]) {
  if (points.length < 2) return null;
  const v1 = points[points.length - 1][1];
  const v0 = points[points.length - 2][1];
  const up = v1 >= v0;
  return { text: `${up ? '+' : '−'}${((Math.abs(v1 - v0) / v0) * 100).toFixed(1)}%`, up };
}

const OVERVIEW: { key: IndicatorKey; label: string }[] = [
  { key: 'population', label: 'Population' },
  { key: 'gdpPerCapita', label: 'GDP per capita' },
  { key: 'area', label: 'Realm' },
  { key: 'lifeExpectancy', label: 'Life expectancy' },
  { key: 'hdi', label: 'Human development' },
  { key: 'happiness', label: 'Happiness' },
];

/**
 * Overview card: the ledger's own figure where it has one (national sources), else the world series.
 * Clicking shows a 15-year sparkline, which opens the Trends window on this figure, and the change on the previous year.
 */
function OverviewCard({ k, label, stat, open, onToggle }: { k: IndicatorKey; label: string; stat?: Stat; open: boolean; onToggle: () => void }) {
  const iso3 = useContext(CountryCode);
  const data = useIndicators();
  const ind = data?.indicators[k];
  const series = ind?.series[iso3] ?? [];
  const last = series[series.length - 1];
  const money = useMoney();
  const openTrends = useContext(OpenTrends);
  const value = stat ? convertText(stat.value, money) : last && ind ? formatValue(last[1], ind.unit, false, money) : '–';
  const change = ind ? changeText(series) : null;
  const short = roundFigure(k, brief(value));
  const definition = definitionOf(k, label);
  return (
    <div className={`tile${open ? ' active' : ''}`} data-row={label}>
      <button className="tile-main" onClick={onToggle} aria-expanded={open}>
        <span className="tile-label"><Term text={definition} hoverOnly>{label}</Term><span className="stat-toggle" aria-hidden>{open ? '▾' : '▸'}</span></span>
        <span className="tile-line">
          <span className={`tile-value${short.length > 14 ? ' long' : ''}`}>{short}</span>
          {ind && <RankTag indicator={k} />}
        </span>
      </button>
      {open && ind && (
        <button className="tile-more" onClick={() => openTrends(k)} aria-label={`Open the ${label} trend`}>
          <Sparkline points={series.slice(-15)} color="#a3321f" stretch />
          {change && (
            <span className={`tile-change ${change.up ? 'up' : 'down'}`}>
              {change.up ? '▲' : '▼'} {change.text}
            </span>
          )}
        </button>
      )}
    </div>
  );
}

/** The default view when a country opens: its basic stats at a glance, before any section is picked. */
function OverviewView({ country, id }: { country: CountryProfile; id: string }) {
  const [open, setOpen] = useState<IndicatorKey | null>(null);
  const all = ledgerStats(country);
  const byLabel = (l: string) => all.find((s) => s.label === l);
  const data = useIndicators();
  // A card with no figure from either side (Monaco has no human development index) is left out, not shown empty
  const shown = OVERVIEW.filter((o) => !data || o.key === 'area' || all.some((s) => s.indicator === o.key) || data.indicators[o.key]?.series[country.iso3]?.length);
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
          {shown.map((o) => {
            const card = {
              label: o.label, stat: all.find((s) => s.indicator === o.key),
              open: open === o.key, onToggle: () => setOpen(open === o.key ? null : o.key),
            };
            return o.key === 'area'
              ? <RealmCard key={o.key} {...card} />
              : <OverviewCard key={o.key} k={o.key} {...card} />;
          })}
        </div>
      </div>
      <dl className="overview-facts">
        {facts.map(([k, v]) => (
          <div key={k}><dt>{k}</dt><dd>{brief(v)}</dd></div>
        ))}
        <div data-row="Local time"><dt>Local time</dt><dd><ClockTag id={id} name={country.name} capital={country.capital} /></dd></div>
      </dl>
      {country.unusual && (
        <Fold title="Like nowhere else">
          <ul className="roster">
            {country.unusual.map((u) => <Tip as="li" key={u.title} text={u.text}><strong>{u.title}</strong></Tip>)}
          </ul>
        </Fold>
      )}
    </>
  );
}

interface Props {
  country: CountryProfile | null;
  /** Map id of the selected land, charted or not */
  id: string;
  fallbackName: string;
  /** No tab = the overview. Held by the app, as it is part of the country's link. */
  tab: LedgerTab | null;
  /** What a press on the map was showing, to be found and marked in the ledger */
  pointed: { id: string; row: string } | null;
  onTab: (tab: LedgerTab | null) => void;
  onClose: () => void;
  /** Opens the Trends window, on one figure if named */
  onOpenTrends: (key?: IndicatorKey) => void;
}

const CLOCK_ICON = 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 7v5l3.5 2';

/** A small value with an icon; one or two sentences on hover/tap. */
function NoteTag({ icon, value, detail, label }: { icon: string; value: string; detail: string; label: string }) {
  const [open, setOpen] = useState(false);
  const ref = useTapAway<HTMLSpanElement>(open, useCallback(() => setOpen(false), []));
  return (
    <span
      ref={ref}
      className={`note-tag${open ? ' open' : ''}`}
      tabIndex={0}
      {...popPlacement}
      role="button"
      aria-expanded={open}
      aria-label={label}
      onClick={() => setOpen((o) => !o)}
      onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && (e.preventDefault(), setOpen((o) => !o))}
      onPointerLeave={(e) => e.pointerType === 'mouse' && setOpen(false)}
    >
      <svg viewBox="0 0 24 24" aria-hidden><path d={icon} /></svg>
      <b>{value}</b>
      <span className="note-tag-pop" role="tooltip">{detail}</span>
    </span>
  );
}

/** Local time, ticking each minute; capital, UTC offset, summer time and spread on hover/tap. */
function ClockTag({ id, name, capital }: { id: string; name: string; capital?: string }) {
  const [now, setNow] = useState(() => new Date());
  // Tick on the minute
  useEffect(() => {
    let timer = 0;
    const tick = () => {
      const d = new Date();
      setNow(d);
      timer = window.setTimeout(tick, 60_000 - (d.getTime() % 60_000) + 50);
    };
    timer = window.setTimeout(tick, 60_000 - (Date.now() % 60_000) + 50);
    return () => window.clearTimeout(timer);
  }, []);
  const clock = clockFor(id, name, capital, now);
  if (!clock) return null;
  return <NoteTag icon={CLOCK_ICON} value={clock.time} detail={clock.detail} label={`Local time ${clock.time}, ${clock.offset}`} />;
}

/** Where the reader is in the ledger: the section at the top of the view and how far into it. */
type Place = { view: string; title: string | null; index: number; offset: number; top: number };

/**
 * Keeps the reader's place when another country is picked, so two lands can be compared section by
 * section: the same tab stays open and the same section scrolls to the top of the ledger. Sections are
 * matched by title, then by position (a parliament or climate city is named differently in each land).
 * Returns the ledger's scroll handler, which notes the place as the reader moves.
 */
function useLedgerPlace(ref: RefObject<HTMLDivElement | null>, id: string, view: string) {
  const place = useRef<Place | null>(null);
  const sections = (el: HTMLElement) => Array.from(el.querySelectorAll<HTMLElement>('.ledger-section[data-anchor]'));
  // A section's distance from the top of the ledger's scrolled content
  const depth = (el: HTMLElement, s: HTMLElement) => s.getBoundingClientRect().top - el.getBoundingClientRect().top + el.scrollTop;

  // A new country: scroll its ledger to the place noted in the last one, if it was the same view
  useLayoutEffect(() => {
    const el = ref.current;
    const p = place.current;
    if (!el || !p || p.view !== view) return;
    const list = sections(el);
    const match = (p.title !== null && list.find((s) => s.dataset.anchor === p.title)) || (p.index >= 0 ? list[p.index] : undefined);
    el.scrollTop = match ? depth(el, match) + p.offset : p.top;
  }, [id]);

  // Another tab (or the sources) starts at its top
  useEffect(() => {
    if (place.current && place.current.view !== view) place.current = null;
  }, [view]);

  return () => {
    const el = ref.current;
    if (!el) return;
    const top = el.scrollTop;
    const list = sections(el);
    // The last section whose top has reached the top of the view
    let index = -1;
    list.forEach((s, i) => { if (depth(el, s) <= top + 1) index = i; });
    const at = list[index];
    place.current = {
      view,
      top,
      index,
      title: at?.dataset.anchor ?? null,
      offset: at ? top - depth(el, at) : 0,
    };
  };
}

/** The one flag that is not a rectangle: it takes a gold outline in place of the frame */
const NEPAL = '524';

/**
 * A press on a map layer brings the ledger to that layer's figure: once the pressed country's ledger is up,
 * its row is scrolled into view and lit for a moment. A row the country lacks leaves the tab at its top.
 */
function usePointed(ref: RefObject<HTMLDivElement | null>, shownId: string | null, pointed: Props['pointed'], closeSources: () => void) {
  const done = useRef<Props['pointed']>(null);
  useEffect(() => {
    if (!pointed || pointed === done.current || pointed.id !== shownId) return;
    const el = ref.current;
    if (!el) return;
    // The sources are over the ledger: close them first, and this runs again
    if (el.querySelector('.sources-view')) return closeSources();
    done.current = pointed;
    const row = el.querySelector<HTMLElement>(`[data-row="${CSS.escape(pointed.row)}"]`);
    if (!row) return;
    // Only the ledger scrolls (scrollIntoView would move the whole page too), leaving the row's heading above it
    const depth = row.getBoundingClientRect().top - el.getBoundingClientRect().top;
    el.scrollTop += depth - Math.min(el.clientHeight / 3, 110);
    row.classList.remove('pointed');
    void row.offsetWidth; // restarts the light on a second press
    row.classList.add('pointed');
  });
}

export function CountryPanel({ country, id, fallbackName, tab, pointed, onTab, onClose, onOpenTrends }: Props) {
  const [sources, setSources] = useState(false);
  const [factOpen, setFactOpen] = useState(false);
  const god = useGodMode();
  const fact = country ? factOfTheDay(country) : null;
  // Remount the ledger when the mode changes, so folds open (God) or close (observer) together
  const modeKey = god ? 'god' : 'observer';
  const panelRef = useRef<HTMLElement>(null);
  const drag = useSheetDrag(panelRef);
  const ledgerRef = useRef<HTMLDivElement>(null);
  const place = useLedgerPlace(ledgerRef, id, sources ? 'sources' : tab ?? 'overview');
  usePointed(ledgerRef, country ? id : null, pointed, () => setSources(false));
  // Each tab read counts towards rank, also when the panel stays on a tab while you move between countries
  const charted = country?.id;
  useEffect(() => {
    if (charted && tab && !sources) explorer.recordTab(charted, tab);
  }, [charted, tab, sources]);

  return (
    <aside ref={panelRef} className={`panel${god ? ' god' : ''}`} aria-label={`${country?.name ?? fallbackName} ledger`}>
      {/* Phones only: drag the diamond (or the header) to slide the ledger up and down */}
      <button className="sheet-handle" aria-label="Drag to raise or lower the ledger" {...drag}>
        <span aria-hidden>◆</span>
      </button>
      <div className="panel-inner">
        <button className="close" onClick={onClose} aria-label="Close">✕</button>
        <header className="panel-head" {...drag}>
          {country ? (
            <div className="flag-slot">
              <img className={id === NEPAL ? 'flag-cut' : 'flag-frame'} src={country.flag} alt={`Flag of ${country.name}`} />
            </div>
          ) : (
            <div className="crest">⚑</div>
          )}
          <div>
            <h2>{country?.name ?? fallbackName}</h2>
            {country && country.nativeName !== country.name && <p className="native-name">{country.nativeName}</p>}
          </div>
        </header>
        {(country || fact) && (
          <div className="head-actions">
            {country && (
              <button className="trends-btn" onClick={() => onOpenTrends()}>
                <svg viewBox="0 0 24 24" aria-hidden><path d="M3 20h18M4 16l5-6 4 3 7-8" /></svg>
                <span className="trends-open">Open </span>trends &amp; world ranks
              </button>
            )}
            {fact && (
              <button className={`fact-btn${factOpen ? ' open' : ''}`} onClick={() => { setFactOpen(!factOpen); if (!factOpen) explorer.recordFact(id); }} aria-expanded={factOpen} title="A new fact every day">
                <svg viewBox="0 0 24 24" aria-hidden><path d="M6 4h11a2 2 0 0 1 2 2v12a2 2 0 0 0 2 2H8a2 2 0 0 1-2-2V4zM6 4a2 2 0 0 0-2 2v2h2M10 9h6M10 13h6" /></svg>
                Fact<span className="fact-long"> of the day</span>
              </button>
            )}
            {country && <ShareButton name={country.name} />}
          </div>
        )}
        {fact && factOpen && (
          <div className="fact">
            <p>{fact}</p>
          </div>
        )}

        {!country ? (
          <div className="uncharted">
            <p>Our cartographers have not yet charted this land.</p>
            <p className="intro">More nations will be added.</p>
            <ClockTag id={id} name={fallbackName} />
          </div>
        ) : (
          <>
            <nav className="tabs">
              {TABS.map((t) => (
                <button key={t.id} className={tab === t.id ? 'active' : ''} onClick={() => onTab(tab === t.id ? null : t.id)} aria-pressed={tab === t.id}>
                  <svg viewBox="0 0 24 24" aria-hidden><path d={t.icon} /></svg>
                  {t.label}
                </button>
              ))}
            </nav>
            <CountryCode.Provider value={country.iso3}>
              <div className="ledger" ref={ledgerRef} onScroll={place} key={(sources ? 'sources' : tab ?? 'overview') + modeKey + id}>
                {sources && <SourcesView country={country} tab={tab} onClose={() => setSources(false)} />}
                {!sources && tab === null && (
                  <OpenTrends.Provider value={onOpenTrends}>
                    <OverviewView country={country} id={id} />
                  </OpenTrends.Provider>
                )}
                {!sources && tab === 'economy' && (
                  <>
                    {country.economy.map((s) => <SectionFold key={s.title} section={s} />)}
                  </>
                )}
                {!sources && tab === 'politics' && <PoliticsView country={country} />}
                {!sources && tab === 'population' && (
                  <>
                    {societySections(country).map((s) => <SectionFold key={s.title} section={s} />)}
                  </>
                )}
                {!sources && tab === 'geography' && <GeographyView country={country} />}
                {!sources && tab === 'culture' && <CultureView country={country} />}
              </div>
            </CountryCode.Provider>
            <footer className="panel-foot">
              <span aria-hidden />
              <button className={`sources-btn${sources ? ' active' : ''}`} onClick={() => setSources((o) => !o)} aria-pressed={sources}>
                <svg viewBox="0 0 24 24" aria-hidden><path d="M4 19V5a2 2 0 0 1 2-2h13v15H6a2 2 0 0 0-2 2 2 2 0 0 0 2 2h13M8 7h7M8 11h5" /></svg>
                Sources
              </button>
            </footer>
          </>
        )}
      </div>
    </aside>
  );
}
