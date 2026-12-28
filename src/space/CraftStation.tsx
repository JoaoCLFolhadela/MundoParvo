/** Hubble, Webb, Voyager 1, Juno and Cassini up close (see Station.tsx): a model and a short ledger each */
import { craftModel } from './craftModel';
import Station, { type Craft, type StationProps } from './Station';

type Rows = [string, string][];

const JOURNEY = 'M5 3v18M5 6h.01M5 12h.01M5 18h.01M9 6h11M9 12h11M9 18h7';

interface Story {
  id: string;
  name: string;
  full: string;
  about: string;
  tiles: Rows;
  rows: Rows;
  /** Its life so far, by year */
  journey: Rows;
  facts: string[];
  sources: Craft['sources'];
  turn?: [number, number, number];
}

/*
 * Figures: the pages listed with each, read December 2026.
 */
const STORIES: Story[] = [
  {
    id: 'hubble', name: 'Hubble', full: 'Hubble Space Telescope',
    about: 'A telescope above the air, where stars don’t twinkle. It showed us galaxies from when the universe was young.',
    tiles: [['Height', '470 km'], ['One lap', '94 min'], ['Mirror', '2.4 m'], ['Length', '13 m']],
    rows: [['Launched', '24 April 1990'], ['Built by', 'United States and Europe'], ['Weight', '11 tonnes'], ['Repair visits', '5, the last in 2009'], ['Observations', 'Over 1.7 million']],
    journey: [
      ['1990', 'Carried up by the shuttle Discovery. Its mirror turns out to be ground very slightly wrong.'],
      ['1993', 'Astronauts fit it with what amounts to glasses, and the pictures turn sharp.'],
      ['1995', 'Stares ten days at an empty-looking patch of sky and finds about 3,000 galaxies.'],
      ['2009', 'The fifth and last repair visit.'],
      ['2024', 'Down to steering with one gyroscope, keeping one in reserve.'],
      ['2030s', 'Slowly falling. Unless something lifts it, it comes down around 2033 or 2034.'],
    ],
    facts: [
      'The flaw in its first mirror was about a fiftieth of the width of a hair.',
      'It helped show that the universe is growing faster and faster.',
      'On a clear night it can be seen with the naked eye from the warmer parts of the world.',
    ],
    sources: [
      ['NASA, Hubble', 'https://science.nasa.gov/mission/hubble/'],
      ['ESA, Hubble fact sheet', 'https://sci.esa.int/web/hubble/-/47358-fact-sheet'],
      ['3D model: NASA 3D Resources (DigitalSpace Corporation)', 'https://science.nasa.gov/3d-resources/hubble-space-telescope-a/'],
    ],
  },
  {
    id: 'webb', name: 'Webb', full: 'James Webb Space Telescope',
    about: 'A gold mirror behind a sunshield, seeing the warmth of the first galaxies. It circles the Sun in step with the Earth.',
    tiles: [['From Earth', '1.5 million km'], ['Mirror', '6.5 m'], ['Sunshield', '21 × 14 m'], ['Weight', '6.2 tonnes']],
    rows: [['Launched', '25 December 2021'], ['Built by', 'United States, Europe and Canada'], ['Mirror pieces', '18, coated in gold'], ['Sees', 'Infrared light'], ['Cold side', 'About −230 °C']],
    journey: [
      ['2021', 'Launched on Christmas Day, folded up inside an Ariane 5 rocket.'],
      ['2022', 'Unfolds on the way, reaches its place in January and sends its first pictures in July.'],
      ['Since', 'Looking further back in time than any telescope before it.'],
    ],
    facts: [
      'The gold on its mirror would weigh about as much as a golf ball.',
      'Its sunshield is about the size of a tennis court, in five layers as thin as a hair.',
      'It is too far away for astronauts to go and repair it.',
    ],
    sources: [
      ['NASA, Webb fact sheet', 'https://science.nasa.gov/mission/webb/fact-sheet'],
      ['ESA, Webb factsheet', 'https://www.esa.int/Science_Exploration/Space_Science/Webb_factsheet'],
      ['3D model: NASA 3D Resources', 'https://github.com/nasa/NASA-3D-Resources'],
    ],
  },
  {
    id: 'voyager', name: 'Voyager 1', full: 'Interstellar probe',
    about: 'The farthest thing people have ever made. It has left the planets behind and still calls home.',
    tiles: [['From Earth', '26 billion km'], ['Speed', '17 km/s'], ['Dish', '3.7 m'], ['Weight', '722 kg']],
    rows: [['Launched', '5 September 1977'], ['From', 'United States'], ['Twin', 'Voyager 2, launched 16 days earlier'], ['Still measuring', 'Magnetism and plasma waves'], ['Power', 'Running low']],
    journey: [
      ['1979', 'Flies past Jupiter and finds volcanoes on Io.'],
      ['1980', 'Flies past Saturn and its moon Titan, then heads up out of the planets’ path.'],
      ['1990', 'Looks back and photographs the Earth as a pale blue dot.'],
      ['2012', 'Becomes the first to reach the space between the stars.'],
      ['2026', 'So far away that its radio signal takes a whole day to reach us.'],
    ],
    facts: [
      'It carries a golden record with sounds, music and pictures from Earth, in case anyone finds it.',
      'Its computers have less memory than a car key fob.',
      'In about 40,000 years it will pass within two light years of another star.',
    ],
    sources: [
      ['NASA, Voyager', 'https://science.nasa.gov/mission/voyager/'],
      ['JPL, one light-day from Earth', 'https://www.jpl.nasa.gov/news/nasas-voyager-1-makes-history-reaching-one-light-day-from-earth/'],
      ['3D model: NASA 3D Resources', 'https://github.com/nasa/NASA-3D-Resources'],
    ],
  },
  {
    id: 'juno', name: 'Juno', full: 'Jupiter orbiter',
    about: 'It dives over the poles of Jupiter to find out what lies beneath the clouds.',
    tiles: [['Arrived', '2016'], ['Across', '20 m'], ['Weight', '3.6 tonnes'], ['From the Sun', '780 million km']],
    rows: [['Launched', '5 August 2011'], ['From', 'United States'], ['Powered by', 'Sunlight, on three long panels'], ['Armour', 'A titanium vault against radiation'], ['Passengers', 'Three LEGO figures']],
    journey: [
      ['2011', 'Launched. It swings past the Earth in 2013 to gain speed.'],
      ['2016', 'Brakes into orbit around Jupiter.'],
      ['2021', 'Passes close to Ganymede.'],
      ['2022', 'Passes close to Europa.'],
      ['2024', 'Twice within 1,500 km of Io’s volcanoes.'],
      ['2025', 'Its planned mission ends in September. It was still in touch in 2026.'],
    ],
    facts: [
      'The three LEGO figures are Galileo and the gods Jupiter and Juno.',
      'The radiation around Jupiter is the harshest of any planet.',
      'No craft powered by sunlight had gone so far from the Sun before it.',
    ],
    sources: [
      ['NASA, Juno', 'https://science.nasa.gov/mission/juno/'],
      ['JPL, Juno press kit', 'https://www.jpl.nasa.gov/news/press_kits/juno/facts'],
      ['3D model: NASA VTAD', 'https://science.nasa.gov/resource/juno-3d-model'],
    ],
  },
  {
    id: 'cassini', name: 'Cassini', full: 'Saturn orbiter',
    about: 'It spent thirteen years among the rings and moons of Saturn, and dropped a small probe onto the largest moon, Titan.',
    tiles: [['Arrived', '2004'], ['Height', '6.8 m'], ['Weight', '5.7 tonnes'], ['Orbits', '294']],
    rows: [['Launched', '15 October 1997'], ['Built by', 'United States and Europe'], ['Powered by', 'Heat from plutonium'], ['Passenger', 'Huygens, a probe for Titan'], ['Ended', '15 September 2017']],
    journey: [
      ['1997', 'Launched. It swings past Venus twice and the Earth once to gain speed.'],
      ['2000', 'Flies past Jupiter on the way.'],
      ['2004', 'Becomes the first spacecraft to orbit Saturn.'],
      ['2005', 'Huygens lands on Titan, and Cassini passes its pictures home.'],
      ['2006', 'Its radar finds what look like lakes of liquid methane and ethane on Titan.'],
      ['2017', 'Dives between Saturn and its rings, then burns up in the planet’s clouds.'],
    ],
    facts: [
      'Huygens is still the only craft to have landed in the outer Solar System.',
      'Cassini flew through jets of water spraying from the moon Enceladus.',
      'Its radio signals took more than an hour to reach the Earth.',
    ],
    sources: [
      ['Wikipedia, Cassini–Huygens', 'https://en.wikipedia.org/wiki/Cassini%E2%80%93Huygens'],
      ['Wikipedia, Huygens', 'https://en.wikipedia.org/wiki/Huygens_(spacecraft)'],
      ['3D model: NASA 3D Resources', 'https://github.com/nasa/NASA-3D-Resources'],
    ],
  },
];

const rows = (list: Rows) => <dl className="sl-rows">{list.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>;

// Built once, so that each keeps the same loader
const CRAFT: Record<string, Craft> = Object.fromEntries(STORIES.map((s) => [s.id, {
  id: s.id, name: s.name, full: s.full, facts: s.facts, sources: s.sources, reviewed: 'Reviewed December 2026',
  load: craftModel(s.id, s.turn),
  overview: (
    <>
      <p className="sl-intro">{s.about}</p>
      <div className="sl-tiles">{s.tiles.map(([k, v]) => <div key={k}><span>{k}</span><b>{v}</b></div>)}</div>
      {rows(s.rows)}
    </>
  ),
  tabs: [{ id: 'journey', label: 'Journey', icon: JOURNEY, body: () => <dl className="craft-journey">{s.journey.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl> }],
}]));

export default function CraftStation({ id, ...props }: StationProps & { id: string }) {
  return <Station key={id} craft={CRAFT[id]} {...props} />;
}
