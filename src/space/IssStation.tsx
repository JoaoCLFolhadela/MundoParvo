/** The International Space Station up close (see Station.tsx) */
import { lazy, useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { explorer } from '../hooks/useExplorer';
import { MODULE_IDS } from '../data/spaceFinds';
import { useMoney } from '../hooks/useCurrency';
import data from './issTrends.json';
import { SOURCES, fillTrends } from './issTrends';
import type { IssPart } from './iss';
import { loadIss } from './issModel';
import Station, { type Craft, type Parts, type StationProps } from './Station';
import { INSIDE_SOURCES } from './inside/places';
import './issCharts.css';

const InsideView = lazy(() => import('./inside/Inside'));

const latest = (points: number[][]) => points[points.length - 1][1];

const TILES = [['Height', '420 km'], ['One lap', '93 min'], ['Speed', '7.7 km/s'], ['Crew', '7']];
const ABOUT = [
  ['First module', '20 November 1998'],
  ['Lived in since', '2 November 2000'],
  ['End to end', '109 m'],
  ['Weight', '420 tonnes'],
  ['People so far', String(latest(data.cumulativeVisitors))],
  ['Their countries', String(latest(data.cumulativeCountries))],
  ['Retires', '2030'],
];
const PARTNERS = [
  ['United States', 'The girder and big solar wings, Unity, Destiny, Harmony, Tranquility and Quest'],
  ['Russia', 'Zarya (paid for by the United States), Zvezda, Poisk, Rassvet, Nauka and Prichal'],
  ['Europe', 'The Columbus laboratory and the Cupola window'],
  ['Japan', 'Kibo, the largest laboratory'],
  ['Canada', 'Canadarm2, the robot arm'],
];
const FACTS = [
  'The crew sees about 16 sunrises a day.',
  'About 98% of the water on board is recovered, sweat and urine included.',
  'On a clear evening you can see the station from the ground with the naked eye.',
  'Oleg Kononenko and Nikolai Chub stayed 374 days in a row, from 2023 to 2024.',
];

/** The station's charts through time, in a window of their own like a country's */
function Trends({ onClose }: { onClose: () => void }) {
  const money = useMoney();
  const body = useRef<HTMLDivElement>(null);
  useEffect(() => fillTrends(body.current!, { money, withSources: false }), [money]);
  return createPortal(
    <div className="modal-backdrop" onClick={onClose}>
      <div className="trends-window sl-window" onClick={(e) => e.stopPropagation()} role="dialog" aria-label="Trends of the International Space Station">
        <button className="sl-close" onClick={onClose} aria-label="Close">×</button>
        <header className="window-head"><h2>ISS: trends</h2></header>
        <div ref={body} className="sl-body iss-charts" />
      </div>
    </div>,
    document.body,
  );
}

/** Picked from the list or tapped on the model */
const count = (part: IssPart) => {
  if (MODULE_IDS.includes(part.name)) explorer.recordFound(`module:${part.name}`);
};

function Modules({ parts, part, choose, enter }: Parts) {
  return (
    <ul className="iss-parts">
      {parts.map((p) => (
        <li key={p.name}>
          <button aria-pressed={part?.name === p.name} onClick={() => choose(p)}>{p.name}</button>
          {part?.name === p.name && <p>{p.note}</p>}
          {part?.name === p.name && enter(p) && <button className="iss-enter" onClick={enter(p)}>Look inside</button>}
        </li>
      ))}
    </ul>
  );
}

const ISS: Craft = {
  id: 'iss', name: 'ISS', full: 'International Space Station', load: loadIss, ships: true, onPart: count, facts: FACTS, Trends,
  reviewed: 'Reviewed December 2026', sources: [...SOURCES, ...INSIDE_SOURCES] as unknown as Craft['sources'],
  Inside: ({ part, onClose }) => <InsideView start={part === 'Cupola' ? 'cupola' : 'hatch'} onClose={onClose} />, rooms: ['Tranquility', 'Cupola'],
  overview: (
    <>
      <div className="sl-tiles">{TILES.map(([k, v]) => <div key={k}><span>{k}</span><b>{v}</b></div>)}</div>
      <dl className="sl-rows">{ABOUT.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
    </>
  ),
  tabs: [
    { id: 'modules', label: 'Modules', icon: 'M3 9h5v6H3zM8 11h3M11 7h6v10h-6zM17 11h4', body: (p) => <Modules {...p} /> },
    { id: 'partners', label: 'Partners', icon: 'M6 21V4M6 5h12l-3 4 3 4H6', body: () => <dl className="iss-partners">{PARTNERS.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl> },
  ],
};

export default function IssStation(props: StationProps) {
  return <Station craft={ISS} {...props} />;
}
