/** Perseverance up close: down through orbital pictures to the floor of Jezero, its model there with a short ledger */
import Station, { type Craft, type StationProps } from '../Station';
import { descend } from './descend';
import { loadRover, METRE } from './roverModel';
import './rover.css';

type Rows = [string, string][];

const TOOLS = 'M14 4a5 5 0 0 0-5 6.5L3.5 16a2 2 0 0 0 3 3l5.5-5.5A5 5 0 0 0 19 8l-3 3-3-3 3-3a5 5 0 0 0-2-1z';
const JOURNEY = 'M5 3v18M5 6h.01M5 12h.01M5 18h.01M9 6h11M9 12h11M9 18h7';

const TILES: Rows = [['Landed', '2021'], ['Driven', 'Over 45 km'], ['Weight', '1,025 kg'], ['Length', '3 m']];
const ROWS: Rows = [['From', 'United States'], ['Where', 'Jezero crater'], ['Powered by', 'Heat from plutonium'], ['Sample tubes', '43 carried, over 30 filled'], ['Top speed', 'About 150 m an hour']];
/** What it carries to do its science */
const INSTRUMENTS: Rows = [
  ['Mastcam-Z', 'Two cameras that zoom, for colour pictures and depth.'],
  ['SuperCam', 'Fires a laser at rocks and reads the flash.'],
  ['PIXL', 'Maps what a rock is made of, grain by grain, with X-rays.'],
  ['SHERLOC', 'Searches with ultraviolet light for carbon compounds and minerals left by water.'],
  ['RIMFAX', 'Radar that sees the layers under the ground.'],
  ['MEDA', 'The weather station.'],
  ['MOXIE', 'Made oxygen out of the thin Martian air, as a trial for future crews.'],
];
const STORY: Rows = [
  ['2020', 'Leaves Florida on 30 July.'],
  ['2021', 'Lowered to the ground on cables on 18 February. Its helicopter makes the first powered flight on another planet in April, and the first rock core follows in September.'],
  ['2022', 'Reaches the old river delta, where mud settled in a lake billions of years ago.'],
  ['2024', 'Ingenuity’s last flight in January. In July it drills Cheyava Falls, a rock with leopard spots.'],
  ['2025', 'Scientists report that the spots may be a sign of ancient life. Other causes cannot be ruled out.'],
  ['2026', 'The mission to bring the samples home loses its funding. In October the rover takes the record for distance driven on another world.'],
];

const list = (rows: Rows) => <dl className="sl-rows">{rows.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>;
const timeline = (rows: Rows) => <dl className="craft-journey">{rows.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>;

const ROVER: Craft = {
  id: 'perseverance',
  name: 'Perseverance',
  full: 'Mars rover',
  load: loadRover,
  arrive: descend,
  // The panorama was taken from the rover's own mast, two metres up
  surface: { around: `${import.meta.env.BASE_URL}space/mars/around.webp`, eye: 2 * METRE },
  overview: (
    <>
      <p className="sl-intro">A robot geologist in what was once a lake, looking for signs that something lived there.</p>
      <div className="sl-tiles">{TILES.map(([k, v]) => <div key={k}><span>{k}</span><b>{v}</b></div>)}</div>
      {list(ROWS)}
    </>
  ),
  tabs: [
    { id: 'instruments', label: 'Instruments', icon: TOOLS, body: () => timeline(INSTRUMENTS) },
    { id: 'journey', label: 'Journey', icon: JOURNEY, body: () => timeline(STORY) },
  ],
  facts: [
    'Its landing took about seven minutes, and it had to manage them alone: a radio message from Earth would have arrived too late.',
    'A piece of the Wright brothers’ first aeroplane flew on Mars, taped under Ingenuity’s solar panel.',
    'It carries a small piece of a meteorite that came from Mars, sent back home.',
    'Its parachute hid a message in the pattern of its stripes: “Dare mighty things”.',
  ],
  reviewed: 'Reviewed December 2026',
  sources: [
    ['NASA, Perseverance rover', 'https://science.nasa.gov/mission/mars-2020-perseverance/'],
    ['JPL, record for distance driven', 'https://www.jpl.nasa.gov/news/nasas-perseverance-sets-off-world-record-for-total-distance-driven/'],
    ['JPL, Ingenuity’s mission ends', 'https://www.jpl.nasa.gov/news/after-three-years-on-mars-nasas-ingenuity-helicopter-mission-ends/'],
    ['3D models: NASA 3D Resources', 'https://github.com/nasa/NASA-3D-Resources'],
    ['Panorama: NASA/JPL-Caltech/ASU/MSSS, rover painted out', 'https://commons.wikimedia.org/wiki/File:Mastcam-Z%27s_First_360-Degree_Panorama.jpg'],
    ['Orbital pictures: NASA/JPL/USGS (Viking, CTX, HiRISE), tinted', 'https://astrogeology.usgs.gov/search/map/mars_2020_terrain_relative_navigation_hirise_orthorectified_image_mosaic'],
  ],
};

export default function RoverStation(props: StationProps) {
  return <Station craft={ROVER} {...props} />;
}
