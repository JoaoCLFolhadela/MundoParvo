/** Hubble, Webb, Voyager 1, Juno, Cassini, the Eagle lander, the Reconnaissance Orbiter and Parker up close (see Station.tsx): a model and a short ledger each */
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
  {
    id: 'apollo11', name: 'Apollo 11', full: 'Lunar module Eagle',
    about: 'The craft that carried the first people down to the Moon. Its lower half is still standing where it landed.',
    tiles: [['Landed', '20 July 1969'], ['Height', '7 m'], ['Legs span', '9.4 m'], ['Weight', '15 tonnes']],
    rows: [['Launched', '16 July 1969'], ['Built by', 'Grumman, United States'], ['Crew', 'Neil Armstrong and Buzz Aldrin'], ['Where', 'Sea of Tranquility'], ['Stayed', 'More than 21 hours']],
    journey: [
      ['16 July', 'Leaves Earth on a Saturn V rocket, along with the mother ship Columbia.'],
      ['20 July', 'Parts from Columbia, where Michael Collins stays, and heads down.'],
      ['Descent', 'The computer sounds alarms, and Armstrong steers past a field of boulders.'],
      ['Landing', 'Touches down with little fuel to spare. “The Eagle has landed.”'],
      ['21 July', 'The upper half lifts off, using the lower half as its launch pad.'],
      ['After', 'The crew move back to Columbia, and the upper half is left circling the Moon.'],
    ],
    facts: [
      'A switch needed for lift-off was broken by accident, and Aldrin pushed it in with a felt-tip pen.',
      'A plaque on its ladder says “We came in peace for all mankind”.',
      'Nobody knows where the upper half ended up.',
    ],
    sources: [
      ['Wikipedia, Lunar Module Eagle', 'https://en.wikipedia.org/wiki/Lunar_Module_Eagle'],
      ['Wikipedia, Apollo 11', 'https://en.wikipedia.org/wiki/Apollo_11'],
      ['Wikipedia, Apollo Lunar Module', 'https://en.wikipedia.org/wiki/Apollo_Lunar_Module'],
      ['3D model: NASA 3D Resources', 'https://github.com/nasa/NASA-3D-Resources'],
    ],
  },
  {
    id: 'mro', name: 'Reconnaissance Orbiter', full: 'Mars orbiter',
    about: 'A sharp eye over Mars. It photographs the ground in fine detail and passes messages home from the rovers.',
    tiles: [['Arrived', '2006'], ['One lap', '112 min'], ['Dish', '3 m'], ['Weight', '2.2 tonnes']],
    rows: [['Launched', '12 August 2005'], ['From', 'United States'], ['Height over Mars', '250 to 316 km'], ['Main camera', 'A telescope half a metre wide'], ['Powered by', 'Sunlight, on two panels']],
    journey: [
      ['2005', 'Launched on an Atlas V rocket.'],
      ['2006', 'Goes into orbit, then spends months skimming the thin air to lower its path.'],
      ['2008', 'Photographs the Phoenix lander coming down on its parachute.'],
      ['2012', 'Catches Curiosity on its parachute too.'],
      ['2021', 'Perseverance lands at a site it helped to choose.'],
      ['Since', 'Still at work, long past its planned life.'],
    ],
    facts: [
      'From 300 km up, its best camera can make out things about 30 cm across.',
      'It has seen fresh craters that dug up clean water ice.',
      'By 2017 one of its cameras had pictured more than 99% of Mars.',
    ],
    sources: [
      ['Wikipedia, Mars Reconnaissance Orbiter', 'https://en.wikipedia.org/wiki/Mars_Reconnaissance_Orbiter'],
      ['3D model: NASA 3D Resources', 'https://github.com/nasa/NASA-3D-Resources'],
    ],
  },
  {
    id: 'parker', name: 'Parker Solar Probe', full: 'Sun probe',
    about: 'It flies closer to the Sun than anything before it, through its outer air, hiding behind a heat shield.',
    tiles: [['From the Sun', '6.2 million km'], ['Top speed', '191 km/s'], ['Heat shield', '2.3 m'], ['Weight', '685 kg']],
    rows: [['Launched', '12 August 2018'], ['From', 'United States'], ['Named after', 'Eugene Parker, a solar scientist'], ['One lap', '88 days'], ['Shield', 'Carbon, 11 cm thick']],
    journey: [
      ['2018', 'Launched on a Delta IV Heavy rocket, and soon comes closer to the Sun than any craft before.'],
      ['2021', 'Becomes the first to fly through the Sun’s outer air.'],
      ['2024', 'The seventh and last swing past Venus tightens its path.'],
      ['2024', 'On 24 December it makes its closest pass, and survives.'],
      ['2025', 'Its main mission ends.'],
      ['2029', 'Its extra mission is approved to run until then.'],
    ],
    facts: [
      'At its fastest it could go from Lisbon to New York in about half a minute.',
      'It was the first NASA craft named after a person still living.',
      'It carries a memory card with the names of over a million people.',
    ],
    sources: [
      ['Wikipedia, Parker Solar Probe', 'https://en.wikipedia.org/wiki/Parker_Solar_Probe'],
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
