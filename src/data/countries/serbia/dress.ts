import type { Dress } from '../../types';
// Photos: Wikimedia Commons, credited on each card
import sumadija from './dress/sumadija.jpg';
import vranje from './dress/vranje.jpg';
import bunjevci from './dress/bunjevci.jpg';

const commons = (file: string) => `https://commons.wikimedia.org/wiki/File:${file}`;

export const dress: Dress[] = [
  {
    name: 'Šumadija costume',
    region: 'Šumadija, central Serbia',
    image: sumadija,
    imageCredit: 'Sasa.mazinjanin, public domain, via Wikimedia Commons',
    imagePage: commons('Sumadija.jpg'),
    detail: 'The look most people picture as the Serbian national costume: a white linen shirt and embroidered waistcoat for men with the šajkača cap and leather opanci, and for women a long embroidered chemise, apron and a woollen belt. It is danced in the kolo, the circle dance.',
    wiki: 'https://en.wikipedia.org/wiki/Serbian_traditional_clothing',
  },
  {
    name: 'Vranje costume',
    region: 'Vranje, southern Serbia',
    image: vranje,
    imageCredit: 'Dmitry Boyarin, CC BY 2.0, via Wikimedia Commons',
    imagePage: commons('Narodnja_nosnja_Vranje.jpg'),
    detail: 'In the south, women wear richly embroidered dresses with long aprons, heavy silver jewellery and coin necklaces, a style shaped by centuries of Ottoman and Balkan trade. Vranje is known for its old-town songs.',
    wiki: 'https://en.wikipedia.org/wiki/Serbian_traditional_clothing',
  },
  {
    name: 'Bunjevac costume',
    region: 'Vojvodina, northern Serbia',
    image: bunjevci,
    imageCredit: 'Sasa.mazinjanin, public domain, via Wikimedia Commons',
    imagePage: commons('Bunjevacke_igre.jpg'),
    detail: 'The Bunjevci, a Catholic South Slavic community of the Bačka plain, wear silk and brocade dresses with flowered bodices and ribbons, and dance the \u201cbunjevačko kolo\u201d. Vojvodina is home to over 20 ethnic communities, each with its own dress.',
    wiki: 'https://en.wikipedia.org/wiki/Bunjevci',
  },
];
