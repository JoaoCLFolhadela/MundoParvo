import type { Dress } from '../../types';
// Photos and paintings: Wikimedia Commons, credited on each card
import sarafan from './dress/sarafan.jpg';
import kokoshnik from './dress/kokoshnik.jpg';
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
    name: 'Nenets malitsa',
    region: 'Arctic Russia (Yamal, Nenets Okrug)',
    image: nenets,
    imageCredit: 'Лапоть, CC0',
    imagePage: commons('Nenets_clothing_-_Vorkuta_Local_Museum.jpg'),
    detail: 'The malitsa is a hooded fur parka of reindeer skin pulled over the head, worn with fur boots (pimy) by the Nenets reindeer herders of the tundra. Women decorate it with coloured cloth and fur trim, and it protects against temperatures far below −40 °C. The Nenets are one of about 40 recognised Indigenous peoples of the North.',
    wiki: 'https://en.wikipedia.org/wiki/Nenets_people',
  },
];
