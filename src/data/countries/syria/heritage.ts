import type { Culture } from '../../types';
import damascus from './heritage/damascus.jpg';
import palmyra from './heritage/palmyra.jpg';
import aleppo from './heritage/aleppo.jpg';
import crac from './heritage/crac.jpg';
import deadcities from './heritage/deadcities.jpg';
import ancientCityOfBosra from './heritage/ancient-city-of-bosra.jpg';

export const heritage: NonNullable<Culture['heritage']> = { total: 6, note: 'All six have been on the list of sites in danger since 2013.', source: { name: 'UNESCO: Syria', url: 'https://whc.unesco.org/en/statesparties/sy' }, sites: [
{ name: 'Ancient City of Damascus', place: 'Damascus', inscribed: '1979', image: damascus, imageCredit: 'Bernard Gagnon, CC BY-SA 3.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Umayyad_Mosque,_Damascus.jpg', detail: 'A walled old city of souks, courtyard houses and the Umayyad Mosque.', wiki: 'https://en.wikipedia.org/wiki/Ancient_City_of_Damascus' },
{ name: 'Ancient City of Bosra', place: 'Daraa', inscribed: '1980', image: ancientCityOfBosra, imageCredit: 'Dosseman, CC BY-SA 4.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Bosra_theatre_cavea_0675.jpg', detail: 'A Roman provincial capital with a great theatre of black stone.', wiki: 'https://en.wikipedia.org/wiki/Bosra' },
{ name: 'Site of Palmyra', place: 'Homs province', inscribed: '1980', image: palmyra, imageCredit: 'Bernard Gagnon, CC BY-SA 3.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Palmyra_03.jpg', detail: 'Colonnades and temples of a desert caravan city, badly damaged by ISIS in 2015.', wiki: 'https://en.wikipedia.org/wiki/Palmyra' },
{ name: 'Ancient City of Aleppo', place: 'Aleppo', inscribed: '1986', image: aleppo, imageCredit: 'Memorino, CC BY-SA 3.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Citadel_of_Aleppo.jpg', detail: 'A huge citadel over old markets, heavily damaged in the war and under repair.', wiki: 'https://en.wikipedia.org/wiki/Citadel_of_Aleppo' },
{ name: 'Crac des Chevaliers and Qal’at Salah El-Din', place: 'Homs and Latakia provinces', inscribed: '2006', image: crac, imageCredit: 'Gianfranco Gazzetti, CC BY-SA 4.0', imagePage: 'https://commons.wikimedia.org/wiki/File:KRAK_DES_CHEVALIERS_-_GAR_-_6-00.jpg', detail: 'Two great castles from the age of the Crusades.', wiki: 'https://en.wikipedia.org/wiki/Krak_des_Chevaliers' },
{ name: 'Ancient Villages of Northern Syria', place: 'Aleppo and Idlib provinces', inscribed: '2011', image: deadcities, imageCredit: 'Bernard Gagnon, CC BY-SA 3.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Serjilla_01.jpg', detail: 'Stone villages with churches and houses, left empty since late antiquity.', wiki: 'https://en.wikipedia.org/wiki/Dead_Cities' },
] };
