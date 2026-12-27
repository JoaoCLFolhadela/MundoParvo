import type { Culture } from '../../types';
// Photos: Wikimedia Commons, credited on each card
import halong from './heritage/halong.jpg';
import hoian from './heritage/hoian.jpg';
import hue from './heritage/hue.jpg';
import myson from './heritage/myson.jpg';
import phongnha from './heritage/phongnha.jpg';
import trangan from './heritage/trangan.jpg';

export const heritage: NonNullable<Culture['heritage']> = { total: 9, source: { name: 'Wikipedia: List of World Heritage Sites in Vietnam', url: 'https://en.wikipedia.org/wiki/List_of_World_Heritage_Sites_in_Vietnam' }, sites: [
{ name: 'Hạ Long Bay and Cát Bà Archipelago', place: 'Quảng Ninh and Haiphong', inscribed: '1994', image: halong, imageCredit: 'Taewangkorea, CC BY-SA 4.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Ha_Long_Bay_in_2019.jpg', detail: 'Thousands of forested limestone islands in an emerald bay.', wiki: 'https://en.wikipedia.org/wiki/H%E1%BA%A1_Long_Bay' },
{ name: 'Hội An Ancient Town', place: 'Da Nang', inscribed: '1999', image: hoian, imageCredit: 'Steffen Schmitz ( more photos ), CC BY-SA 4.0', imagePage: 'https://commons.wikimedia.org/wiki/File:H%E1%BB%99i_An,_Ch%C3%B9a_C%E1%BA%A7u,_2020-01_CN-02.jpg', detail: 'An old trading port of yellow houses, lanterns and a Japanese covered bridge.', wiki: 'https://en.wikipedia.org/wiki/H%E1%BB%99i_An' },
{ name: 'Complex of Huế Monuments', place: 'Huế', inscribed: '1993', image: hue, imageCredit: 'Chainwit., CC BY 4.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Hu%E1%BA%BF_(2024)_-_Meridian_Gate_-_Ng%E1%BB%8D_M%C3%B4n_(Ho%C3%A0ng_th%C3%A0nh_Hu%E1%BA%BF)_-_img_02.jpg', detail: 'The walled capital of the Nguyễn emperors, with palaces and royal tombs.', wiki: 'https://en.wikipedia.org/wiki/Imperial_City_of_Hu%E1%BA%BF' },
{ name: 'Mỹ Sơn Sanctuary', place: 'Da Nang', inscribed: '1999', image: myson, imageCredit: 'Chainwit., CC BY 4.0', imagePage: 'https://commons.wikimedia.org/wiki/File:2024_-_M%E1%BB%B9_S%C6%A1n_Sanctuary_Temple_E7_-_img_01.jpg', detail: 'Brick temple towers of the Champa kingdom in a jungle valley.', wiki: 'https://en.wikipedia.org/wiki/M%E1%BB%B9_S%C6%A1n' },
{ name: 'Phong Nha–Kẻ Bàng National Park', place: 'Quảng Trị, shared with Laos', inscribed: '2003', image: phongnha, imageCredit: 'SerraKnightz, CC BY 4.0ngnha', imagePage: 'https://commons.wikimedia.org/wiki/File:Phongnhakebang6.jpg', detail: 'Old limestone country riddled with giant caves and underground rivers.', wiki: 'https://en.wikipedia.org/wiki/Phong_Nha-K%E1%BA%BB_B%C3%A0ng_National_Park' },
{ name: 'Tràng An Landscape Complex', place: 'Ninh Bình', inscribed: '2014', image: trangan, imageCredit: 'Kien1980v ( thảo luận ), Public domain', imagePage: 'https://commons.wikimedia.org/wiki/File:Muaxuantamcoc.jpg', detail: 'Karst peaks, flooded valleys and caves where people lived in prehistory.', wiki: 'https://en.wikipedia.org/wiki/Tr%C3%A0ng_An' },
] };
