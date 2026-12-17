import type { CountryProfile, Confidence, Source, StatSection } from '../data/types';
import { useIndicators } from '../hooks/useIndicators';

/** One cited figure: what it is, its year, how it was worked out and where it comes from. */
interface Entry {
  label: string;
  year?: string;
  note?: string;
  confidence?: Confidence;
  source?: Source;
}

interface Group {
  title: string;
  entries: Entry[];
}

function sectionEntries(s: StatSection): Entry[] {
  const out: Entry[] = [];
  if (s.intro) out.push({ label: s.title, note: s.intro });
  s.companies?.forEach((c) => out.push({
    label: c.name, year: c.figureLabel, note: c.note, confidence: c.confidence,
    source: c.source ?? (c.sourceName ? { name: c.sourceName, url: '' } : undefined),
  }));
  s.bars?.forEach((b) => out.push({ label: b.title, year: b.year, note: b.note, confidence: b.confidence, source: b.source }));
  s.stats?.forEach((st) => out.push({ label: st.label, year: st.year, note: st.note, confidence: st.confidence, source: st.source }));
  return out;
}

/** Every source behind a country's ledger, tab by tab, with the notes on how figures were counted. */
function groupsFor(c: CountryProfile): Group[] {
  const p = c.politics;
  const g = c.geography;
  const cu = c.culture;
  const politics: Entry[] = [
    { label: p.parliament.name, year: p.parliament.lastElection, source: p.parliament.source },
    ...(p.power?.source ? [{ label: 'Who holds power', source: p.power.source }] : []),
    ...p.lawSources.map((s) => ({ label: 'Laws of the realm', source: s })),
    ...[p.headOfState, p.headOfGovernment].filter((l) => l.wiki).map((l) => ({ label: l.name, source: { name: 'Wikipedia', url: l.wiki! } })),
  ];
  const land: Entry[] = [
    ...g.sections.flatMap(sectionEntries),
    ...(g.climateNormals ? [{ label: `Climate of ${g.climateNormals.city}`, year: g.climateNormals.period, source: g.climateNormals.source }] : []),
  ];
  const culture: Entry[] = [
    ...sectionEntries(cu.customs),
    { label: 'Temperament', source: cu.behaviour.source },
    ...cu.behaviour.dimensions.filter((d) => d.source || d.note).map((d) => ({ label: d.name, year: d.year, note: d.note, source: d.source })),
    ...(cu.gastronomy.ranking ? [{ label: 'Gastronomy ranking', year: cu.gastronomy.ranking.edition, source: cu.gastronomy.ranking.source }] : []),
    ...(cu.heritage ? [{ label: 'World Heritage', note: cu.heritage.note, source: cu.heritage.source }] : []),
  ];
  return [
    { title: 'Economy', entries: c.economy.flatMap(sectionEntries) },
    { title: 'Politics', entries: politics },
    { title: 'Population', entries: c.population.flatMap(sectionEntries) },
    { title: 'Land', entries: land },
    { title: 'Culture', entries: culture },
  ]
    .map((gr) => ({ ...gr, entries: gr.entries.filter((e) => e.source || e.note) }))
    .filter((gr) => gr.entries.length);
}

function SourceName({ source }: { source: Source }) {
  if (!source.url) return <span className="src-name">{source.name}</span>;
  return <a className="src-name" href={source.url} target="_blank" rel="noreferrer">{source.name}</a>;
}

/** The ledger's bibliography: opened from the panel's footer, so the ledger itself stays clean. */
export function SourcesView({ country, onClose }: { country: CountryProfile; onClose: () => void }) {
  const data = useIndicators();
  // World ranks, trends and the overview come from the yearly snapshot; one line per distinct source
  const world = data
    ? [...new Map(Object.values(data.indicators).map((i) => [i.source.url, i.source])).values(), data.fx.source]
    : [];
  return (
    <div className="sources-view">
      <div className="sources-head">
        <h3>Sources</h3>
        <button className="sources-back" onClick={onClose}>Back to the ledger</button>
      </div>
      {groupsFor(country).map((gr) => (
        <section key={gr.title} className="sources-group">
          <h4 className="subhead">{gr.title}</h4>
          <ul>
            {gr.entries.map((e, i) => (
              <li key={`${e.label}-${i}`}>
                <div className="src-line">
                  {e.confidence && <span className={`seal seal-${e.confidence}`} aria-hidden />}
                  <strong>{e.label}</strong>
                  {e.year && <span className="year">{e.year}</span>}
                </div>
                {e.note && <p className="src-note">{e.note}</p>}
                {e.source && <SourceName source={e.source} />}
              </li>
            ))}
          </ul>
        </section>
      ))}
      {world.length > 0 && (
        <section className="sources-group">
          <h4 className="subhead">World ranks &amp; trends</h4>
          <ul>
            {world.map((s) => <li key={s.url}><SourceName source={s} /></li>)}
          </ul>
        </section>
      )}
    </div>
  );
}
