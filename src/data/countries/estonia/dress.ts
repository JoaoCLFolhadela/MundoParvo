import type { Dress } from '../../types';
// Photos and plates: Wikimedia Commons, credited on each card
import kihnu from './dress/kihnu.jpg';
import setoWoman from './dress/seto-dance.jpg';
import setoSingers from './dress/siidisosaro.jpg';
import westIslands from './dress/regional-2.jpg';
import northCentral from './dress/regional-1.jpg';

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
    name: 'Seto leelo singers',
    region: 'Setomaa, south-east Estonia',
    image: setoSingers,
    imageCredit: 'Ave Maria Mõistlik, CC BY-SA 3.0',
    imagePage: commons('Siidisõsarõ.IMG_7196.JPG'),
    detail: 'A women’s choir on stage in red and pink sarafans, white embroidered sleeves and silver breast brooches. Seto choirs lead the leelo song tradition, in which a lead singer calls and the chorus answers.',
    wiki: 'https://en.wikipedia.org/wiki/Seto_leelo',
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
  {
    name: 'Kadrina, Mihkli and Paistu costumes',
    region: 'North and central Estonia',
    image: northCentral,
    imageCredit: 'Estonian National Museum plate (Rahvarõivad), public domain',
    imagePage: commons('Eesti_rahvarõivad-EE_1.jpg'),
    detail: 'The companion museum plate: a woman from Kadrina and a man from Mihkli in dark wool, a Setu woman with her silver breast plate and a woman from Paistu in white linen. Each parish had its own cut, colours and brooch, which tied wearers to their home place.',
    wiki: 'https://en.wikipedia.org/wiki/Culture_of_Estonia',
  },
];
