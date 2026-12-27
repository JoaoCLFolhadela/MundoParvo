import type { Culture } from '../../types';
import kotor from './heritage/kotor.jpg';
import perast from './heritage/perast.jpg';
import durmitor from './heritage/durmitor.jpg';
import kotorWalls from './heritage/kotor-walls.jpg';
import tara from './heritage/tara.jpg';
import stecci from './heritage/stecci.jpg';

const commons = (file: string) => `https://commons.wikimedia.org/wiki/File:${file}`;

export const heritage: NonNullable<Culture['heritage']> = {
  total: 4,
  note: 'Four inscriptions: the Kotor region (1979), Durmitor National Park (1980), the Stećci tombstones (2016) and the Venetian Works of Defence (2017). Six sites and parts of them are shown here.',
  source: { name: 'UNESCO World Heritage Centre', url: 'https://whc.unesco.org/en/statesparties/me' },
  sites: [
    { name: 'Natural and Culturo-Historical Region of Kotor', place: 'Bay of Kotor', inscribed: '1979', image: kotor, imageCredit: 'Ggia, CC BY-SA 3.0', imagePage: commons('20090719_Crkva_Gospa_od_Zdravlja_Kotor_Bay_Montenegro.jpg'), detail: 'The deep Adriatic bay with the walled medieval town of Kotor and its Romanesque cathedral. It was one of the first sites on the list, put there after the 1979 earthquake. Shown: the church of Our Lady of Health above the bay.', wiki: 'https://en.wikipedia.org/wiki/Kotor' },
    { name: 'Perast', place: 'Bay of Kotor', inscribed: '1979', image: perast, imageCredit: 'FrDr, CC BY-SA 4.0', imagePage: commons('Perast_100.jpg'), detail: 'A small baroque town of sea captains’ palaces, 16 churches and two islets with chapels. In the 17th–18th centuries its fleet was the pride of the Republic of Venice.', wiki: 'https://en.wikipedia.org/wiki/Perast' },
    { name: 'Durmitor National Park', place: 'Durmitor, near Žabljak', inscribed: '1980', image: durmitor, imageCredit: 'Ad Meskens, CC BY-SA 4.0', imagePage: commons('Montenegro_NP_Durmitor_Black_Lake_02.jpg'), detail: 'A glacial limestone massif with 18 lakes, such as the Black Lake, forests, and the 82 km Tara Canyon. Shown: the Black Lake below the Meded peak.', wiki: 'https://en.wikipedia.org/wiki/Durmitor', visitors: { count: 300000, qualifier: 'about', year: '2024', confidence: 'official', source: { name: 'National Parks of Montenegro, via Boka News', url: 'https://bokanews.me/nacionalne-parkove-posjetilo-700-hiljada-turista/' } } },
    { name: 'Tara River Canyon', place: 'Durmitor National Park', inscribed: '1980', image: tara, imageCredit: 'Daniel Borsos, CC BY-SA 3.0', imagePage: commons('Мост_Джурджевича.jpg'), detail: 'Part of the Durmitor World Heritage area: a canyon up to 1,300 m deep, spanned by the 365 m Đurđevića Tara Bridge of 1940, a national symbol and a zipline site.', wiki: 'https://en.wikipedia.org/wiki/%C4%90ur%C4%91evi%C4%87a_Tara_Bridge' },
    { name: 'Venetian Works of Defence: Fortifications of Kotor', place: 'Kotor', inscribed: '2017', image: kotorWalls, imageCredit: 'Sailko, CC BY 3.0', imagePage: commons('Mura_di_cattaro,_05.JPG'), detail: 'Kotor’s 4.5 km walls climb the mountain above the old town to the fortress of San Giovanni at 280 m. They form part of a transnational site of Venetian fortifications in Italy, Croatia and Montenegro, 16th–17th century.', wiki: 'https://en.wikipedia.org/wiki/Fortifications_of_Kotor' },
    { name: 'Stećci Medieval Tombstone Graveyards', place: 'Žabljak and other sites', inscribed: '2016', image: stecci, imageCredit: 'Calistemon, CC BY-SA 4.0', imagePage: commons('Stećci_south-east_of_Žabljak,_Montenegro,_September_2022_01.jpg'), detail: 'Large carved limestone tombstones of the 12th–16th centuries, shared with Bosnia and Herzegovina, Croatia and Serbia. The Montenegrin component is the Grčko groblje (Greek graveyard) necropolis near Žabljak.', wiki: 'https://en.wikipedia.org/wiki/Ste%C4%87ci', imagePage: 'https://commons.wikimedia.org/wiki/File:Ste%C4%87ci_south-east_of_%C5%BDabljak,_Montenegro,_September_2022_05.jpg' },
  ],
};
