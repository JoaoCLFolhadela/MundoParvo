import { DIET_SOURCE } from '../data/diet';
import type { CountryProfile, Confidence, Source, StatSection } from '../data/types';
import { signatureDrink } from '../data/types';
import { useIndicators } from '../hooks/useIndicators';
import { LIVING_TIERS } from '../data/livingTiers';
import { sourceTitle } from '../data/sourceTitle';
import { monthYear } from '../data/reviewed';
import { mustCredit } from '../data/photoCredit';
import { societySections } from '../data/society';
import { compassDetails, compassParties, hasQuadrant, quadrantNote, quadrantSource } from './PartyQuadrant';
import { SourceDot } from './SourceDot';

/** The ledger tab whose sources are listed; null is the overview (world series). */
export type SourceTab = 'economy' | 'politics' | 'population' | 'geography' | 'culture' | null;

/** One cited figure: what it is, its year, how it was worked out and where it comes from. */
interface Entry {
  label: string;
  /** Further sources for the same item, e.g. one per law */
  more?: Source[];
  year?: string;
  note?: string;
  confidence?: Confidence;
  source?: Source;
}

interface Group {
  id: SourceTab;
  title: string;
  entries: Entry[];
}

function sectionEntries(s: StatSection): Entry[] {
  const out: Entry[] = [];
  if (s.intro) out.push({ label: s.title, note: s.intro });
  if (s.livingTier) {
    const hdi = s.stats?.find((st) => st.indicator === 'hdi');
    out.push({
      label: 'Standard of living tier',
      year: hdi?.year,
      confidence: 'computed',
      note: `Score = Human Development Index × 100, rounded. Tiers: ${LIVING_TIERS.map((t) => `${t.name} ${t.from}+`).join(', ')}.`,
      source: hdi?.source,
    });
  }
  s.companies?.forEach((c) => out.push({
    label: c.name, year: c.figureLabel, note: c.note, confidence: c.confidence,
    source: c.source ?? (c.sourceName ? { name: c.sourceName, url: '' } : undefined),
  }));
  s.bars?.forEach((b) => out.push({ label: b.title, year: b.year, note: b.note, confidence: b.confidence, source: b.source }));
  s.stats?.forEach((st) => out.push({ label: st.label, year: st.year, note: st.note, confidence: st.confidence === 'unavailable' ? undefined : st.confidence, source: st.source }));
  return out;
}

/** Credits left off the photos themselves because their licence does not require one. */
function photoEntries(photos: { name: string; credit?: string; page?: string }[]): Entry[] {
  return photos.filter((f) => f.credit && !mustCredit(f.credit)).map((f) => ({
    label: `Photo: ${f.name}`, note: f.credit,
    source: f.page ? { name: 'Wikimedia Commons', url: f.page } : undefined,
  }));
}

