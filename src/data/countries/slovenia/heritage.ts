import type { Culture } from '../../types';
import skocjan from './heritage/skocjan.jpg';
import plecnik from './heritage/plecnik.jpg';
import idrija from './heritage/idrija.jpg';
import ig from './heritage/ig.jpg';
import beech from './heritage/beech.jpg';
import bled from './heritage/bled.jpg';

const commons = (file: string) => `https://commons.wikimedia.org/wiki/File:${file}`;

export const heritage: NonNullable<Culture['heritage']> = {
  total: 5,
  note: 'Only five sites are inscribed, so the sixth card shows Lake Bled, the country’s best-known sight, which is not on the UNESCO list.',
  source: { name: 'UNESCO World Heritage Centre', url: 'https://whc.unesco.org/en/statesparties/si' },
  sites: [
    { name: 'Škocjan Caves', place: 'Divača, Karst', inscribed: '1986', image: skocjan, imageCredit: 'Jakub Hałun, CC BY 4.0', imagePage: commons('Škocjan_Caves,_Slovenia,_20240502_1201_7522.jpg'), detail: 'A system of limestone caves where the Reka river sinks underground, with canyons up to 146 m deep and the largest known underground canyon in Europe. It was one of the first natural sites in the world to be listed.', wiki: 'https://en.wikipedia.org/wiki/%C5%A0kocjan_Caves', visitors: { count: 201875, year: '2025', confidence: 'official', source: { name: 'Škocjan Caves Park, annual report 2025', url: 'https://www.park-skocjanske-jame.si/si/file/download/480_fdf34d2c53da/Poro%C4%8Dilo%20o%20delu%20Parka%20%C5%A0kocjanske%20jame,%20Slovenija,%20za%20leto%202025.pdf' } } },
    { name: 'Heritage of Mercury, Almadén and Idrija', place: 'Idrija', inscribed: '2012', image: idrija, imageCredit: 'Luka Peternel, CC BY-SA 4.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Idrija-view-2025-Luka-Peternel.jpg', detail: 'The second-largest mercury mine in history, worked from 1490 to 1995, with miners’ houses, a theatre and the Anthony’s Shaft. Shared with Almadén in Spain.', wiki: 'https://en.wikipedia.org/wiki/Idrija', visitors: { count: 20786, year: '2023', confidence: 'official', covers: 'the mine', source: { name: 'Idrija Tourist Board, annual report 2023', url: 'https://www.visit-idrija.si/mma/6_Poslovno_porocilo_ZTI_za_leto_2023.pdf/2024072915471247/?m=1722260832' } } },
    { name: 'Prehistoric Pile Dwellings around the Alps', place: 'Ljubljana Marshes, Ig', inscribed: '2011', image: ig, imageCredit: 'Greg-si, CC BY-SA 3.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Ig_Pile-Dwellings.jpg', detail: 'Two Slovene sites among 111 in six countries: Neolithic and Bronze Age villages built on stilts in the marshes south of Ljubljana. The Ljubljana Marshes hold the oldest wooden wheel found, about 5,200 years old.', wiki: 'https://en.wikipedia.org/wiki/Prehistoric_Pile_dwellings_around_the_Alps' },
    { name: 'Primeval Beech Forests of the Carpathians and Other Regions of Europe', place: 'Krokar and Snežnik-Ž. Gozd', inscribed: '2021', image: beech, imageCredit: 'Ljuba brank, CC BY-SA 3.0', imagePage: commons('02_Krokar_(34).JPG'), detail: 'Two Slovene forests, Krokar and Snežnik-Kočevje, joined the transnational listing of old beech forests in 2021; the Kočevje region also keeps lynx, wolves and brown bears.', wiki: 'https://en.wikipedia.org/wiki/Primeval_Beech_Forests_of_the_Carpathians_and_Other_Regions_of_Europe' },
    { name: 'The works of Jože Plečnik in Ljubljana', place: 'Ljubljana', inscribed: '2021', image: plecnik, imageCredit: 'Mihael Grmek, CC BY-SA 3.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Ljubljanica_01.jpg', detail: 'The architect Jože Plečnik reshaped the capital between the wars: the Triple Bridge, the market colonnade, the National and University Library and the Žale cemetery. The listing covers 17 of his works.', wiki: 'https://en.wikipedia.org/wiki/Jo%C5%BEe_Ple%C4%8Dnik' },
    { name: 'Lake Bled', place: 'Bled, Upper Carniola', inscribed: 'Not inscribed', image: bled, imageCredit: 'Krzysztof Golik, CC BY-SA 4.0', imagePage: commons('Bled_Island_&_Bled_Castle_(1).jpg'), detail: 'A glacial lake with a small island holding a pilgrimage church and a medieval castle on a cliff above it. It is Slovenia’s postcard view and not on the UNESCO list.', wiki: 'https://en.wikipedia.org/wiki/Lake_Bled', visitors: { count: 438795, year: '2025', confidence: 'official', covers: 'Bled Castle', source: { name: 'Bled Culture Institute, annual report 2025', url: 'https://www.e-bled.si/wp-content/uploads/2026/04/tocka5_Letno_porocilo2025-17022026.pdf' } } },
  ],
};
