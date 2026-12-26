import type { Culture } from '../../types';
// Photos: Wikimedia Commons, credited on each card
import decani from './heritage/decani.jpg';
import gracanica from './heritage/gracanica.jpg';
import pec from './heritage/pec.jpg';
import sinanPasha from './heritage/sinan-pasha.jpg';
import fortress from './heritage/prizren-fortress.jpg';
import league from './heritage/league.jpg';
import ulpiana from './heritage/ulpiana.jpg';

const commons = (file: string) => `https://commons.wikimedia.org/wiki/File:${encodeURIComponent(file)}`;

export const heritage: NonNullable<Culture['heritage']> = {
  total: 0,
  note: 'Kosovo is not a UNESCO member and has no World Heritage site in its own name. The Medieval Monuments in Kosovo (Dečani, then Peć, Gračanica and Ljeviš) are inscribed under Serbia and listed as in danger. The other cards are well-known sites that are not inscribed.',
  source: { name: 'UNESCO World Heritage Centre: Medieval Monuments in Kosovo (Serbia)', url: 'https://whc.unesco.org/en/list/724' },
  sites: [
    { name: 'Visoki Dečani Monastery', place: 'Deçan / Dečani', inscribed: 'Listed under Serbia, 2004', image: decani, imageCredit: 'Pudelek (Marcin Szala), CC BY-SA 3.0', imagePage: commons('Manastir_Visoki_Dečani_(Манастир_Високи_Дечани)_-_by_Pudelek..jpg'), detail: 'A 14th-century Serbian Orthodox monastery, its church banded in pale and pink marble and covered inside with frescoes.', wiki: 'https://en.wikipedia.org/wiki/Visoki_De%C4%8Dani' },
    { name: 'Gračanica Monastery', place: 'Gračanica', inscribed: 'Listed under Serbia, 2006', image: gracanica, imageCredit: 'Sasa Micic, CC BY-SA 3.0', imagePage: commons('Gračanica_Monastery,_2013-1.jpg'), detail: 'King Milutin’s five-domed church of the early 14th century, a high point of Serbo-Byzantine building, just outside Pristina.', wiki: 'https://en.wikipedia.org/wiki/Gra%C4%8Danica_Monastery' },
    { name: 'Patriarchate of Peć', place: 'Peja / Peć', inscribed: 'Listed under Serbia, 2006', image: pec, imageCredit: 'Seferaliqkaj, CC BY-SA 4.0', imagePage: commons('Patrikana_e_Pejës.jpg'), detail: 'A cluster of red churches at the mouth of the Rugova Gorge, for centuries the seat of the Serbian Orthodox Church.', wiki: 'https://en.wikipedia.org/wiki/Patriarchate_of_Pe%C4%87_(monastery)' },
    { name: 'Sinan Pasha Mosque', place: 'Prizren', inscribed: 'Not inscribed', image: sinanPasha, imageCredit: 'Drilon5, CC BY-SA 3.0', imagePage: commons('SinanPasha.JPG'), detail: 'An Ottoman mosque of 1615 with a tall minaret, raised above the old town’s central square.', wiki: 'https://en.wikipedia.org/wiki/Sinan_Pasha_Mosque_(Prizren)' },
    { name: 'Prizren Fortress', place: 'Prizren', inscribed: 'Not inscribed', image: fortress, imageCredit: 'Fitim Shala, Erëmirë Krasniqi, Jeton Jagxhiu, CC BY 2.0', imagePage: commons('Prizren_Fortress_(2021).jpg'), detail: 'A hilltop citadel used by Byzantines, Serbs and Ottomans, with a wide view over the town.', wiki: 'https://en.wikipedia.org/wiki/Prizren_Fortress' },
    { name: 'League of Prizren', place: 'Prizren', inscribed: 'Not inscribed', image: league, imageCredit: 'Marcin Konsek / Wikimedia Commons, CC BY-SA 4.0', imagePage: commons('2011_Prizren,_Budynek_Ligi_Prizreńskiej_02.jpg'), detail: 'The museum complex where Albanian leaders met in 1878, rebuilt after its destruction in 1999.', wiki: 'https://en.wikipedia.org/wiki/League_of_Prizren' },
    { name: 'Ulpiana', place: 'Near Gračanica', inscribed: 'Not inscribed', image: ulpiana, imageCredit: 'Gashi Bujar, CC BY-SA 4.0', imagePage: commons('ULPIANA-lokaliteti_arkeologjik.jpg'), detail: 'A Roman town, later rebuilt by the emperor Justinian, with walls, churches and tombs.', wiki: 'https://en.wikipedia.org/wiki/Ulpiana' },
  ],
};
