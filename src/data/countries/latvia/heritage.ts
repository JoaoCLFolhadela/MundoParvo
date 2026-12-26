import type { Culture } from '../../types';
import riga from './heritage/riga.jpg';
import artNouveau from './heritage/art-nouveau.jpg';
import kuldiga from './heritage/kuldiga.jpg';
import rundale from './heritage/rundale.jpg';
import songFestival from './heritage/song-festival.jpg';
import turaida from './heritage/turaida.jpg';
import cesis from './heritage/cesis.jpg';

const commons = (file: string) => `https://commons.wikimedia.org/wiki/File:${file}`;

export const heritage: NonNullable<Culture['heritage']> = {
  total: 3,
  note: 'Latvia has three World Heritage sites: the Historic Centre of Riga (1997), the Struve Geodetic Arc (2005, shared with nine countries, with several survey points in Latvia) and the Old Town of Kuldīga (2023). The other cards are the next best-known landmarks, among them the intangible Song and Dance Celebration (2008). No yearly visitor counts were checked.',
  source: { name: 'UNESCO World Heritage Centre', url: 'https://whc.unesco.org/en/statesparties/lv' },
  sites: [
    { name: 'Historic Centre of Riga', place: 'Riga', inscribed: '1997', image: riga, imageCredit: 'Pierre André Leclercq, CC BY-SA 4.0', imagePage: commons('Old_Riga_Vecrīga_Town_Hall.jpg'), detail: 'The old Hanseatic port founded in 1201 by Bishop Albert, with its medieval lanes, the House of the Blackheads and the Town Hall Square (pictured). It is also known for Europe’s densest collection of Art Nouveau (Jugendstil) buildings and 19th-century wooden architecture.', wiki: 'https://en.wikipedia.org/wiki/Historic_Centre_of_Riga' },
    { name: 'Riga Art Nouveau district', place: 'Riga, Alberta iela', inscribed: 'Inside the 1997 zone', image: artNouveau, imageCredit: 'Voll, CC BY-SA 4.0', imagePage: commons('Riga,_Vilandes_10_(3)_2014-03-13.jpg'), detail: 'About a third of the central buildings are Art Nouveau, many by Mikhail Eisenstein, built between 1899 and 1913. The streets around Alberta iela form one of the largest ensembles of the style in Europe; the photo shows a round-windowed doorway. The district lies in the inscribed zone and its edge.', wiki: 'https://en.wikipedia.org/wiki/Art_Nouveau_architecture_in_Riga' },
    { name: 'Old Town of Kuldīga', place: 'Kuldīga, Kurzeme', inscribed: '2023', image: kuldiga, imageCredit: 'Inārs Švarcs, CC BY-SA 4.0', imagePage: commons('Kuldīga,_Kurzeme,_Latvija,_Vecpilsēta.jpg'), detail: 'A small town of red-tiled roofs and half-timbered houses beside the Venta river and its wide, low waterfall. It was the capital of the Duchy of Courland in the 17th century and kept its street plan from that era.', wiki: 'https://en.wikipedia.org/wiki/Kuld%C4%ABga' },
    { name: 'Rundāle Palace', place: 'Pilsrundāle, Zemgale', inscribed: 'Not inscribed', image: rundale, imageCredit: 'Arian Zwegers, CC BY 2.0', imagePage: commons('Rundale_Palace_(6483271573).jpg'), detail: 'A baroque and rococo palace built from 1736 for Duke Ernst Johann von Biron, designed by Bartolomeo Rastrelli of St Petersburg Winter Palace fame. Its gilded rooms and formal garden are Latvia’s finest country residence and a museum.', wiki: 'https://en.wikipedia.org/wiki/Rund%C4%81le_Palace', visitors: { count: 181275, year: '2024', confidence: 'official', source: { name: 'Rundāle Palace, annual report 2024', url: 'https://rundale.net/wp-content/uploads/2025/07/Publiskais-p%C4%81rskats-par-2024-WEB_compressed.pdf' } } },
    { name: 'Latvian Song and Dance Celebration', place: 'Riga and every community', inscribed: '2008 (intangible)', image: songFestival, imageCredit: 'Saeima, CC BY-SA 2.0', imagePage: commons('Dziesmu_un_deju_svētku_pasākumi_2018_(28396390437).jpg'), detail: 'Since 1873 Latvians have gathered every five years in huge choirs and dance groups of tens of thousands of singers and dancers, many in national costume. It was a pillar of the nation’s identity under Soviet rule and, with the Estonian and Lithuanian festivals, is on UNESCO’s intangible heritage list.', wiki: 'https://en.wikipedia.org/wiki/Latvian_Song_and_Dance_Festival' },
    { name: 'Turaida Castle', place: 'Sigulda, Gauja valley', inscribed: 'Not inscribed', image: turaida, imageCredit: 'Pudelek (Marcin Szala), CC BY-SA 3.0', imagePage: commons('Turaida_Castle.JPG'), detail: 'A red-brick fortress of the Archbishop of Riga, begun in 1214 above the Gauja, with a 38 m round tower. The surrounding museum reserve has a sculpture garden and the grave of the legend of the "Rose of Turaida".', wiki: 'https://en.wikipedia.org/wiki/Turaida_Castle' },
    { name: 'Cēsis Medieval Castle', place: 'Cēsis, Vidzeme', inscribed: 'Not inscribed', image: cesis, imageCredit: 'CesisCastle, CC BY-SA 4.0', imagePage: commons('CesuPils_2016-09-29.jpg'), detail: 'The stronghold of the Livonian Order from the 13th century, with a ruined castle and a manor next to it. Visitors tour it by oil lamp. It guarded the way to Riga and later became the seat of the Order’s master.', wiki: 'https://en.wikipedia.org/wiki/C%C4%93sis_Castle' },
  ],
};
