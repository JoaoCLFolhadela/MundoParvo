import type { Culture } from '../../types';
import damascus from './heritage/damascus.jpg';
import bosra from './heritage/bosra.jpg';
import palmyra from './heritage/palmyra.jpg';
import aleppo from './heritage/aleppo.jpg';
import crac from './heritage/crac.jpg';
import deadcities from './heritage/deadcities.jpg';

export const heritage: NonNullable<Culture['heritage']> = { total: 6, note: 'All six have been on the list of sites in danger since 2013.', source: { name: 'UNESCO: Syria', url: 'https://whc.unesco.org/en/statesparties/sy' }, sites: [
{ name: 'Ancient City of Damascus', place: 'Damascus', inscribed: '1979', image: damascus, imageCredit: 'CREDIT_damascus', imagePage: 'PAGE_damascus', detail: 'A walled old city of souks, courtyard houses and the Umayyad Mosque.', wiki: 'https://en.wikipedia.org/wiki/Ancient_City_of_Damascus' },
{ name: 'Ancient City of Bosra', place: 'Daraa', inscribed: '1980', image: bosra, imageCredit: 'CREDIT_bosra', imagePage: 'PAGE_bosra', detail: 'A Roman provincial capital with a great theatre of black stone.', wiki: 'https://en.wikipedia.org/wiki/Bosra' },
{ name: 'Site of Palmyra', place: 'Homs province', inscribed: '1980', image: palmyra, imageCredit: 'CREDIT_palmyra', imagePage: 'PAGE_palmyra', detail: 'Colonnades and temples of a desert caravan city, badly damaged by ISIS in 2015.', wiki: 'https://en.wikipedia.org/wiki/Palmyra' },
{ name: 'Ancient City of Aleppo', place: 'Aleppo', inscribed: '1986', image: aleppo, imageCredit: 'CREDIT_aleppo', imagePage: 'PAGE_aleppo', detail: 'A huge citadel over old markets, heavily damaged in the war and under repair.', wiki: 'https://en.wikipedia.org/wiki/Citadel_of_Aleppo' },
{ name: 'Crac des Chevaliers and Qal’at Salah El-Din', place: 'Homs and Latakia provinces', inscribed: '2006', image: crac, imageCredit: 'CREDIT_crac', imagePage: 'PAGE_crac', detail: 'Two great castles from the age of the Crusades.', wiki: 'https://en.wikipedia.org/wiki/Krak_des_Chevaliers' },
{ name: 'Ancient Villages of Northern Syria', place: 'Aleppo and Idlib provinces', inscribed: '2011', image: deadcities, imageCredit: 'CREDIT_deadcities', imagePage: 'PAGE_deadcities', detail: 'Stone villages with churches and houses, left empty since late antiquity.', wiki: 'https://en.wikipedia.org/wiki/Dead_Cities' },
] };
