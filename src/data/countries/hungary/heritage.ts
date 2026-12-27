import type { Culture } from '../../types';
import budapest from './heritage/budapest.jpg';
import pannonhalma from './heritage/pannonhalma.jpg';
import hollokoImg from './heritage/holloko.jpg';
import tokaj from './heritage/tokaj.jpg';
import hortobagy from './heritage/hortobagy.jpg';
import aggtelek from './heritage/aggtelek.jpg';
import ferto from './heritage/ferto.jpg';

const commons = (file: string) => `https://commons.wikimedia.org/wiki/File:${file}`;

export const heritage: NonNullable<Culture['heritage']> = {
  total: 8,
  note: 'Early Christian Necropolis of Pécs (2000) is listed on the UNESCO site but has no photograph here; the Fertő landscape is shown by Fertőd palace, one of its monuments.',
  source: { name: 'UNESCO World Heritage Centre', url: 'https://whc.unesco.org/en/statesparties/hu' },
  sites: [
    { name: 'Budapest, Banks of the Danube, Buda Castle Quarter and Andrássy Avenue', place: 'Budapest', inscribed: '1987', image: budapest, imageCredit: 'Kilyann Le Hen, CC BY 4.0, via Wikimedia Commons', imagePage: commons('Hungarian_Parliament_Building_from_across_the_Danube,_2025-01-11.jpg'), detail: 'The Danube panorama joins Buda’s castle hill and Pest’s Parliament, completed in 1904, and Andrássy Avenue, the boulevard of 1870s Pest that leads to Heroes’ Square. The Danube banks were inscribed in 1987 and Andrássy Avenue added in 2002.', wiki: 'https://en.wikipedia.org/wiki/Budapest' },
    { name: 'Millenary Benedictine Abbey of Pannonhalma', place: 'Pannonhalma, Győr-Moson-Sopron', inscribed: '1996', image: pannonhalma, imageCredit: 'Civertan Grafikai Stúdió, CC BY-SA 2.5, via Wikimedia Commons', imagePage: commons('Pannonhalma_-_Bencés_apátság.jpg'), detail: 'Founded in 996 on a hill above the Little Plain, it is one of Hungary’s oldest monuments and still a working monastery with a school and a large historic library. It holds the earliest surviving text in the Hungarian language, the foundation charter of Tihany Abbey (1055).', wiki: 'https://en.wikipedia.org/wiki/Pannonhalma_Archabbey' },
    { name: 'Old Village of Hollókő', place: 'Hollókő, Nógrád', inscribed: '1987', image: hollokoImg, imageCredit: 'Kfbs06, CC BY-SA 3.0, via Wikimedia Commons', imagePage: commons('Holloko_Village_Center.jpg'), detail: 'A living Palóc village of whitewashed timber-and-adobe houses grouped under a medieval castle ruin. It was one of the first places on the UNESCO list, and about 100 people still live in the old village.', wiki: 'https://en.wikipedia.org/wiki/Holl%C3%B3k%C5%91' },
    { name: 'Tokaj Wine Region Historic Cultural Landscape', place: 'Tokaj-Hegyalja', inscribed: '2002', image: tokaj, imageCredit: 'Civertan Grafikai Stúdió, CC BY-SA 2.5, via Wikimedia Commons', imagePage: commons('Tokaj_-_Hegyalja-06.jpg'), detail: 'Terraced volcanic hills and cellars cut into the rock where Tokaji Aszú, the sweet wine of botrytised grapes, has been made for about four centuries. The region was the first in the world to classify its vineyards, in 1737.', wiki: 'https://en.wikipedia.org/wiki/Tokaj_wine_region' },
    { name: 'Hortobágy National Park – the Puszta', place: 'Hortobágy, Hajdú-Bihar', inscribed: '1999', image: hortobagy, imageCredit: 'Original uploader was user:Lily15 at hu.wikipedia, CC BY-SA 3.0', imagePage: commons('Hortobagy-ziehbrunnen.jpg'), detail: 'Hungary’s first national park (1973) and Europe’s largest natural grassland, shaped by 2,000 years of grazing. Sweep-pole wells, the nine-arched stone bridge and herds of grey cattle and racka sheep are its emblems.', wiki: 'https://en.wikipedia.org/wiki/Hortob%C3%A1gy_National_Park', imagePage: 'https://commons.wikimedia.org/wiki/File:Hortobagy_h%C3%ADd.jpg' },
    { name: 'Caves of Aggtelek Karst and Slovak Karst', place: 'Aggtelek, Borsod-Abaúj-Zemplén', inscribed: '1995', image: aggtelek, imageCredit: 'Péter Borzsák, CC BY-SA 3.0, via Wikimedia Commons', imagePage: commons('Minerva_sisakja.jpg'), detail: 'A shared system of 712 caves, with the Baradla–Domica cave running across the Hungarian–Slovak border. Inscribed in 1995 and extended in 2000, it is the first natural site that Hungary put on the list.', wiki: 'https://en.wikipedia.org/wiki/Caves_of_Aggtelek_Karst_and_Slovak_Karst' },
    { name: 'Fertő / Neusiedlersee Cultural Landscape', place: 'Fertőd and Lake Fertő, Győr-Moson-Sopron', inscribed: '2001', image: ferto, imageCredit: 'Monyesz, CC BY-SA 3.0, via Wikimedia Commons', imagePage: commons('Fertod-Kastélykapu1-2013.10.30-17.00.29x.jpg'), detail: 'A shared landscape of Hungary and Austria around a steppe lake, with reed beds, villages and the Esterházy palace at Fertőd, the "Hungarian Versailles", where Joseph Haydn served as court conductor.', wiki: 'https://en.wikipedia.org/wiki/Fert%C5%91_/_Neusiedlersee_Cultural_Landscape' },
  ],
};
