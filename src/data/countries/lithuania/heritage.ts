import type { Culture } from '../../types';
import vilnius from './heritage/vilnius.jpg';
import curonian from './heritage/curonian-spit.jpg';
import kernave from './heritage/kernave.jpg';
import kaunas from './heritage/kaunas.jpg';
import trakai from './heritage/trakai.jpg';
import crosses from './heritage/hill-of-crosses.jpg';

const commons = (file: string) => `https://commons.wikimedia.org/wiki/File:${file}`;

export const heritage: NonNullable<Culture['heritage']> = {
  total: 5,
  note: 'Lithuania has five World Heritage sites: Vilnius Historic Centre (1994), Curonian Spit (2000, shared with Russia), Kernavė (2004), the Struve Geodetic Arc (2005, shared with nine countries) and Modernist Kaunas (2023). The Kaunas card shows the old town, not the modernist district. Trakai and the Hill of Crosses are not inscribed. No yearly visitor counts were checked.',
  source: { name: 'UNESCO World Heritage Centre', url: 'https://whc.unesco.org/en/statesparties/lt' },
  sites: [
    { name: 'Vilnius Historic Centre', place: 'Vilnius', inscribed: '1994', image: vilnius, imageCredit: 'BigHead, CC BY-SA 4.0', imagePage: commons('Vilnius_old_town_by_Augustas_Didzgalvis.jpg'), detail: 'One of the largest surviving medieval old towns in Eastern Europe, with Gothic, Renaissance, baroque and classical buildings, and a skyline of church towers. The capital of the Grand Duchy of Lithuania, it kept its layout through centuries of foreign rule.', wiki: 'https://en.wikipedia.org/wiki/Vilnius_Old_Town' },
    { name: 'Curonian Spit', place: 'Neringa, Klaipėda county', inscribed: '2000', image: curonian, imageCredit: 'Hugo.arg, public domain', imagePage: commons('Mirties_slėnis_nuo_Parnidžio_kopos.JPG'), detail: 'A 98 km sand spit, 52 km of it in Lithuania, between the Baltic and the Curonian Lagoon, with dunes up to about 60 m that humans have fought to hold in place since the 19th century. Thomas Mann had a summer house at Nida.', wiki: 'https://en.wikipedia.org/wiki/Curonian_Spit' },
    { name: 'Kernavė Archaeological Site', place: 'Kernavė, Širvintos district', inscribed: '2004', image: kernave, imageCredit: 'Mindaur, CC BY-SA 4.0', imagePage: commons('Kernave_mounds_20200926.jpg'), detail: 'Hillforts and a town in the Neris valley, settled for some 10,000 years and a capital of the early Grand Duchy before the Teutonic Order burned it in 1390.', wiki: 'https://en.wikipedia.org/wiki/Kernav%C4%97', visitors: { count: 95460, year: '2024', confidence: 'official', covers: 'museum and grounds', source: { name: 'Lithuanian Ministry of Culture', url: 'https://statistika.lrkm.lt/en/statistics-on-museum-activities/statistical-reports-of-museum/34/kernave-archaeological-site-museum/m15/y2024' } } },
    { name: 'Modernist Kaunas: Architecture of Optimism', place: 'Kaunas', inscribed: '2023', image: kaunas, imageCredit: 'BigHead, CC BY-SA 4.0; photo shows the old town', imagePage: commons('Kauno_senamiestis_by_Augustas_Didzgalvis.jpg'), detail: 'When Vilnius was held by Poland, Kaunas was the interwar capital (1919–1939) and built hundreds of modernist and Art Deco buildings in 20 years. The old town in the photo lies beside the district the UNESCO listing covers.', wiki: 'https://en.wikipedia.org/wiki/Modernist_Kaunas' },
    { name: 'Trakai Island Castle', place: 'Trakai', inscribed: 'Not inscribed', image: trakai, imageCredit: 'BigHead, CC BY-SA 4.0', imagePage: commons('Traku_pilis_by_Augustas_Didzgalvis.jpg'), detail: 'A 14th–15th-century red-brick castle on an island in Lake Galvė, once the seat of Grand Duke Vytautas and later rebuilt in the 20th century. The town was also home to the Karaite community.', wiki: 'https://en.wikipedia.org/wiki/Trakai_Island_Castle', visitors: { count: 267842, year: '2024', confidence: 'official', covers: 'island castle', source: { name: 'Lithuanian Ministry of Culture', url: 'https://statistika.lrkm.lt/en/statistics-on-museum-activities/statistical-reports-of-museum/34/trakai-history-museum/m14/y2024' } } },
    { name: 'Hill of Crosses', place: 'near Šiauliai', inscribed: 'Not inscribed', image: crosses, imageCredit: 'Pudelek (Marcin Szala), CC BY-SA 3.0', imagePage: commons('Kryžių_kalnas_(Góra_Krzyży).JPG'), detail: 'A hill covered with tens of thousands of crosses. Pilgrims planted them after the 1831 uprising and again under Soviet rule, which bulldozed the hill several times. Pope John Paul II visited in 1993.', wiki: 'https://en.wikipedia.org/wiki/Hill_of_Crosses' },
  ],
};
