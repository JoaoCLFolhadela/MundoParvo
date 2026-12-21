import type { Dress } from '../../types';
// Photos: Wikimedia Commons, credited on each card
import alka from './dress/alka.jpg';
import konavle from './dress/konavle.jpg';
import moreska from './dress/moreska.jpg';
import medimurje from './dress/medimurje.jpg';
import istria from './dress/istria.jpg';
import dinara from './dress/dinara.jpg';
import slavonia from './dress/slavonia.jpg';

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
    name: 'Moreška dancers',
    region: 'Korčula',
    image: moreska,
    imageCredit: 'Pzmn, CC BY-SA 3.0',
    imagePage: commons('Moro&bula.jpg'),
    detail: 'The Moreška is a sword dance with two armies, one red and one black, who fight over a captured maiden (the Bula). The dancers wear velvet and gold braid and Moorish and Christian garb, and perform it in Korčula town, mainly in summer, for the feast of St Theodore on 29 July.',
    wiki: 'https://en.wikipedia.org/wiki/Moreška',
  },
  {
    name: 'Međimurje costume',
    region: 'Međimurje, northern Croatia',
    image: medimurje,
    imageCredit: 'Silverije, CC BY-SA 3.0',
    imagePage: commons('Međimurska_narodna_nošnja_(Croatia).jpg'),
    detail: 'The northernmost county, between the Mur and Drava rivers, is known for its white pleated linen, lace and bright aprons. The folk groups of Čakovec and the villages wear it for festivals, and Međimurje’s songs and dances are among Croatia’s best known.',
    wiki: 'https://en.wikipedia.org/wiki/Croatian_national_costume',
  },
  {
    name: 'Istrian costume',
    region: 'Istria',
    image: istria,
    imageCredit: 'Silverije, CC BY-SA 4.0',
    imagePage: commons('Istarska_narodna_nošnja.1.jpg'),
    detail: 'On the Istrian peninsula costume mixes Croatian and Italian influences: dark waistcoats, white blouses and sashes, with women’s kerchiefs and red accents. It is worn at fairs and at folk festivals with the two-voice ‘ojkanje’ and the sopele pipes.',
    wiki: 'https://en.wikipedia.org/wiki/Istria',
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
  {
    name: 'Slavonian costume',
    region: 'Vinkovci and Slavonia',
    image: slavonia,
    imageCredit: 'Roberta., CC BY-SA 3.0',
    imagePage: commons('Nosnje_oko_Vinkovaca_EMZ_300109.jpg'),
    detail: 'The Pannonian plain in the east is known for gold-thread embroidery (zlatovez), layered petticoats and richly decorated women’s dress, shown at the Vinkovci Autumns festival every September. The Ethnographic Museum in Zagreb keeps the collection this photo comes from.',
    wiki: 'https://en.wikipedia.org/wiki/Slavonia',
  },
];
