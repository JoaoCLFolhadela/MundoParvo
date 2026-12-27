import type { Dress } from '../../types';
// Photos: Wikimedia Commons, credited on each card
import aodai from './dress/aodai.jpg';
import tuthan from './dress/tuthan.jpg';
import baba from './dress/baba.jpg';

export const dress: Dress[] = [
{ name: 'Áo dài', region: 'All over Vietnam', image: aodai, imageCredit: 'Phát Trương, CC BY-SA 2.0', imagePage: 'https://commons.wikimedia.org/wiki/File:%C3%81o_d%C3%A0i_hoa_ph%C6%B0%E1%BB%A3ng_-_Ph%C3%A1t_Tr%C6%B0%C6%A1ng_-_51231007393_(cropped).jpg', detail: 'A long fitted tunic split at the sides, worn over loose trousers for weddings, Tết and school.' },
{ name: 'Áo tứ thân', region: 'Northern Vietnam', image: tuthan, imageCredit: 'Daderot, CC0', imagePage: 'https://commons.wikimedia.org/wiki/File:Woman%27s_garment,_traditional_Viet_-_Vietnam_Museum_of_Ethnology_-_Hanoi,_Vietnam_-_DSC02552.JPG', detail: 'A four-panel gown over a bodice, often with a flat palm hat; seen at folk festivals.' },
{ name: 'Áo bà ba', region: 'Mekong Delta', image: baba, imageCredit: '4bangoai, CC BY-SA 4.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Vietnam_2011.jpg', detail: 'A simple buttoned blouse and trousers, made for work on the water and in the fields.' },
];
