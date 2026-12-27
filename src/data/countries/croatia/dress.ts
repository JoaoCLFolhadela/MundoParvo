import type { Dress } from '../../types';
// Photos: Wikimedia Commons, credited on each card
import alka from './dress/alka.jpg';
import konavle from './dress/konavle.jpg';
import dinara from './dress/dinara.jpg';

const commons = (file: string) => `https://commons.wikimedia.org/wiki/File:${file}`;

export const dress: Dress[] = [
  {
    name: 'Alkar of Sinj',
    region: 'Sinj, Dalmatian Hinterland',
    image: alka,
    imageCredit: 'User:PJL, CC BY-SA 2.5',
    imagePage: commons('Alkar_2_-_cropped.jpg'),
    detail: 'Each August riders in 18th-century uniforms of red and gold gallop down the main street of Sinj and try to spear an iron ring (the alka) with a lance. The tournament has been held since 1715, to mark the town’s defence against an Ottoman army, and is on UNESCO’s intangible heritage list.',
    wiki: 'https://en.wikipedia.org/wiki/Sinjska_alka',
  },
  {
    name: 'Konavle costume',
    region: 'Konavle and Čilipi, near Dubrovnik',
    image: konavle,
    imageCredit: 'Lawson Speedway, public domain',
    imagePage: commons('Cilipi_musicians.jpg'),
    detail: 'In the villages south of Dubrovnik, women wear white linen with dense silk and gold embroidery and a lace-trimmed cap, and men wear dark waistcoats and sashes. Folk groups wear it at Sunday gatherings outside the church of Čilipi and at Dubrovnik’s festivals.',
    wiki: 'https://en.wikipedia.org/wiki/Konavle',
  },
  {
    name: 'Dinaric costume',
    region: 'Knin and the Dalmatian Zagora',
    image: dinara,
    imageCredit: 'Roberta F., CC BY-SA 3.0',
    imagePage: commons('Dinarska_nosnja_KUU_Zvona_Zagore_Knin_04082011_4910.jpg'),
    detail: 'In the karst uplands behind the coast, costume is made of heavy wool and dark cloth with braid, embroidered waistcoats and aprons, and leather opanke sandals. It is the dress of herders and was often worn for weddings and for the alka and other village festivals.',
    wiki: 'https://en.wikipedia.org/wiki/Croatian_national_costume',
  },
];
