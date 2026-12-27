// What there is to ask about in each room: a marker, and a line or two once it is pressed
import { spot, type Spot } from './rooms'
import type { PlaceId } from './places'

export interface Point {
  id: string
  name: string
  note: string
  at: Spot
  /** The places it can be seen from */
  from: PlaceId[]
}

/*
 * Facts read December 2026 on the pages listed under INSIDE_SOURCES. Where each thing hangs is our own arrangement, so
 * no note says which wall it is on.
 */
export const POINTS: Point[] = [
  { id: 'window', name: 'The round window', note: '80 cm across, the largest window ever flown in space.', at: spot('tranquility', 4.3, -0.44, -3.02), from: ['cupola'] },
  { id: 'shutters', name: 'Side windows', note: 'Outside, each has a shutter that shuts out heat and tiny flying debris. The crew opens it to look out.', at: spot('tranquility', 3.62, 0, -2.72), from: ['cupola'] },
  { id: 'arm', name: 'Robot arm controls', note: 'One of the two desks from which Canadarm2 is driven, here with a view of what it is doing.', at: spot('tranquility', 5.08, 0.3, -1.98), from: ['cupola'] },
  { id: 'camera', name: 'Camera', note: 'Taking pictures of the Earth is a favourite way to spend free time.', at: spot('tranquility', 3.88, 0.36, -2.16), from: ['cupola'] },
  { id: 'toilet', name: 'Toilet', note: 'With no gravity to help, a stream of air pulls everything down. The urine goes on to become drinking water.', at: spot('tranquility', 1.13, -1.6, -0.45), from: ['hatch'] },
  { id: 'water', name: 'Water recovery', note: 'Urine is boiled in a spinning drum: without gravity, steam and water don’t part by themselves.', at: spot('tranquility', 1.13, 0.2, -1.02), from: ['hatch'] },
  { id: 'oxygen', name: 'Oxygen maker', note: 'Splits water into oxygen to breathe and hydrogen, which goes overboard.', at: spot('tranquility', 1.13, 1, 0.15), from: ['hatch', 'middle'] },
  { id: 'air', name: 'Air cleaner', note: 'It takes carbon dioxide out of the air, along with traces of other gases.', at: spot('tranquility', 2.19, 1, 0.2), from: ['hatch', 'middle'] },
  { id: 'treadmill', name: 'Treadmill', note: 'Bungee cords hold the runner down. It is called COLBERT: the comedian’s fans voted to name this whole module after him, and NASA gave him the treadmill.', at: spot('tranquility', 2.2, -0.95, -0.35), from: ['hatch', 'middle'] },
  { id: 'lifter', name: 'Weight machine', note: 'Weights weigh nothing here, so the bar pulls against two cylinders of vacuum, with up to 272 kg.', at: spot('tranquility', 5.3, 0, -0.25), from: ['hatch', 'middle'] },
  { id: 'duct', name: 'Air duct', note: 'Warm air doesn’t rise here. Without fans, the breath of someone asleep would gather round their head.', at: spot('tranquility', 3.4, 0.66, 0.66), from: ['hatch', 'middle'] },
  { id: 'rails', name: 'Blue rails', note: 'Crews pull themselves along by hand, and hook a foot under a rail to stay put.', at: spot('tranquility', 2.7, -1, 0.35), from: ['middle'] },

  // Unity
  { id: 'table', name: 'Crew table', note: 'Food packets are held down with velcro, or they would float off.', at: spot('unity', 1.95, 0.1, -0.45), from: ['unity'] },
  { id: 'tap', name: 'Water dispenser', note: 'Dinner comes dried in a packet. A needle squirts in hot or warm water to bring it back.', at: spot('unity', 1.3, 0.98, 0.15), from: ['unity'] },
  { id: 'speed', name: 'Speed limit', note: 'Two joke signs went up in 2003, one in miles an hour and one in km/h. The station flies at 28,000 km/h.', at: spot('unity', 0.95, 0.47, 0.82), from: ['unity'] },
  { id: 'guitar', name: 'Guitar', note: 'There has been a guitar up here since at least 2003, and a flute and a keyboard too.', at: spot('unity', 2.4, -0.95, 0.42), from: ['unity'] },
  { id: 'joint', name: 'First join', note: 'The station began here: a Russian piece and an American one were joined on 6 December 1998.', at: spot('unity', 0.9, 0, 0.66), from: ['unity'] },
  { id: 'walls', name: 'Inside the walls', note: 'This module holds around 50,000 mechanical items and 121 cables.', at: spot('unity', 4.45, -0.98, -0.3), from: ['unity'] },

  // Destiny
  { id: 'floorwindow', name: 'Floor window', note: 'This 51 cm window is made of telescope-quality glass, for photographing the Earth.', at: spot('destiny', 5.045, 0, -1.0), from: ['destiny'] },
  { id: 'robotics', name: 'Robot arm desk', note: 'The big arm, Canadarm2, can be driven from here, but today most of its moves are commanded from the ground.', at: spot('destiny', 5.045, 0.9, 0.1), from: ['destiny'] },
  { id: 'fire', name: 'Fire chamber', note: 'Without gravity, flames burn as balls and are often invisible. Five cameras watch them in a sealed 100-litre chamber.', at: spot('destiny', 5.045, -0.95, 0.15), from: ['destiny'] },
  { id: 'glovebox', name: 'Glovebox', note: 'Built-in gloves let the crew work with liquids, fire and hazardous materials while they stay sealed inside.', at: spot('destiny', 6.1, -0.9, 0), from: ['destiny'] },
  { id: 'freezer', name: 'Freezer', note: 'Samples wait here at −80 °C until a ship takes them home.', at: spot('destiny', 7.155, 0.95, -0.1), from: ['destiny'] },
  { id: 'bell', name: 'Ship’s bell', note: 'An old navy custom lives on: the bell is rung when a crew arrives or leaves.', at: spot('destiny', 7.62, -0.95, 0.5), from: ['destiny'] },

  // Harmony
  { id: 'cabins', name: 'Sleeping cabins', note: 'There is room here for four people to sleep.', at: spot('harmony', 1.42, -0.92, 0.2), from: ['harmony'] },
  { id: 'bag', name: 'Sleeping bag', note: 'With no up or down, sleeping upright or not makes no difference.', at: spot('harmony', 1.42, 1.6, 0), from: ['cabin'] },
  { id: 'name', name: 'Named by schoolchildren', note: 'The name Harmony won a contest that 2,200 schoolchildren from 32 US states took part in.', at: spot('harmony', 5.36, -1, -0.35), from: ['harmony'] },
  { id: 'dock', name: 'Docking port', note: 'Dragon and Starliner capsules dock beyond this shut hatch.', at: spot('harmony', 5.35, 0, 0), from: ['harmony'] },

  // Columbus
  { id: 'garden', name: 'Space garden', note: 'The first lettuce grown here was eaten on 10 August 2015, after 33 days under pink light.', at: spot('columbus', 2.675, 0.85, 0.2), from: ['columbus'] },
  { id: 'racks', name: 'Science racks', note: 'These study cells and small plants, how liquids behave, and the human body.', at: spot('columbus', 3.73, -0.98, 0.1), from: ['columbus'] },
  { id: 'price', name: 'Price tag', note: 'This European laboratory cost €1.4 bn.', at: spot('columbus', 6.25, 0, 0.74), from: ['columbus'] },

  // Kibo
  { id: 'size', name: 'Biggest room', note: 'This Japanese laboratory is the largest single module on the station.', at: spot('kibo', 3.2, 0.98, 0.5), from: ['kibo'] },
  { id: 'store', name: 'Store room', note: 'This hatch overhead leads up to a store room on the roof.', at: spot('kibo', 7.3, 0, 0.98), from: ['kibo'] },
  { id: 'arm2', name: 'Outdoor arm', note: 'Outside, a 10 m robot arm with a finer 2 m one at its tip tends a terrace with room for 12 experiments.', at: spot('kibo', 9.0, 0.92, 0.1), from: ['kibo', 'airlock'] },
  { id: 'lock', name: 'Small airlock', note: 'Experiments go outside through here. So do small satellites: a robot arm let the first five go on 4 October 2012.', at: spot('kibo', 10.45, 0, -0.33), from: ['kibo', 'airlock'] },

  // Quest
  { id: 'suit', name: 'American spacesuit', note: 'It handles breathing and cooling for 8 hours, plus 30 minutes in reserve.', at: spot('quest', 1.85, 0.51, 0.68), from: ['quest'] },
  { id: 'mirror', name: 'Backward writing', note: 'The words on the chest are back to front: the astronaut reads them in a mirror worn on the wrist.', at: spot('quest', 1.9, 0.46, 0.27), from: ['quest'] },
  { id: 'pressure', name: 'Suit pressure', note: 'Inside a spacesuit there is pure oxygen, at less than a third of the air pressure on the ground.', at: spot('quest', 1.85, -0.51, 0.68), from: ['quest'] },
  { id: 'sleepover', name: 'Camping out', note: 'Crews breathe oxygen and lower the pressure before going out, or they’d get the bends like divers. Some have camped here overnight.', at: spot('quest', 0.86, 0.98, 0.0), from: ['quest'] },
  { id: 'umbilical', name: 'Suit panel', note: 'Until they head out, two suits hang from this panel, which gives them power, water and oxygen.', at: spot('quest', 3.95, -0.9, 0.15), from: ['crewlock'] },
  { id: 'out', name: 'Way out', note: 'Once the air has been let out, this hatch opens straight into space.', at: spot('quest', 4.62, 0, -0.95), from: ['crewlock'] },

  // Leonardo
  { id: 'bags', name: 'Storage bags', note: 'Spare parts, supplies and rubbish all wait here.', at: spot('leonardo', 2.4, 0.62, 0.5), from: ['leonardo'] },
  { id: 'cargo', name: 'Cargo veteran', note: 'This room rode up and down 8 times in the Space Shuttle before staying for good on 1 March 2011.', at: spot('leonardo', 3.1, 0, 1.9), from: ['leonardo'] },
  { id: 'wash', name: 'Washing corner', note: 'The crew wash here behind a curtain. Water clings to the skin instead of running off.', at: spot('leonardo', 4.515, -0.95, 0.6), from: ['leonardo'] },
  { id: 'davinci', name: 'Leonardo', note: 'This Italian-built room is named after Leonardo da Vinci.', at: spot('leonardo', 5.6, 0, 0.15), from: ['leonardo'] },

  // BEAM
  { id: 'fabric', name: 'Soft walls', note: 'The walls are layers of fabric. The room flew up folded, 2.16 m long, and grew to 4.01 m.', at: spot('beam', 2.2, -1.35, 0.3), from: ['beam'] },
  { id: 'puffs', name: 'Slow inflation', note: 'On 28 May 2016 it was filled with air in 25 bursts over seven hours.', at: spot('beam', 2.7, 0, 1.35), from: ['beam'] },
  { id: 'tanks', name: 'Air tanks', note: 'The air in these helped to fill the room once it was fastened in place.', at: spot('beam', 3.5, -0.5, 0.5), from: ['beam'] },
  { id: 'beamstore', name: 'Extra storage', note: 'The test went so well that it became a store for up to 130 bags, approved to stay until 2028.', at: spot('beam', 2.05, 0.8, -0.16), from: ['beam'] },

  // Zarya
  { id: 'lockers', name: 'Lockers', note: 'Today this is mostly a store room, with 16 fuel tanks fixed outside.', at: spot('zarya', 6.9, 0.9, 0.1), from: ['zarya'] },
  { id: 'first', name: 'First piece', note: 'The whole station started with this module. It flew alone for 16 days before the next piece was joined.', at: spot('zarya', 6.3, -0.9, -0.1), from: ['zarya'] },
  { id: 'machinery', name: 'Under the floor', note: 'The machinery runs beneath these boards. Six batteries here kept the young station alive.', at: spot('zarya', 4.6, 0.35, -1), from: ['zarya'] },
  { id: 'money', name: 'Who paid', note: 'Russia built it with American money.', at: spot('zarya', 2.2, 0.9, 0.1), from: ['zarya'] },

  // Zvezda
  { id: 'zvtable', name: 'First table', note: 'The first crews ate here. Everything needs velcro or a strap to stay put.', at: spot('zvezda', 4.72, -0.62, -0.18), from: ['zvezda'] },
  { id: 'oxygenmaker', name: 'Oxygen maker', note: 'Waste water becomes air to breathe: Elektron makes up to 5 kg of oxygen a day from it.', at: spot('zvezda', 4.32, 1.0, -0.1), from: ['zvezda'] },
  { id: 'belt', name: 'Treadmill', note: 'Without at least 2 hours of exercise a day, crews lose muscle and bone.', at: spot('zvezda', 6.02, 0.1, -1.08), from: ['zvezda'] },
  { id: 'leak', name: 'Slow leak', note: 'In September 2019 crews noticed that air was escaping, very slowly, from the tunnel behind the far hatch.', at: spot('zvezda', 0.95, 0, -0.12), from: ['zvezda'] },
  { id: 'zcabin', name: 'Cabin for one', note: 'This private cabin has its own window, 22.5 cm across.', at: spot('zvezda', 2.7, 2.0, 0.22), from: ['bunk'] },
  { id: 'zbag', name: 'Sleeping bag', note: 'It is strapped to the wall, or the sleeper would drift away. A band holds the pillow in place.', at: spot('zvezda', 3.12, 1.68, -0.05), from: ['bunk'] },
  { id: 'zwindow', name: 'Largest window', note: 'At 40 cm across, this is the biggest of the module’s 13 windows.', at: spot('zvezda', 7.68, 0.1, -1.05), from: ['post'] },
  { id: 'pilot', name: 'Steering desk', note: 'If an arriving cargo ship’s autopilot fails, the crew can steer it in from here, watching on television.', at: spot('zvezda', 10.15, 0, -0.5), from: ['post'] },

  // Poisk
  { id: 'orlan', name: 'Russian spacesuit', note: 'It opens at the back like a fridge. One person can climb in without help, in 5 minutes.', at: spot('poisk', 2.62, 0.42, 0.28), from: ['poisk'] },
  { id: 'doors', name: 'Two ways out', note: 'Both of these round doors, a metre across, lead straight outside.', at: spot('poisk', 1.95, -1, 0), from: ['poisk'] },

  // Rassvet
  { id: 'rassvetstore', name: 'Packed for later', note: 'It arrived full of cargo, with parts for the Nauka laboratory, which only came 11 years later.', at: spot('rassvet', 3.35, 0.12, -0.45), from: ['rassvet'] },
  { id: 'soyuz', name: 'Soyuz port', note: 'Russia’s Soyuz spaceships dock at the far end.', at: spot('rassvet', 4.75, 0, 0), from: ['rassvet'] },

  // Nauka
  { id: 'nbox', name: 'Experiment bench', note: 'Gloves reach into this sealed box, so experiments can be worked on without being touched.', at: spot('nauka', 5.2, 0.65, 0.15), from: ['nauka'] },
  { id: 'ncabin', name: 'Extra comforts', note: 'A new cabin and toilet for the Russian side arrived with this laboratory.', at: spot('nauka', 4.23, -1, 0.1), from: ['nauka'] },
  { id: 'spin', name: 'Surprise spin', note: 'Hours after docking, Nauka’s thrusters fired by mistake and turned the whole station round one and a half times.', at: spot('nauka', 8.7, -0.95, 0.25), from: ['nauka'] },

  // Prichal
  { id: 'ports', name: 'Six ways out', note: 'This ball has six round openings: one leads to Nauka, the others wait for ships.', at: spot('prichal', 3.3, 0, 0), from: ['prichal'] },
  { id: 'reuse', name: 'Spare plan', note: 'It was also meant for a Russian station of its own, called OPSEK, which was never built.', at: spot('prichal', 1.82, 1.4, 0), from: ['prichal'] },
]

