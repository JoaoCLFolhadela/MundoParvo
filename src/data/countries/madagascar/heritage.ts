import type { Culture } from '../../types';
// Photos: Wikimedia Commons, credited on each card
import andrefana from './heritage/andrefana.jpg';
import ambohimanga from './heritage/ambohimanga.jpg';
import atsinanana from './heritage/atsinanana.jpg';
import antananarivo from './heritage/antananarivo.jpg';
import mahafaly from './heritage/mahafaly.jpg';
import mantasoa from './heritage/mantasoa.jpg';

export const heritage: NonNullable<Culture['heritage']> = { total: 3, note: 'The country has three World Heritage sites. The other cards are on the tentative list, not inscribed.', source: { name: 'Wikipedia: List of World Heritage Sites in Madagascar', url: 'https://en.wikipedia.org/wiki/List_of_World_Heritage_Sites_in_Madagascar' }, sites: [
{ name: 'Andrefana Dry Forests', place: 'West and north', inscribed: '1990', image: andrefana, imageCredit: 'CREDIT_andrefana', imagePage: 'PAGE_andrefana', detail: 'Dry forests and the limestone needles of Bemaraha, widened in 2023 to take in other parks.', wiki: 'https://en.wikipedia.org/wiki/Tsingy_de_Bemaraha_Strict_Nature_Reserve' },
{ name: 'Royal Hill of Ambohimanga', place: 'Near Antananarivo', inscribed: '2001', image: ambohimanga, imageCredit: 'CREDIT_ambohimanga', imagePage: 'PAGE_ambohimanga', detail: 'A walled royal village with tombs, still a sacred place of pilgrimage.', wiki: 'https://en.wikipedia.org/wiki/Ambohimanga' },
{ name: 'Rainforests of the Atsinanana', place: 'Eastern Madagascar', inscribed: '2007', image: atsinanana, imageCredit: 'CREDIT_atsinanana', imagePage: 'PAGE_atsinanana', detail: 'Six national parks of rainforest full of species found nowhere else.', wiki: 'https://en.wikipedia.org/wiki/Rainforests_of_the_Atsinanana' },
{ name: 'Upper Town of Antananarivo', place: 'Antananarivo', inscribed: 'Not inscribed', image: antananarivo, imageCredit: 'CREDIT_antananarivo', imagePage: 'PAGE_antananarivo', detail: 'Hilltop streets of palaces, churches and tall brick houses.', wiki: 'https://en.wikipedia.org/wiki/Antananarivo' },
{ name: 'Mahafaly Country', place: 'Southwest', inscribed: 'Not inscribed', image: mahafaly, imageCredit: 'CREDIT_mahafaly', imagePage: 'PAGE_mahafaly', detail: 'Painted stone tombs crowned with carved wooden posts, among spiny forest.', wiki: 'https://en.wikipedia.org/wiki/Mahafaly' },
{ name: 'Industrial site of Mantasoa', place: 'Central Highlands', inscribed: 'Not inscribed', image: mantasoa, imageCredit: 'CREDIT_mantasoa', imagePage: 'PAGE_mantasoa', detail: 'Remains of the workshops the Frenchman Jean Laborde built for Queen Ranavalona I.', wiki: 'https://en.wikipedia.org/wiki/Jean_Laborde' },
] };
