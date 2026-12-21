import type { Dress } from '../../types';
// Photos: Wikimedia Commons, credited on each card
import sumadija from './dress/sumadija.jpg';
import vranje from './dress/vranje.jpg';
import timok from './dress/timok.jpg';
import bunjevci from './dress/bunjevci.jpg';
import pozarevac from './dress/pozarevac.jpg';
import slovaks from './dress/slovaks.jpg';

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
    name: 'Timok costume',
    region: 'Timok valley, eastern Serbia',
    image: timok,
    imageCredit: 'Sasa.mazinjanin, public domain, via Wikimedia Commons',
    imagePage: commons('Igre_iz_Timocke_krajine.jpg'),
    detail: 'The east near the Bulgarian and Romanian borders has its own dress: woven and embroidered fabrics, wool in strong colours and distinctive headdresses. The region\u2019s dances are known for their fast, intricate steps.',
    wiki: 'https://en.wikipedia.org/wiki/Timok_Valley',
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
  {
    name: 'Požarevac costume',
    region: 'Požarevac, Braničevo',
    image: pozarevac,
    imageCredit: 'Isidora Lazović, CC BY-SA 4.0, via Wikimedia Commons',
    imagePage: commons('Etno_park_Tulba,_national_costume_of_Požarevac,_Serbia.jpg'),
    detail: 'A museum costume from the Danube plain east of Belgrade: a pleated white chemise with woven red patterns, layered aprons and a decorated waistcoat. Each village once had its own colours and stitch.',
    wiki: 'https://en.wikipedia.org/wiki/Serbian_traditional_clothing',
  },
  {
    name: 'Slovak costume of Vojvodina',
    region: 'Gložan and Bački Petrovac, Vojvodina',
    image: slovaks,
    imageCredit: 'Tanja from Sarajevo, CC BY-SA 2.0, via Wikimedia Commons',
    imagePage: commons('Slovak-Traditional-Music-Festival-Glozan-Serbia.jpg'),
    detail: 'Vojvodina\u2019s Slovaks, who settled in the 18th century, keep their folk dress for festivals: embroidered blouses, wide skirts, ribbons and dark vests. Slovak is an official language of the province.',
    wiki: 'https://en.wikipedia.org/wiki/Slovaks_in_Serbia',
  },
];
