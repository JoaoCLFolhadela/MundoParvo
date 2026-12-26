import type { Culture } from '../../types';
import split from './heritage/split.jpg';
import dubrovnik from './heritage/dubrovnik.jpg';
import plitvice from './heritage/plitvice.jpg';
import porec from './heritage/porec.jpg';
import trogir from './heritage/trogir.jpg';
import sibenik from './heritage/sibenik.jpg';
import stariGrad from './heritage/stari-grad.jpg';

const commons = (file: string) => `https://commons.wikimedia.org/wiki/File:${file}`;

export const heritage: NonNullable<Culture['heritage']> = {
  total: 10,
  note: 'Sites are listed by inscription year. Three more are not pictured: the Stećci medieval tombstones (2016, shared with Bosnia, Montenegro and Serbia), the Venetian Works of Defence (2017, shared) and the Primeval Beech Forests (2007, shared).',
  source: { name: 'UNESCO World Heritage Centre', url: 'https://whc.unesco.org/en/statesparties/hr' },
  sites: [
    { name: 'Historical Complex of Split with the Palace of Diocletian', place: 'Split', inscribed: '1979', image: split, imageCredit: 'Dennis G. Jarvis, CC BY-SA 2.0', imagePage: commons('Croatia-01239_-_The_Peristil_(9551533404).jpg'), detail: 'The retirement palace of the Roman emperor Diocletian, built around AD 305 on the Adriatic. Its walls, Peristyle courtyard and cellars are still inhabited, and the medieval city grew inside the ruins.', wiki: 'https://en.wikipedia.org/wiki/Diocletian%27s_Palace' },
    { name: 'Old City of Dubrovnik', place: 'Dubrovnik', inscribed: '1979', image: dubrovnik, imageCredit: 'Zysko serhii, CC BY-SA 4.0', imagePage: commons('The_walls_of_the_fortress_and_View_of_the_old_city._panorama.jpg'), detail: 'The walled port of the former Republic of Ragusa, which kept its independence for centuries as a trading state. It was shelled in 1991 and restored; its limestone streets and 2 km of walls are among the most visited in the Mediterranean.', wiki: 'https://en.wikipedia.org/wiki/Dubrovnik', visitors: { count: 820000, qualifier: 'over', year: '2025', confidence: 'official', covers: 'city walls', source: { name: 'Society of Friends of Dubrovnik Antiquities, via tportal', url: 'https://www.tportal.hr/biznis/clanak/zidine-dubrovnika-posjetilo-vise-ljudi-nego-sto-zagreb-ima-stanovnika-foto-20251115' } } },
    { name: 'Plitvice Lakes National Park', place: 'Lika-Senj', inscribed: '1979', image: plitvice, imageCredit: 'Zysko serhii, CC BY-SA 4.0', imagePage: commons('View_in_Plitvice_Lakes_National_Park.jpg'), detail: 'Sixteen terraced lakes in a beech and fir forest, joined by waterfalls and travertine barriers that keep growing. It is Croatia’s oldest and largest national park, and a natural site.', wiki: 'https://en.wikipedia.org/wiki/Plitvice_Lakes_National_Park', visitors: { count: 1428200, year: '2025', confidence: 'official', source: { name: 'Plitvice Lakes National Park, annual report 2025', url: 'https://np-plitvicka-jezera.hr/wp-content/uploads/2026/01/Godisnji-izvjestaj-o-radu-NP-Plitvicka-jezera-2025._26.1.2026..pdf.pdf' } } },
    { name: 'Euphrasian Basilica', place: 'Poreč, Istria', inscribed: '1997', image: porec, imageCredit: 'Aquamunda, CC BY 4.0', imagePage: commons('2025_Atrium_Euphrasius-Basilika.jpg'), detail: 'A basilica of the 6th century, built under Bishop Euphrasius, whose apse mosaics of the Virgin and saints are among the finest early Byzantine works in the western Mediterranean.', wiki: 'https://en.wikipedia.org/wiki/Euphrasian_Basilica' },
    { name: 'Historic City of Trogir', place: 'Trogir, Dalmatia', inscribed: '1997', image: trogir, imageCredit: 'Nick Savchenko, CC BY-SA 2.0', imagePage: commons('Trogir_(20611290808).jpg'), detail: 'A Greek colony that became a Venetian town on a small island. Its Romanesque and Renaissance buildings, including the cathedral of St Lawrence with Master Radovan’s carved portal, stand in a street grid laid out in Hellenistic times.', wiki: 'https://en.wikipedia.org/wiki/Trogir' },
    { name: 'Cathedral of St James', place: 'Šibenik', inscribed: '2000', image: sibenik, imageCredit: 'Berthold Werner, CC BY-SA 4.0', imagePage: commons('Šibenik_BW_2024-09-30_12-11-31.jpg'), detail: 'Built from 1431 to 1536 by Juraj Dalmatinac and Nikola Firentinac, entirely of stone: even the barrel-vaulted roof has no wood or brick. A frieze of 71 carved faces runs around the apse.', wiki: 'https://en.wikipedia.org/wiki/Cathedral_of_St._James,_%C5%A0ibenik' },
    { name: 'Stari Grad Plain', place: 'Hvar island', inscribed: '2008', image: stariGrad, imageCredit: 'Carsten Steger, CC BY-SA 4.0', imagePage: commons('Aerial_image_of_the_Stari_Grad_Plain_(view_from_the_southwest).jpg'), detail: 'Farmland on Hvar divided into square plots by Greek settlers from Paros in 384 BC. The stone walls and fields are still in use today for grapes and olives, the oldest such system in the Mediterranean.', wiki: 'https://en.wikipedia.org/wiki/Stari_Grad_Plain' },
  ],
};
