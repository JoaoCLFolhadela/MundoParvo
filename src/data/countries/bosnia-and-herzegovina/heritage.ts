import type { Culture } from '../../types';
// Photos: Wikimedia Commons, credited on each card
import mostar from './heritage/mostar.jpg';
import visegrad from './heritage/visegrad.jpg';
import stecci from './heritage/stecci.jpg';
import janj from './heritage/janj.jpg';
import vjetrenica from './heritage/vjetrenica.jpg';
import sarajevo from './heritage/sarajevo.jpg';
import pocitelj from './heritage/pocitelj.jpg';

const commons = (file: string) => `https://commons.wikimedia.org/wiki/File:${file}`;

export const heritage: NonNullable<Culture['heritage']> = {
  total: 5,
  note: 'Only five sites are inscribed (three cultural and two natural; two are shared with other countries), so the last two cards show famous places on the national tentative list (marked "Tentative list"). In order of inscription.',
  source: { name: 'Wikipedia: List of World Heritage Sites in Bosnia and Herzegovina (UNESCO data)', url: 'https://en.wikipedia.org/wiki/List_of_World_Heritage_Sites_in_Bosnia_and_Herzegovina' },
  sites: [
    {
      name: 'Old Bridge Area of the Old City of Mostar',
      place: 'Mostar',
      inscribed: '2005',
      image: mostar,
      imageCredit: 'Minja Klarić, CC BY-SA 4.0',
      imagePage: commons('Stari_Most_and_Neretva_River_in_Mostar,_Bosnia_and_Herzegovina.jpg'),
      detail: 'The 1566 Ottoman bridge over the Neretva, a single arch of 29 m. Croatian forces destroyed it in 1993; it was rebuilt with the original technique and reopened in 2004, a symbol of reconciliation. Divers still jump from it each summer.',
      wiki: 'https://en.wikipedia.org/wiki/Old_Bridge_Area_of_the_Old_City_of_Mostar',
    },
    {
      name: 'Mehmed Paša Sokolović Bridge',
      place: 'Višegrad',
      inscribed: '2007',
      image: visegrad,
      imageCredit: 'Pudelek (Marcin Szala), CC BY-SA 3.0',
      imagePage: commons('Mehmed_Paša_Sokolović_Bridge,_Višegrad.JPG'),
      detail: 'An 11-arched stone bridge of 1577 over the Drina, 179 m long, designed by the Ottoman architect Mimar Sinan for the Grand Vizier Mehmed Paša Sokolović. It is the setting of Ivo Andrić\'s Nobel-prize novel "The Bridge on the Drina".',
      wiki: 'https://en.wikipedia.org/wiki/Mehmed_Pa%C5%A1a_Sokolovi%C4%87_Bridge',
    },
    {
      name: 'Stećci Medieval Tombstone Graveyards',
      place: 'Across Bosnia and Herzegovina (shared with Croatia, Montenegro, Serbia)',
      inscribed: '2016',
      image: stecci,
      imageCredit: 'Boris Maric, CC0',
      imagePage: commons('Radimlja_necropolis_near_Stolac.JPG'),
      detail: 'Carved limestone tombstones of the 12th to 16th centuries, here at Radimlja near Stolac. The inscription covers 28 graveyards, 20 of them in Bosnia and Herzegovina, with relief carvings of hunters, dancers (the kolo) and crosses.',
      wiki: 'https://en.wikipedia.org/wiki/Ste%C4%87ak',
    },
    {
      name: 'Ancient and Primeval Beech Forests of the Carpathians and Other Regions of Europe',
      place: 'Janj, Šipovo (Republika Srpska)',
      inscribed: '2021',
      image: janj,
      imageCredit: 'Dusan2015, CC BY-SA 4.0',
      imagePage: commons('Prašuma_Janj_I.jpg'),
      detail: 'The Janj forest, a strict nature reserve of old beech and fir, was added in 2021 to a series of beech forests that now spans 18 countries.',
      wiki: 'https://en.wikipedia.org/wiki/Primeval_Beech_Forests_of_the_Carpathians_and_Other_Regions_of_Europe',
    },
    {
      name: 'Vjetrenica Cave',
      place: 'Ravno (Popovo Polje, Herzegovina)',
      inscribed: '2024',
      image: vjetrenica,
      imageCredit: 'InDoRoN, CC BY-SA 3.0',
      imagePage: commons('Vjetrenica_Cave.JPG'),
      detail: 'The largest cave in the country, some 7 km long, with a rich underground fauna including the olm (proteus) and dozens of species found nowhere else. It is the newest site on the list.',
      wiki: 'https://en.wikipedia.org/wiki/Vjetrenica',
    },
    {
      name: 'Sarajevo (Baščaršija and the old city)',
      place: 'Sarajevo',
      inscribed: 'Tentative list',
      image: sarajevo,
      imageCredit: 'Choinowski, CC BY-SA 4.0',
      imagePage: commons('Baščaršija_2014.jpg'),
      detail: 'The Ottoman market quarter of the capital, with the Sebilj fountain, mosques, coppersmiths\' lanes and, within a short walk, a Catholic cathedral, an Orthodox church and a synagogue. Sarajevo has been on the tentative list since 1997.',
      wiki: 'https://en.wikipedia.org/wiki/Ba%C5%A1%C4%8Dar%C5%A1ija',
      visitors: { count: 135248, year: '2025', confidence: 'official', covers: 'overnight guests, Stari Grad', source: { name: 'Sarajevo Canton Planning Institute', url: 'https://zpr.ks.gov.ba/sites/zpr.ks.gov.ba/files/2026-06/turizam-ks-2020-2025.pdf' } },
    },
    {
      name: 'Počitelj',
      place: 'Čapljina (Herzegovina)',
      inscribed: 'Tentative list',
      image: pocitelj,
      imageCredit: 'Вики корисник (Serbian Wikipedia), CC BY 3.0 rs',
      imagePage: commons('Pocitelj,_Capljina.JPG'),
      detail: 'A fortified Ottoman town stepped up a rocky hillside above the Neretva, with a citadel, the Hajji Alija mosque and a clock tower. It is on the tentative list since 2007.',
      wiki: 'https://en.wikipedia.org/wiki/Po%C4%8Ditelj',
    },
  ],
};
