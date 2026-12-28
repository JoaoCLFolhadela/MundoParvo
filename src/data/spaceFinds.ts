/**
 * Everything out in space that earns Sapientia, by the ids used in src/space. It ships with the map (ranks are
 * worked out there), while the rest of space does not, so it is a list of its own: add new places here too.
 */
/** The stops on the way out, from the Earth to the oldest light */
export const VIEWS = 7;
/** The Sun, planets and moons seen up close. The Earth is the first stop, so it is not one of them */
export const WORLD_IDS = [
  'sun', 'mercury', 'venus', 'mars', 'jupiter', 'saturn', 'uranus', 'neptune',
  'moon', 'phobos', 'deimos', 'io', 'europa', 'ganymede', 'callisto', 'enceladus', 'titan', 'miranda', 'titania', 'triton',
];
/** Spacecraft, landing places, stars and galaxies whose card can be opened */
export const THING_IDS = [
  'iss', 'tiangong', 'hubble', 'webb',
  'parker', 'solarorbiter', 'soho', 'bepi', 'messenger', 'akatsuki', 'mro', 'maven', 'juno', 'clipper', 'juice', 'cassini', 'voyager2u', 'voyager2n',
  'venera7', 'venera13', 'apollo11', 'apollo17', 'luna9', 'chandrayaan3', 'change4',
  'perseverance', 'curiosity', 'zhurong', 'opportunity', 'viking1',
  'voyager', 'here', 'sgr', 'magellanic', 'andromeda', 'triangulum', 'virgo', 'perseus', 'coma', 'shapley',
];
/** What took us off the ground, met on the way up to the Earth (space/ascent.ts), in order */
export const STEP_IDS = ['gravity', 'equation', 'liquid', 'stages', 'shield', 'reuse'];
/** Tabs of the ledgers out there */
export const SPACE_TABS = [
  ...['sun', 'mercury', 'venus', 'earth', 'moon', 'mars', 'jupiter', 'saturn', 'uranus', 'neptune',
  'io', 'europa', 'ganymede', 'callisto', 'enceladus', 'titan', 'triton'].flatMap((w) => ['geography', 'life', 'satellites', 'exploration', 'stories'].map((t) => `${w}:${t}`)),
  'iss:modules', 'iss:partners', 'iss:inside', 'perseverance:instruments', 'perseverance:journey',
  ...['hubble', 'webb', 'voyager', 'juno', 'cassini', 'apollo11', 'mro', 'parker'].map((c) => `${c}:journey`),
];
/** The station's pressurised modules, by the names in space/iss.ts. Trusses, wings and ships earn nothing */
export const MODULE_IDS = [
  'Unity', 'Destiny', 'Harmony', 'Columbus', 'Kibo', 'Tranquility', 'Cupola', 'Leonardo', 'BEAM', 'Quest',
  'Zarya', 'Zvezda', 'Poisk', 'Nauka', 'Prichal', 'Rassvet',
];
/** Layers around the Earth that are not also layers of the map */
export const SPACE_LAYERS = ['sats', 'junk', 'belts', 'shield', 'aurora', 'incidents'];
