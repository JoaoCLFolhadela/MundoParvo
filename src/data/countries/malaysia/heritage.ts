import type { Culture } from '../../types';
// Photos: Wikimedia Commons, credited on each card
import kinabalu from './heritage/kinabalu.jpg';
import mulu from './heritage/mulu.jpg';
import melakageorgetown from './heritage/melakageorgetown.jpg';
import lenggong from './heritage/lenggong.jpg';
import niah from './heritage/niah.jpg';
import frim from './heritage/frim.jpg';

export const heritage: NonNullable<Culture['heritage']> = { total: 6, source: { name: 'Wikipedia: List of World Heritage Sites in Malaysia', url: 'https://en.wikipedia.org/wiki/List_of_World_Heritage_Sites_in_Malaysia' }, sites: [
{ name: 'Kinabalu Park', place: 'Sabah', inscribed: '2000', image: kinabalu, imageCredit: 'kallerna, CC BY-SA 4.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Kinabalu_Sabah_Borneo_Kampong_Kundasang_2.jpg', detail: 'A great mountain with an extraordinary range of plants, from lowland forest to bare granite.', wiki: 'https://en.wikipedia.org/wiki/Kinabalu_Park' },
{ name: 'Gunung Mulu National Park', place: 'Sarawak', inscribed: '2000', image: mulu, imageCredit: 'Calistemon, CC BY-SA 4.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Deer_Cave_entry,_Sarawak,_April_2025_02.jpg', detail: 'Giant caves, limestone pinnacles and millions of bats.', wiki: 'https://en.wikipedia.org/wiki/Gunung_Mulu_National_Park' },
{ name: 'Melaka and George Town', place: 'Melaka and Penang', inscribed: '2008', image: melakageorgetown, imageCredit: 'Atlasmotor, CC BY-SA 4.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Melaka_View.jpg', detail: 'Two old port cities on the Strait of Malacca, with shophouses, temples, mosques and churches.', wiki: 'https://en.wikipedia.org/wiki/George_Town,_Penang' },
{ name: 'Lenggong Valley', place: 'Perak', inscribed: '2012', image: lenggong, imageCredit: 'L joo at English Wikipedia, Public domain', imagePage: 'https://commons.wikimedia.org/wiki/File:Lenggong.JPG', detail: 'Caves and open sites with a very long record of early people.', wiki: 'https://en.wikipedia.org/wiki/Lenggong_Valley' },
{ name: 'Niah Caves', place: 'Sarawak', inscribed: '2024', image: niah, imageCredit: 'Starlightchild, CC BY-SA 3.0', imagePage: 'https://commons.wikimedia.org/wiki/File:The_main_entrance_to_the_Niah_Caves_at_sunset..jpg', detail: 'Vast caves where people lived and buried their dead for tens of thousands of years.', wiki: 'https://en.wikipedia.org/wiki/Niah_National_Park' },
{ name: 'FRIM Selangor Forest Park', place: 'Selangor', inscribed: '2025', image: frim, imageCredit: 'Melancholia i, Public domain', imagePage: 'https://commons.wikimedia.org/wiki/File:FRIM_Canopy_Walk.JPG', detail: 'A rainforest replanted on worn-out mining and farm land, near Kuala Lumpur.', wiki: 'https://en.wikipedia.org/wiki/Forest_Research_Institute_Malaysia' },
] };
