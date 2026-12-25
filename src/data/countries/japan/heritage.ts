import type { Culture } from '../../types';
import himeji from './heritage/himeji.jpg';
import kiyomizu from './heritage/kiyomizu.jpg';
import itsukushima from './heritage/itsukushima.jpg';
import dome from './heritage/dome.jpg';
import shirakawa from './heritage/shirakawa.jpg';
import todaiji from './heritage/todaiji.jpg';
import fuji from './heritage/fuji.jpg';

export const heritage: NonNullable<Culture['heritage']> = { total: 27, note: 'No yearly visitor counts were checked.', source: { name: 'Wikipedia: List of World Heritage Sites in Japan', url: 'https://en.wikipedia.org/wiki/List_of_World_Heritage_Sites_in_Japan' }, sites: [
{ name: 'Himeji-jo', place: 'Himeji, Hyogo', inscribed: '1993', image: himeji, imageCredit: 'Nikos Kitsakis, CC BY-SA 4.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Himeji_castle_in_may_2015.jpg', detail: 'The great white castle of wooden towers and maze-like gates, largely as it stood in the early 1600s.', wiki: 'https://en.wikipedia.org/wiki/Himeji_Castle' },
{ name: 'Historic Monuments of Ancient Kyoto', place: 'Kyoto, Uji and Otsu', inscribed: '1994', image: kiyomizu, imageCredit: 'Jordy Meow, CC BY-SA 3.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Kiyomizu.jpg', detail: 'Seventeen temples, shrines and a castle from the old capital, among them Kiyomizu-dera with its great wooden stage.', wiki: 'https://en.wikipedia.org/wiki/Kiyomizu-dera' },
{ name: 'Itsukushima Shinto Shrine', place: 'Miyajima, Hiroshima', inscribed: '1996', image: itsukushima, imageCredit: 'redlegsfan21, CC BY-SA 2.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Itsukushima_Shrine_Torii_Gate_(13890465459).jpg', detail: 'A shrine built over the tide, with its vermilion gate standing in the sea.', wiki: 'https://en.wikipedia.org/wiki/Itsukushima_Shrine' },
{ name: 'Hiroshima Peace Memorial (Genbaku Dome)', place: 'Hiroshima', inscribed: '1996', image: dome, imageCredit: 'Oilstreet, CC BY 2.5', imagePage: 'https://commons.wikimedia.org/wiki/File:Genbaku_Dome04-r.JPG', detail: 'The shell of the one building left standing near where the first atomic bomb exploded on 6 August 1945.', wiki: 'https://en.wikipedia.org/wiki/Hiroshima_Peace_Memorial' },
{ name: 'Historic Villages of Shirakawa-go and Gokayama', place: 'Gifu and Toyama', inscribed: '1995', image: shirakawa, imageCredit: 'Alpsdake, CC BY-SA 4.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Shirakawa-go_(2017-07-22).jpg', detail: 'Mountain villages of steep thatched farmhouses built to shed heavy snow.', wiki: 'https://en.wikipedia.org/wiki/Shirakawa-g%C5%8D' },
{ name: 'Historic Monuments of Ancient Nara', place: 'Nara', inscribed: '1998', image: todaiji, imageCredit: 'Wiiii, CC BY-SA 3.0', imagePage: 'https://commons.wikimedia.org/wiki/File:T%C5%8Ddai-ji_Kon-d%C5%8D.jpg', detail: 'Temples and shrines of the 8th-century capital, led by Todai-ji and its Great Buddha in one of the world’s largest wooden halls.', wiki: 'https://en.wikipedia.org/wiki/T%C5%8Ddai-ji' },
{ name: 'Fujisan, sacred place and source of artistic inspiration', place: 'Shizuoka and Yamanashi', inscribed: '2013', image: fuji, imageCredit: 'Suicasmo, CC BY-SA 4.0', imagePage: 'https://commons.wikimedia.org/wiki/File:View_of_Mount_Fuji_from_%C5%8Cwakudani_20211202.jpg', detail: 'The mountain with its pilgrim paths, shrines and the views that artists such as Hokusai made famous.', wiki: 'https://en.wikipedia.org/wiki/Mount_Fuji' },
] };
