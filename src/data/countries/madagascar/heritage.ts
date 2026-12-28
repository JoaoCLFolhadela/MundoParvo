import type { Culture } from '../../types';
// Photos: Wikimedia Commons, credited on each card
import andrefana from './heritage/andrefana.jpg';
import atsinanana from './heritage/atsinanana.jpg';
import antananarivo from './heritage/antananarivo.jpg';
import royalHillOfAmbohimanga from './heritage/royal-hill-of-ambohimanga.jpg';
import mahafalyCountry from './heritage/mahafaly-country.jpg';
import industrialSiteOfMantasoa from './heritage/industrial-site-of-mantasoa.jpg';

export const heritage: NonNullable<Culture['heritage']> = { total: 3, note: 'The country has three World Heritage sites. The other cards are on the tentative list, not inscribed.', source: { name: 'Wikipedia: List of World Heritage Sites in Madagascar', url: 'https://en.wikipedia.org/wiki/List_of_World_Heritage_Sites_in_Madagascar' }, sites: [
{ name: 'Andrefana Dry Forests', place: 'West and north', inscribed: '1990', image: andrefana, imageCredit: 'ASMaloney at English Wikipedia, Public domain', imagePage: 'https://commons.wikimedia.org/wiki/File:Tsingy_de_Bemaraha_Strict_Nature_Reserve.jpg', detail: 'Dry forests and the limestone needles of Bemaraha, widened in 2023 to take in other parks.', wiki: 'https://en.wikipedia.org/wiki/Tsingy_de_Bemaraha_Strict_Nature_Reserve' },
{ name: 'Royal Hill of Ambohimanga', place: 'Near Antananarivo', inscribed: '2001', image: royalHillOfAmbohimanga, imageCredit: 'Jose Antonio, Public domain', imagePage: 'https://commons.wikimedia.org/wiki/File:Ambohimanga.jpg', detail: 'A walled royal village with tombs, still a sacred place of pilgrimage.', wiki: 'https://en.wikipedia.org/wiki/Ambohimanga' },
{ name: 'Rainforests of the Atsinanana', place: 'Eastern Madagascar', inscribed: '2007', image: atsinanana, imageCredit: 'No machine-readable author provided. Masindrano~commonswiki , CC BY-SA 3.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Andohahela_NP.jpg', detail: 'Six national parks of rainforest full of species found nowhere else.', wiki: 'https://en.wikipedia.org/wiki/Rainforests_of_the_Atsinanana' },
{ name: 'Upper Town of Antananarivo', place: 'Antananarivo', inscribed: 'Not inscribed', image: antananarivo, imageCredit: 'Sascha Grabow www.saschagrabow.com, CC BY-SA 3.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Lake_Anosy,_Central_Antananarivo,_Capital_of_Madagascar,_Photo_by_Sascha_Grabow.jpg', detail: 'Hilltop streets of palaces, churches and tall brick houses.', wiki: 'https://en.wikipedia.org/wiki/Antananarivo' },
{ name: 'Mahafaly Country', place: 'Southwest', inscribed: 'Not inscribed', image: mahafalyCountry, imageCredit: 'salymfayad, CC BY-SA 2.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Mahafaly_tomb_with_aloalo_detail_south_Madagascar_2.jpg', detail: 'Painted stone tombs crowned with carved wooden posts, among spiny forest.', wiki: 'https://en.wikipedia.org/wiki/Mahafaly' },
{ name: 'Industrial site of Mantasoa', place: 'Central Highlands', inscribed: 'Not inscribed', image: industrialSiteOfMantasoa, imageCredit: 'Fitax212, CC BY-SA 4.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Four_%C3%A0_cementer_,_Mantasoa_Madagascar.jpg', detail: 'Remains of the workshops the Frenchman Jean Laborde built for Queen Ranavalona I.', wiki: 'https://en.wikipedia.org/wiki/Jean_Laborde' },
] };
