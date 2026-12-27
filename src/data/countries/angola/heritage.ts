import type { Culture } from '../../types';
// Photos: Wikimedia Commons, credited on each card
import mbanzakongo from './heritage/mbanzakongo.jpg';
import saomiguel from './heritage/saomiguel.jpg';
import kalandula from './heritage/kalandula.jpg';
import iona from './heritage/iona.jpg';
import massangano from './heritage/massangano.jpg';
import tchitundu from './heritage/tchitundu.jpg';

export const heritage: NonNullable<Culture['heritage']> = { total: 1, note: 'Angola has one World Heritage site, M’banza-Kongo. The other cards are well-known places that are not inscribed.', source: { name: 'UNESCO World Heritage Centre', url: 'https://whc.unesco.org/en/statesparties/ao' }, sites: [
{ name: 'M’banza-Kongo', place: 'Zaire province', inscribed: '2017', image: mbanzakongo, imageCredit: 'Thomas Astley, Public domain', imagePage: 'https://commons.wikimedia.org/wiki/File:The_Bansa,_or_residence_of_the_King_of_Kongo,_called_St._Salvador_(M%27Banza_Kongo),_Astley_1745.jpg', detail: 'The old capital of the Kingdom of Kongo, with the ruins of one of the oldest churches south of the Sahara.', wiki: 'https://en.wikipedia.org/wiki/M%27banza-Kongo' },
{ name: 'Fortress of São Miguel', place: 'Luanda', inscribed: 'Not inscribed', image: saomiguel, imageCredit: 'Erik Cleves Kristensen, CC BY 2.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Luanda-SMiguelFort2.jpg', detail: 'A star-shaped Portuguese fort begun in 1576, now a military history museum.', wiki: 'https://en.wikipedia.org/wiki/Fortress_of_S%C3%A3o_Miguel' },
{ name: 'Kalandula Falls', place: 'Malanje', inscribed: 'Not inscribed', image: kalandula, imageCredit: 'Paulo César Santos, CC0', imagePage: 'https://commons.wikimedia.org/wiki/File:Kalandula_waterfalls_of_the_Lucala-River_in_Malange,_Angola.JPG', detail: 'One of the largest waterfalls in Africa by volume, on the Lucala River.', wiki: 'https://en.wikipedia.org/wiki/Kalandula_Falls' },
{ name: 'Tchitundu-Hulu rock art', place: 'Namibe', inscribed: 'Not inscribed', image: tchitundu, imageCredit: 'CREDIT_tchitundu', imagePage: 'PAGE_tchitundu', detail: 'Ancient paintings and engravings on granite hills at the desert edge.', wiki: 'https://en.wikipedia.org/wiki/Tchitundu-Hulu' },
{ name: 'Iona National Park', place: 'Namibe', inscribed: 'Not inscribed', image: iona, imageCredit: 'Edward Middleton, CC BY-SA 4.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Parque_Nacional_do_lona_2.jpg', detail: 'The largest park in the country, running from Atlantic dunes to desert mountains.', wiki: 'https://en.wikipedia.org/wiki/Iona_National_Park_(Angola)' },
{ name: 'Massangano Fort', place: 'Cuanza Norte', inscribed: 'Not inscribed', image: massangano, imageCredit: 'Angel Tostado, CC BY-SA 4.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Fortaleza_de_Massangano,_Angola_-_2021-04-17.jpg', detail: 'A Portuguese stronghold above the Kwanza River from the age of the slave trade.', wiki: 'https://en.wikipedia.org/wiki/Massangano' },
] };
