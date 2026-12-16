import { createContext, useContext, useState } from 'react';
import type { CountryProfile, Confidence, ShareBar, Stat, StatSection, Source } from '../data/types';
import { latestRank, ordinal } from '../data/indicators';
import { useIndicators } from '../hooks/useIndicators';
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

function StatRow({ stat }: { stat: Stat }) {
  return (
    <div className="stat">
      <div className="stat-line">
        <span className="stat-label">
          <Seal c={stat.confidence} /> {stat.label}
        </span>
        <span className="stat-dots" />
        <span className="stat-value">{stat.value}</span>
      </div>
      {(stat.year || stat.note || stat.source || stat.indicator) && (
        <div className="stat-meta">
          {stat.indicator && <RankTag indicator={stat.indicator} />}
          {stat.year && <span className="year">{stat.year}</span>}
          {stat.note && <span>{stat.note}</span>}
          <SourceLink source={stat.source} />
        </div>
      )}
    </div>
  );
}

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

function Section({ section }: { section: StatSection }) {
  return (
    <section className="ledger-section">
      <h3>{section.title}</h3>
      {section.intro && <p className="intro">{section.intro}</p>}
      {section.bars?.map((b) => <Bar key={b.title} bar={b} />)}
      {section.stats?.map((s) => <StatRow key={s.label} stat={s} />)}
      {section.items && (
        <ol className="roster">
          {section.items.map((i) => (
            <li key={i.name}>
              <strong>{i.name}</strong>
              <span>{i.detail}</span>
            </li>
          ))}
        </ol>
      )}
    </section>
  );
}

function PoliticsView({ country }: { country: CountryProfile }) {
  const p = country.politics;
  const govSeats = p.parliament.parties.filter((x) => x.inGovernment).reduce((a, x) => a + x.seats, 0);
  const majority = Math.floor(p.parliament.seats / 2) + 1;
  return (
    <>
      <section className="ledger-section">
        <h3>Court &amp; Crown</h3>
        <div className="stat"><div className="stat-line"><span className="stat-label">System</span><span className="stat-dots" /><span className="stat-value">{p.system}</span></div></div>
        <div className="ruler">
          <div><small>{p.headOfState.title}</small><strong>{p.headOfState.name}</strong><span>since {p.headOfState.since}</span></div>
          <div><small>{p.headOfGovernment.title}</small><strong>{p.headOfGovernment.name}</strong><span>{p.headOfGovernment.party} · since {p.headOfGovernment.since}</span></div>
        </div>
      </section>

      <section className="ledger-section">
        <h3>{p.parliament.name}</h3>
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
      </section>

      <section className="ledger-section">
        <h3>Prevailing ideas</h3>
        {p.ideas.map((i) => (
          <div className="idea" key={i.title}>
            <strong>{i.title}</strong>
            <p>{i.text}</p>
          </div>
        ))}
      </section>

      <section className="ledger-section">
        <h3>Laws of the realm</h3>
        <ul className="laws">
          {p.laws.map((l) => (
            <li key={l.topic}>
              <span className={`law-badge law-${l.status}`}>{l.status}</span>
              <div>
                <strong><Seal c={l.confidence} /> {l.topic}</strong>
                {l.since && <span className="year">{l.since}</span>}
                <p>{l.summary}</p>
              </div>
            </li>
          ))}
        </ul>
        <div className="source-list">
          {p.lawSources.map((s) => <SourceLink key={s.url} source={s} />)}
        </div>
      </section>
    </>
  );
}

/** Picks one fact per calendar day (local time), offset per country so neighbours differ. */
function factOfTheDay(country: CountryProfile): string | null {
  if (!country.facts.length) return null;
  const now = new Date();
  const day = Math.floor(Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()) / 86_400_000);
  return country.facts[(day + Number(country.id)) % country.facts.length];
}

