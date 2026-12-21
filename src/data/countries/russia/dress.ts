import type { Dress } from '../../types';
// Photos and paintings: Wikimedia Commons, credited on each card
import sarafan from './dress/sarafan.jpg';
import kokoshnik from './dress/kokoshnik.jpg';
import perm from './dress/perm.jpg';
import chechen from './dress/chechen.jpg';
import nenets from './dress/nenets.jpg';

const commons = (file: string) => `https://commons.wikimedia.org/wiki/File:${file}`;

export const dress: Dress[] = [
  {
    name: 'Sarafan and feryaz',
    region: 'Central and northern Russia',
    image: sarafan,
    imageCredit: 'Лапоть, CC0',
    imagePage: commons('Sarafan,_feryaz\'_-_18-19c_-_Museum_of_Russian_antiquities.jpg'),
    detail: 'The sarafan is a sleeveless, long dress worn over a linen blouse, the everyday and festive dress of Russian peasant women from the 17th century until the early 20th. The feryaz is a similar long overdress with front buttons. Fabrics, embroidery and colours differed by village, and red was the colour of beauty.',
    wiki: 'https://en.wikipedia.org/wiki/Sarafan',
  },
  {
    name: 'Kokoshnik and court dress',
    region: 'Russia, 18th century',
    image: kokoshnik,
    imageCredit: 'Ivan Argunov (public domain), via Google Art Project',
    imagePage: commons('Ivan_Argunov_-_Портрет_неизвестной_в_русском_костюме_-_Google_Art_Project.jpg'),
    detail: 'The kokoshnik is a tall, semicircular headdress of embroidered fabric, pearls and gold thread worn by married women and brides. In 1834 Nicholas I made a stylised Russian dress with a kokoshnik official court wear, and the portrait shows the 18th-century fashion for such costume. Today it appears on folk ensembles and festive wear.',
    wiki: 'https://en.wikipedia.org/wiki/Kokoshnik',
  },
  {
    name: 'Perm festive dress',
    region: 'Perm region, Urals',
    image: perm,
    imageCredit: 'Лапоть, CC0',
    imagePage: commons('Russian_holiday_female_dress_-_Perm\',_19c_-_State_Historical_Museum_of_the_Southern_Urals.jpg'),
    detail: 'A festive women’s outfit of the 19th-century Perm region in the Urals: an embroidered linen shirt, a sarafan or skirt and apron, bright belts and a headdress. Each Russian region and even each village had its own pattern of embroidery and colour, which marked a woman’s home and marital status.',
    wiki: 'https://en.wikipedia.org/wiki/Russian_traditional_clothing',
  },
  {
    name: 'Chokha and papakha',
    region: 'North Caucasus (Chechnya, Dagestan)',
    image: chechen,
    imageCredit: 'Nikolai Seidlitz (19th-century painting), CC BY-SA 4.0',
    imagePage: commons('Chechens._XIX_century_(cropped).jpg'),
    detail: 'The chokha is a long wool coat with cartridge pockets on the chest, worn with a tall fur hat, the papakha, a dagger and a burka cloak. It is the dress of Caucasian men in the 19th century and became a symbol of the region; Cossacks adopted it into their uniforms. It is still worn at weddings and dances.',
    wiki: 'https://en.wikipedia.org/wiki/Chokha',
  },
  {
    name: 'Nenets malitsa',
    region: 'Arctic Russia (Yamal, Nenets Okrug)',
    image: nenets,
    imageCredit: 'Лапоть, CC0',
    imagePage: commons('Nenets_clothing_-_Vorkuta_Local_Museum.jpg'),
    detail: 'The malitsa is a hooded fur parka of reindeer skin pulled over the head, worn with fur boots (pimy) by the Nenets reindeer herders of the tundra. Women decorate it with coloured cloth and fur trim, and it protects against temperatures far below −40 °C. The Nenets are one of about 40 recognised Indigenous peoples of the North.',
    wiki: 'https://en.wikipedia.org/wiki/Nenets_people',
  },
];
