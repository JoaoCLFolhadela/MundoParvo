import type { Culture } from '../../types';
import bryggen from './heritage/bryggen.jpg';
import urnes from './heritage/urnes.jpg';
import alta from './heritage/alta.jpg';
import geiranger from './heritage/geiranger.jpg';
import vega from './heritage/vega.jpg';
import rjukan from './heritage/rjukan.jpg';
import struve from './heritage/struve.jpg';

export const heritage: NonNullable<Culture['heritage']> = {
  total: 8,
  note: 'Sites are listed with inscription year. Røros Mining Town (inscribed 1980) is the eighth site and has no photo here.',
  source: { name: 'UNESCO World Heritage Centre', url: 'https://whc.unesco.org/en/statesparties/no' },
  sites: [
    { name: 'Bryggen', place: 'Bergen', inscribed: '1979', image: bryggen, imageCredit: 'Diego Delso, CC BY-SA 4.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Bryggen,_Bergen,_Noruega,_2019-09-08,_DD_115-117_PAN.jpg', detail: 'The old wharf of Bergen, a row of gabled wooden merchant houses built by the Hanseatic League and rebuilt after fires; one of the oldest trading ports in northern Europe.', wiki: 'https://en.wikipedia.org/wiki/Bryggen' },
    { name: 'Urnes Stave Church', place: 'Luster, Vestland', inscribed: '1979', image: urnes, imageCredit: 'Leo-setä, CC BY 2.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Urnes_Stave_Church_1.jpg', detail: 'A 12th-century wooden church on the Lustrafjord with carved dragon-like animals that blend Viking art and Romanesque style, the oldest surviving stave church.', wiki: 'https://en.wikipedia.org/wiki/Urnes_Stave_Church' },
    { name: 'Rock Art of Alta', place: 'Alta, Finnmark', inscribed: '1985', image: alta, imageCredit: 'Karl Brodowsky, CC BY-SA 3.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Alta-Carvings-2012-07-17-12-15-018.jpg', detail: 'Thousands of carvings and paintings made between about 7,000 and 2,000 years ago, showing reindeer, boats and hunters in the Arctic.', wiki: 'https://en.wikipedia.org/wiki/Rock_Art_of_Alta', visitors: { count: 71379, year: '2024', confidence: 'official', covers: 'Alta Museum', source: { name: 'Norwegian Museums Association', url: 'https://museumsforbundet.no/wp-content/uploads/2025/02/Tidlig-besoksstatistikk-2024-januar.pdf' } } },
    { name: 'West Norwegian Fjords: Geirangerfjord and Nærøyfjord', place: 'Møre og Romsdal and Vestland', inscribed: '2005', image: geiranger, imageCredit: 'Andreas Trepte, CC BY-SA 2.5', imagePage: 'https://commons.wikimedia.org/wiki/File:Geirangerfjord_.jpg', detail: 'Two of the world’s longest and deepest fjords, with steep walls, waterfalls and abandoned mountain farms; Norway’s only natural World Heritage site.', wiki: 'https://en.wikipedia.org/wiki/West_Norwegian_Fjords' },
    { name: 'Vegaøyan: The Vega Archipelago', place: 'Nordland', inscribed: '2004', image: vega, imageCredit: 'Dana Morris, CC BY 2.5', imagePage: 'https://commons.wikimedia.org/wiki/File:Vegavista.jpg', detail: 'A group of more than 6,500 islands where fishing families have gathered eiderdown for 1,500 years in a landscape of eider-duck houses and fishing villages.', wiki: 'https://en.wikipedia.org/wiki/Vega_Archipelago' },
    { name: 'Rjukan–Notodden Industrial Heritage Site', place: 'Telemark', inscribed: '2015', image: rjukan, imageCredit: 'Bjoertvedt, CC BY-SA 4.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Rjukan_panorama_IMG_0052.JPG', detail: 'Hydropower plants, factories and workers’ towns built from 1905 to make artificial fertiliser from the air, using the power of the Rjukan waterfall.', wiki: 'https://en.wikipedia.org/wiki/Rjukan%E2%80%93Notodden_Industrial_Heritage_Site', visitors: { count: 101262, year: '2024', confidence: 'official', covers: 'Industrial Workers Museum', source: { name: 'Norwegian Museums Association', url: 'https://museumsforbundet.no/wp-content/uploads/2025/02/Tidlig-besoksstatistikk-2024-januar.pdf' } } },
    { name: 'Struve Geodetic Arc', place: 'Hammerfest, Finnmark', inscribed: '2005', image: struve, imageCredit: 'Francesco Bini, CC BY-SA 4.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Hammerfest,_fuglenes,_memoriale_per_l%27arco_geodetico_di_struve,_misurato_a_partire_da_qui,_colonna_02.jpg', detail: 'The northern end of a chain of survey points that ran 2,820 km from Norway to the Black Sea, measuring the size and shape of the Earth in 1816–1855; shared with nine other countries.', wiki: 'https://en.wikipedia.org/wiki/Struve_Geodetic_Arc' },
  ],
};
