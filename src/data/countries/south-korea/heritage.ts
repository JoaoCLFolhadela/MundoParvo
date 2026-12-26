import type { Culture } from '../../types';
// Photos: Wikimedia Commons, credited on each card
import bulguksa from './heritage/bulguksa.jpg';
import haeinsa from './heritage/haeinsa.jpg';
import jongmyo from './heritage/jongmyo.jpg';
import changdeokgung from './heritage/changdeokgung.jpg';
import hwaseong from './heritage/hwaseong.jpg';
import jeju from './heritage/jeju.jpg';
import hahoe from './heritage/hahoe.jpg';
import namhansanseong from './heritage/namhansanseong.jpg';

export const heritage: NonNullable<Culture['heritage']> = { total: 17, source: { name: 'Wikipedia: List of World Heritage Sites in South Korea', url: 'https://en.wikipedia.org/wiki/List_of_World_Heritage_Sites_in_South_Korea' }, sites: [
{ name: 'Seokguram Grotto and Bulguksa Temple', place: 'Gyeongju', inscribed: '1995', image: bulguksa, imageCredit: 'Unknown authorUnknown author, Public domain', imagePage: 'https://commons.wikimedia.org/wiki/File:Lotus_Flower_Bridge_and_Seven_Treasure_Bridge_at_Bulguksa_in_Gyeongju,_Korea.jpg', detail: 'A stone-terraced temple and a domed grotto with a serene Buddha, from the 700s.', wiki: 'https://en.wikipedia.org/wiki/Bulguksa' },
{ name: 'Haeinsa Temple Janggyeong Panjeon', place: 'South Gyeongsang', inscribed: '1995', image: haeinsa, imageCredit: '한국교육방송공사, CC BY 4.0', imagePage: 'https://commons.wikimedia.org/wiki/File:%ED%95%9C%EA%B5%AD_%EB%AC%B8%ED%99%94_%EC%97%AC%ED%96%89_%EC%9D%8C%EC%8B%9D_%ED%95%B4%EC%9D%B8%EC%82%AC003.jpg', detail: 'Old wooden halls that keep more than 80,000 carved printing blocks of the Buddhist canon.', wiki: 'https://en.wikipedia.org/wiki/Haeinsa' },
{ name: 'Jongmyo Shrine', place: 'Seoul', inscribed: '1995', image: jongmyo, imageCredit: '문화재청, KOGL Type 1', imagePage: 'https://commons.wikimedia.org/wiki/File:Jeongjeon,_Jongmyo_(Autumn,_2012).jpg', detail: 'The long royal ancestral shrine of the Joseon dynasty, where rites are still held.', wiki: 'https://en.wikipedia.org/wiki/Jongmyo' },
{ name: 'Changdeokgung Palace Complex', place: 'Seoul', inscribed: '1997', image: changdeokgung, imageCredit: '문화재청, KOGL Type 1', imagePage: 'https://commons.wikimedia.org/wiki/File:%EC%B0%BD%EB%8D%95%EA%B6%81_%EC%A0%84%EA%B2%BD_(2012).jpg', detail: 'A royal palace laid out to fit its hills, with a secluded rear garden.', wiki: 'https://en.wikipedia.org/wiki/Changdeokgung' },
{ name: 'Hwaseong Fortress', place: 'Suwon', inscribed: '1997', image: hwaseong, imageCredit: 'Lance Vanlewen, CC BY-SA 4.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Hwaseong_Fortress,_Suwon,_Gyeonggi-do,_Republic_of_Korea_(2).jpg', detail: 'Walls and gates built in the 1790s by King Jeongjo.', wiki: 'https://en.wikipedia.org/wiki/Hwaseong_Fortress' },
{ name: 'Jeju Volcanic Island and Lava Tubes', place: 'Jeju', inscribed: '2007', image: jeju, imageCredit: 'Korea.net / Korean Culture and Information Service, CC BY-SA 2.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Seongsan_Ilchulbong_from_the_air.jpg', detail: 'A volcanic cone, long lava caves and the peak of Hallasan.', wiki: 'https://en.wikipedia.org/wiki/Seongsan_Ilchulbong' },
{ name: 'Historic Villages: Hahoe and Yangdong', place: 'North Gyeongsang', inscribed: '2010', image: hahoe, imageCredit: 'Bernard Gagnon, CC0', imagePage: 'https://commons.wikimedia.org/wiki/File:Hahoe_Folk_Village_02.jpg', detail: 'Clan villages with tiled and thatched houses, still lived in.', wiki: 'https://en.wikipedia.org/wiki/Hahoe_Folk_Village', visitors: { count: 364960, qualifier: 'about', year: '2023', confidence: 'official', covers: 'Hahoe village', source: { name: 'Korean Statistical Information Service, via Statista', url: 'https://statista.com/statistics/1351548/south-korea-andong-hahoe-folk-village-paid-visitors-number' } } },
{ name: 'Namhansanseong', place: 'Gyeonggi', inscribed: '2014', image: namhansanseong, imageCredit: 'Khitai (a flickr user), CC BY-SA 2.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Khitai5.jpg', detail: 'A mountain fortress that served as an emergency capital.', wiki: 'https://en.wikipedia.org/wiki/Namhansanseong' },
] };
