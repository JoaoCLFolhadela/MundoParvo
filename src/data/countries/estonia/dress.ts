import type { Dress } from '../../types';
// Photos and plates: Wikimedia Commons, credited on each card
import kihnu from './dress/kihnu.jpg';
import setoWoman from './dress/seto-dance.jpg';
import westIslands from './dress/regional-2.jpg';

const commons = (file: string) => `https://commons.wikimedia.org/wiki/File:${file}`;

export const dress: Dress[] = [
  {
    name: 'Kihnu women’s dress',
    region: 'Kihnu island, Pärnu County',
    image: kihnu,
    imageCredit: 'Kalervo Kinnunen, CC BY-SA 3.0',
    imagePage: commons('Kihnu_girls.JPG'),
    detail: 'On Kihnu, an island in the Gulf of Riga, women still wear their striped red skirts (kört) with woollen jackets and shawls every day, a tradition passed from mother to daughter. The cultural space of Kihnu is on UNESCO’s intangible heritage list (2008).',
    wiki: 'https://en.wikipedia.org/wiki/Kihnu',
  },
  {
    name: 'Setu woman’s costume',
    region: 'Setomaa, south-east Estonia',
    image: setoWoman,
    imageCredit: 'Ivo Kruusamägi, CC BY-SA 4.0',
    imagePage: commons('Radaja_Seto_Festival_(2016)_-_115.jpg'),
    detail: 'The Setos, an Orthodox people of the Estonian–Russian borderland, wear a white linen blouse with red embroidery, a dark sarafan dress, a red apron and heavy silver brooches and breast-plate ornaments. The silver weighs several kilos on festival days. Seto leelo polyphonic singing is on UNESCO’s intangible list.',
    wiki: 'https://en.wikipedia.org/wiki/Seto_people',
  },
  {
    name: 'Muhu, Karja and Tõstamaa costumes',
    region: 'Western islands and coast',
    image: westIslands,
    imageCredit: 'Estonian National Museum plate (Rahvarõivad), public domain',
    imagePage: commons('Eesti_rahvarõivad-EE_2.jpg'),
    detail: 'A museum plate of four regional costumes: a Muhu bride in a boldly embroidered red skirt and tall headdress, a woman from Karja on Saaremaa, a woman from Tõstamaa and a man from Pärnu-Jaagupi in a dark coat with a woven sash. Western islands are known for bright wool and bold stripes.',
    wiki: 'https://en.wikipedia.org/wiki/Muhu',
  },
];