/** Every source behind a country's ledger, tab by tab, with the notes on how figures were counted. */
function groupsFor(c: CountryProfile): Group[] {
  const p = c.politics;
  const g = c.geography;
  const cu = c.culture;
  const charted = hasQuadrant(c.iso3, compassParties(p));
  const ratings = charted ? quadrantSource(c.iso3) : undefined;
  const { articles, stoodIn } = charted ? compassDetails(c.iso3) : { articles: [], stoodIn: [] };
  const compass = quadrantNote(c.iso3) ?? [
    stoodIn.length && `${stoodIn.join('; ')}.`,
    articles.length && (articles.every((e) => e.url.includes('wikipedia.org'))
      ? "Parties linked by name below are placed from Wikipedia's political position and ideology."
      : 'Parties linked by name below are placed from published accounts of their positions.'),
    'Parties without enough information are left off.',
  ].filter(Boolean).join(' ');
  const politics: Entry[] = [
    { label: p.parliament.name, year: p.parliament.lastElection, source: p.parliament.source },
    ...(charted ? [{
      label: 'Political compass',
      year: ratings?.year,
      note: compass,
      source: ratings,
      more: articles.map((e) => ({ name: e.short, url: e.url })),
    }] : []),
    ...(p.power?.source ? [{ label: 'Who holds power', source: p.power.source }] : []),
    ...p.lawSources.map((s) => ({ label: 'Laws of the realm', source: s })),
    ...p.laws.flatMap((law) => law.source ? [{ label: law.topic, source: law.source }] : []),
    ...[p.headOfState, p.headOfGovernment].filter((l) => l.wiki).map((l) => ({ label: l.name, source: { name: 'Wikipedia', url: l.wiki! } })),
    ...photoEntries([p.headOfState, p.headOfGovernment].map((l) => ({ name: l.name, credit: l.portraitCredit }))),
  ];
  const land: Entry[] = [
    ...g.sections.flatMap(sectionEntries),
    ...(g.climateNormals ? [{ label: `Climate of ${g.climateNormals.city}`, year: g.climateNormals.period, source: g.climateNormals.source }] : []),
  ];
  const culture: Entry[] = [
    ...sectionEntries(cu.customs),
    { label: 'Temperament', source: cu.behaviour.source },
    ...cu.behaviour.dimensions.filter((d) => d.source || d.note).map((d) => ({ label: d.name, year: d.year, note: d.note, source: d.source })),
    ...(cu.gastronomy.ranking && !cu.gastronomy.ranking.hidden ? [{ label: 'Gastronomy ranking', year: cu.gastronomy.ranking.edition, source: cu.gastronomy.ranking.source }] : []),
    { label: 'Calories by food', note: 'Calories supplied per person each day (FAO food balance sheets), so they include food that is wasted.', source: DIET_SOURCE },
    ...(cu.heritage ? [{ label: 'World Heritage', note: cu.heritage.note, source: cu.heritage.source }] : []),
    ...(cu.heritage?.sites ?? []).flatMap((h) =>
      h.visitors ? [{ label: `${h.name}: visitors`, year: h.visitors.year, note: [h.visitors.covers && `Counts the ${h.visitors.covers} only.`, h.visitors.note].filter(Boolean).join(' ') || undefined, confidence: h.visitors.confidence, source: h.visitors.source }] : [],
    ),
    ...photoEntries([
      ...[...(cu.heritage?.sites ?? []), ...(cu.dress ?? [])].map((x) => ({ name: x.name, credit: x.imageCredit, page: x.imagePage })),
      ...[...cu.gastronomy.dishes, ...(signatureDrink(cu) ? [signatureDrink(cu)!] : [])].map((x) => ({ name: x.name, credit: x.imageCredit })),
    ]),
  ];
  return [
    { id: 'economy' as const, title: 'Economy', entries: c.economy.flatMap(sectionEntries) },
    { id: 'politics' as const, title: 'Politics', entries: politics },
    { id: 'population' as const, title: 'Society', entries: societySections(c).flatMap(sectionEntries) },
    { id: 'geography' as const, title: 'Land', entries: land },
    { id: 'culture' as const, title: 'Culture', entries: culture },
  ].map((gr) => ({ ...gr, entries: merge(gr.entries.filter((e) => e.source || e.note)) }));
}

/** One line per item: repeated plain entries ("Laws of the realm" × 9) become one with all their sources. */
function merge(entries: Entry[]): Entry[] {
  const out: Entry[] = [];
  for (const e of entries) {
    const prev = out[out.length - 1];
    if (prev && prev.label === e.label && !e.note && !e.year && e.source) prev.more = [...(prev.more ?? []), e.source];
    else out.push({ ...e });
  }
  return out;
}

function SourceName({ source }: { source: Source }) {
  if (!source.url) return <span className="src-name">{sourceTitle(source.name)}</span>;
  return <a className="src-name" href={source.url} target="_blank" rel="noreferrer">{sourceTitle(source.name)}</a>;
}

/** The ledger's bibliography: opened from the panel's footer, so the ledger itself stays clean. */
/** Lists the sources of the open tab only (the overview lists the world series), so the page stays short. */
export function SourcesView({ country, tab, onClose }: { country: CountryProfile; tab: SourceTab; onClose: () => void }) {
  const data = useIndicators();
  // World ranks, trends and the overview come from the yearly snapshot; one line per distinct source
  const group = tab ? groupsFor(country).find((g) => g.id === tab) : undefined;
  const world = !tab && data
    ? [
        ...new Map(Object.values(data.indicators).map((i) => [i.source.url, { label: i.label, source: i.source }])).values(),
        { label: 'Exchange rates', source: data.fx.source },
      ]
    : [];
  return (
    <div className="sources-view">
      <div className="sources-head">
        <h3>Sources · {group?.title ?? 'Overview'}</h3>
        <button className="sources-back" onClick={onClose}>Back to ledger</button>
      </div>
      <p className="src-note">Reviewed {monthYear(country.updated)}</p>
      {group && (
        <section className="sources-group">
          <ul>
            {group.entries.map((e, i) => (
              <li key={`${e.label}-${i}`}>
                <div className="src-line">
                  {e.confidence && <SourceDot c={e.confidence} label={e.label} />}
                  <strong>{e.label}</strong>
                  {e.year && <span className="year">{e.year}</span>}
                </div>
                {e.note && <p className="src-note">{e.note}</p>}
                {e.source && <SourceName source={e.source} />}
                {e.more?.map((m) => <SourceName key={m.url} source={m} />)}
              </li>
            ))}
          </ul>
          {!group.entries.length && <p className="src-note">No sources recorded yet.</p>}
        </section>
      )}
      {world.length > 0 && (
        <section className="sources-group">
          <ul>
            {world.map((w) => (
              <li key={w.source.url}>
                <div className="src-line"><strong>{w.label}</strong></div>
                <SourceName source={w.source} />
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}