export const INSIDE_SOURCES: [string, string][] = [
  ['ESA, Cupola', 'https://www.esa.int/Science_Exploration/Human_and_Robotic_Exploration/Node-3_Cupola/Cupola'],
  ['ESA, Oxygen Generation System', 'https://www.esa.int/Our_Activities/Human_Spaceflight/Node-3_Cupola/Oxygen_Generation_System_Rack'],
  ['ESA, how air moves on board', 'https://blogs.esa.int/astronauts/?p=301'],
  ...(['Unity', 'Destiny', 'Harmony', 'Columbus', 'Kibō', 'Tranquility', 'Leonardo', 'Zarya', 'Zvezda', 'Poisk', 'Rassvet'] as const).map((m): [string, string] => [`Wikipedia, ${m.replace('ō', 'o')}`, `https://en.wikipedia.org/wiki/${encodeURIComponent(m)}_(ISS_module)`]),
  ['Wikipedia, Quest', 'https://en.wikipedia.org/wiki/Quest_Joint_Airlock'],
  ['Wikipedia, BEAM', 'https://en.wikipedia.org/wiki/Bigelow_Expandable_Activity_Module'],
  ['Wikipedia, Nauka', 'https://en.wikipedia.org/wiki/Nauka_(ISS_module)'],
  ['Wikipedia, Prichal', 'https://en.wikipedia.org/wiki/Prichal_(ISS_module)'],
  ['Wikipedia, Canadarm2', 'https://en.wikipedia.org/wiki/Canadarm2'],
  ['Wikipedia, freezer (MELFI)', 'https://en.wikipedia.org/wiki/Minus_Eighty_Degree_Laboratory_Freezer_for_ISS'],
  ['Wikipedia, glovebox', 'https://en.wikipedia.org/wiki/Microgravity_Science_Glovebox'],
  ['Wikipedia, small satellites from Kibo', 'https://en.wikipedia.org/wiki/Nanoracks_CubeSat_Deployer'],
  ['Wikipedia, American suit', 'https://en.wikipedia.org/wiki/Extravehicular_Mobility_Unit'],
  ['Ingenium, the chest of the American suit', 'https://ingeniumcanada.org/education/space-suit-hero-upper-torso-assembly'],
  ['Wikipedia, Russian suit', 'https://en.wikipedia.org/wiki/Orlan_space_suit'],
  ['Wikipedia, music in space', 'https://en.wikipedia.org/wiki/Music_in_space'],
  ['Wikipedia, exercise in space', 'https://en.wikipedia.org/wiki/Effect_of_spaceflight_on_the_human_body'],
  ['collectSPACE, the ship’s bell', 'http://www.collectspace.com/news/news-110210a.html'],
  ['Scientific American, lettuce in space', 'https://www.scientificamerican.com/article/astronauts-take-first-bites-of-lettuce-grown-in-space/'],
  ['Wikipedia, weight machine (ARED)', 'https://en.wikipedia.org/wiki/Advanced_Resistive_Exercise_Device'],
  ['Wikipedia, treadmill', 'https://en.wikipedia.org/wiki/Treadmill_with_Vibration_Isolation_Stabilization'],
  ['NASA 3D Resources: American spacesuit, simplified', 'https://github.com/nasa/NASA-3D-Resources/tree/master/3D%20Models/Extravehicular%20Mobility%20Unit'],
  ['Inside view: our own model, after NASA photographs. Ground: NASA Blue Marble', 'https://science.nasa.gov/earth/earth-observatory/blue-marble-next-generation/'],
]
