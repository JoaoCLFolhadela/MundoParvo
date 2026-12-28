import type { Culture } from '../../types';
// Photos: Wikimedia Commons, credited on each card
import serengeti from './heritage/serengeti.jpg';
import ngorongoro from './heritage/ngorongoro.jpg';
import kilimanjaro from './heritage/kilimanjaro.jpg';
import stonetown from './heritage/stonetown.jpg';
import kilwa from './heritage/kilwa.jpg';
import selous from './heritage/selous.jpg';
import kondoa from './heritage/kondoa.jpg';

export const heritage: NonNullable<Culture['heritage']> = { total: 7, source: { name: 'Wikipedia: List of World Heritage Sites in Tanzania', url: 'https://en.wikipedia.org/wiki/List_of_World_Heritage_Sites_in_Tanzania' }, sites: [
{ name: 'Ngorongoro Conservation Area', place: 'Arusha Region', inscribed: '1979', image: ngorongoro, imageCredit: 'Grahampurse, CC BY-SA 4.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Ngorongoro-1001-2.jpg', detail: 'A huge volcanic crater with rich wildlife, and Olduvai Gorge nearby.', wiki: 'https://en.wikipedia.org/wiki/Ngorongoro_Conservation_Area' },
{ name: 'Ruins of Kilwa Kisiwani and Songo Mnara', place: 'Lindi Region', inscribed: '1981', image: kilwa, imageCredit: 'Khalidsalewa, CC BY-SA 4.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Great_Mosque_Kilwa_Interior.jpg', detail: 'Coral-stone mosques and palaces of medieval Swahili trading towns.', wiki: 'https://en.wikipedia.org/wiki/Kilwa_Kisiwani' },
{ name: 'Serengeti National Park', place: 'Mara and Simiyu', inscribed: '1981', image: serengeti, imageCredit: 'Bjørn Christian Tørrissen, CC BY-SA 3.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Serengeti-Landscape-2012.JPG', detail: 'Great plains crossed each year by herds of wildebeest and zebra.', wiki: 'https://en.wikipedia.org/wiki/Serengeti_National_Park' },
{ name: 'Selous Game Reserve', place: 'Southern Tanzania', inscribed: '1982', image: selous, imageCredit: 'Panii, CC BY-SA 3.0', imagePage: 'https://commons.wikimedia.org/wiki/File:ElefantenAmRufiji.jpg', detail: 'A vast wilderness of rivers and woodland, listed as in danger since 2014.', wiki: 'https://en.wikipedia.org/wiki/Selous_Game_Reserve' },
{ name: 'Kilimanjaro National Park', place: 'Kilimanjaro Region', inscribed: '1987', image: kilimanjaro, imageCredit: 'Unknown author, CC BY-SA 3.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Kibo_Mt._Kilimanjaro_6.JPG', detail: 'The great free-standing volcano, from forest to ice.', wiki: 'https://en.wikipedia.org/wiki/Kilimanjaro_National_Park' },
{ name: 'Stone Town of Zanzibar', place: 'Zanzibar', inscribed: '2000', image: stonetown, imageCredit: 'No machine-readable author provided. Mbz1 assumed (based on , CC BY-SA 3.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Zanzibar_sultan_palace.jpg', detail: 'A Swahili port of narrow lanes and carved doors, with Arab, Indian and European touches.', wiki: 'https://en.wikipedia.org/wiki/Stone_Town' },
{ name: 'Kondoa Rock-Art Sites', place: 'Dodoma Region', inscribed: '2006', image: kondoa, imageCredit: 'D. Tamino Boehm, assent by email 9+10 June 2014, for license, CC BY-SA 4.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Kondoa_mchoro_mwambani_2012_Tamino.jpg', detail: 'Rock shelters painted over many centuries by hunters and herders.', wiki: 'https://en.wikipedia.org/wiki/Kondoa_Rock-Art_Sites' },
] };
