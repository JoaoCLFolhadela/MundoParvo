import type { Culture } from '../../types';
// Photos: Wikimedia Commons, credited on each card
import kinabalu from './heritage/kinabalu.jpg';
import mulu from './heritage/mulu.jpg';
import melakageorgetown from './heritage/melakageorgetown.jpg';
import lenggong from './heritage/lenggong.jpg';
import niah from './heritage/niah.jpg';
import frim from './heritage/frim.jpg';

export const heritage: NonNullable<Culture['heritage']> = { total: 6, source: { name: 'Wikipedia: List of World Heritage Sites in Malaysia', url: 'https://en.wikipedia.org/wiki/List_of_World_Heritage_Sites_in_Malaysia' }, sites: [
{ name: 'Kinabalu Park', place: 'Sabah', inscribed: '2000', image: kinabalu, imageCredit: 'CREDIT_kinabalu', imagePage: 'PAGE_kinabalu', detail: 'A great mountain with an extraordinary range of plants, from lowland forest to bare granite.', wiki: 'https://en.wikipedia.org/wiki/Kinabalu_Park' },
{ name: 'Gunung Mulu National Park', place: 'Sarawak', inscribed: '2000', image: mulu, imageCredit: 'CREDIT_mulu', imagePage: 'PAGE_mulu', detail: 'Giant caves, limestone pinnacles and millions of bats.', wiki: 'https://en.wikipedia.org/wiki/Gunung_Mulu_National_Park' },
{ name: 'Melaka and George Town', place: 'Melaka and Penang', inscribed: '2008', image: melakageorgetown, imageCredit: 'CREDIT_melakageorgetown', imagePage: 'PAGE_melakageorgetown', detail: 'Two old port cities on the Strait of Malacca, with shophouses, temples, mosques and churches.', wiki: 'https://en.wikipedia.org/wiki/George_Town,_Penang' },
{ name: 'Lenggong Valley', place: 'Perak', inscribed: '2012', image: lenggong, imageCredit: 'CREDIT_lenggong', imagePage: 'PAGE_lenggong', detail: 'Caves and open sites with a very long record of early people.', wiki: 'https://en.wikipedia.org/wiki/Lenggong_Valley' },
{ name: 'Niah Caves', place: 'Sarawak', inscribed: '2024', image: niah, imageCredit: 'CREDIT_niah', imagePage: 'PAGE_niah', detail: 'Vast caves where people lived and buried their dead for tens of thousands of years.', wiki: 'https://en.wikipedia.org/wiki/Niah_National_Park' },
{ name: 'FRIM Selangor Forest Park', place: 'Selangor', inscribed: '2025', image: frim, imageCredit: 'CREDIT_frim', imagePage: 'PAGE_frim', detail: 'A rainforest replanted on worn-out mining and farm land, near Kuala Lumpur.', wiki: 'https://en.wikipedia.org/wiki/Forest_Research_Institute_Malaysia' },
] };