function CultureView({ country }: { country: CountryProfile }) {
  const c = country.culture;
  const r = c.gastronomy.ranking;
  return (
    <>
      <Section section={c.customs} />

      <section className="ledger-section">
        <h3>Gastronomy</h3>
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
          {c.gastronomy.dishes.map((d) => (
            <li key={d.name}><strong>{d.name}</strong><span>{d.detail}</span></li>
          ))}
        </ol>
      </section>

      <section className="ledger-section">
        <h3>Music</h3>
        {c.music.map((m) => (
          <div className="idea" key={m.name}><strong>{m.name}</strong><p>{m.detail}</p></div>
        ))}
      </section>

      <section className="ledger-section">
        <h3>Chronicle</h3>
        <ol className="timeline">
          {c.history.map((h) => (
            <li key={h.year}><span className="when">{h.year}</span><p>{h.event}</p></li>
          ))}
        </ol>
      </section>

      <section className="ledger-section">
        <h3>Temperament</h3>
        <p className="intro">How people tend to behave at work and in life, each on a 0–100 scale between two poles.</p>
        {c.behaviour.dimensions.map((d) => (
          <div className="dimension" key={d.id}>
            <div className="dimension-head"><span>{d.name}</span><b>{d.score}</b></div>
            <div className="dimension-row">
              <TemperamentIcon id={d.id} end="low" />
              <div className="dimension-track">
                <div className="dimension-fill" style={{ width: `${d.score}%` }} />
                <div className="dimension-marker" style={{ left: `${d.score}%` }} />
              </div>
              <TemperamentIcon id={d.id} end="high" />
            </div>
            <div className="dimension-ends"><span>{d.low}</span><span>{d.high}</span></div>
            {(d.note || d.source) && (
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
          {c.behaviour.traits.map((t) => (
            <div className="idea" key={t.title}><strong>{t.title}</strong><p>{t.text}</p></div>
          ))}
        </div>
      </section>
    </>
  );
}

function GeographyView({ country }: { country: CountryProfile }) {
  const g = country.geography;
  return (
    <>
      {g.sections.map((s, i) => (
        <div key={s.title}>
          <Section section={s} />
          {i === 1 && g.climateNormals && (
            <div className="ledger-section">
              <h3>Climate of {g.climateNormals.city}</h3>
              <ClimateChart normals={g.climateNormals} />
              <div className="stat-meta flush">
                <span className="year">{g.climateNormals.period}</span>
                <SourceLink source={g.climateNormals.source} />
              </div>
            </div>
          )}
        </div>
      ))}
      {g.landscapes && (
        <section className="ledger-section">
          <h3>Landscapes</h3>
          {g.landscapes.map((l) => (
            <div className="idea" key={l.name}><strong>{l.name}</strong><p>{l.detail}</p></div>
          ))}
        </section>
      )}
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
  const [tab, setTab] = useState<Tab>('economy');

  return (
    <aside className="panel" aria-label={`${country?.name ?? fallbackName} ledger`}>
      <div className="panel-inner">
        <button className="close" onClick={onClose} aria-label="Close">✕</button>
        <header className="panel-head">
          <div className="crest">{country?.flag ?? '⚑'}</div>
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
        {country && factOfTheDay(country) && (
          <div className="fact" title="Changes every day">
            <span className="fact-label">Fact of the day</span>
            <p>{factOfTheDay(country)}</p>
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
                <button key={t.id} className={tab === t.id ? 'active' : ''} onClick={() => setTab(t.id)}>
                  <svg viewBox="0 0 24 24" aria-hidden><path d={t.icon} /></svg>
                  {t.label}
                </button>
              ))}
            </nav>
            <CountryCode.Provider value={country.iso3}>
            <div className="ledger">
              {tab === 'economy' && country.economy.map((s) => <Section key={s.title} section={s} />)}
              {tab === 'politics' && <PoliticsView country={country} />}
              {tab === 'population' && country.population.map((s) => <Section key={s.title} section={s} />)}
              {tab === 'geography' && <GeographyView country={country} />}
              {tab === 'culture' && <CultureView country={country} />}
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
