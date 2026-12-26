import type { Dress } from '../../types';
// Photos: Wikimedia Commons, credited on each card
import kumanovo from './dress/kumanovo.jpg';
import skopje from './dress/skopje.jpg';
import galicnik from './dress/galicnik-outfit.jpg';

const commons = (file: string) => `https://commons.wikimedia.org/wiki/File:${file}`;

export const dress: Dress[] = [
  {
    name: 'Galičnik wedding outfit',
    region: 'Galičnik, Mavrovo',
    image: galicnik,
    imageCredit: 'Biljana Jurukovski, CC BY-SA 4.0',
    imagePage: commons('Traditional_Galichnik_outfit_is_worn_during_the_Galichnik_wedding._Each_oufit_usually_weights_around_20kg.jpg'),
    detail: 'Worn at the Galičnik Wedding, held each July in the mountain village of Galičnik since the 19th century. The heavy outfits of embroidered wool, silver ornaments and coins can weigh around 20 kg. The event is a national symbol and is on the country\'s list of intangible heritage.',
    wiki: 'https://en.wikipedia.org/wiki/Galičnik_Wedding',
  },
  {
    name: 'Kumanovo costume',
    region: 'Kumanovo, north-east',
    image: kumanovo,
    imageCredit: 'Orce Wiki, CC BY-SA 4.0',
    imagePage: commons('Traditional_folk_costume_from_the_Kumanovo_region_-_Macedonian_national_costume_03.jpg'),
    detail: 'A women\'s festive costume of the Kumanovo region: a long embroidered linen shirt, a woollen apron and sash, and a coin-decorated headdress. Colour and pattern differed from village to village.',
    wiki: 'https://en.wikipedia.org/wiki/Macedonian_traditional_clothing',
  },
  {
    name: 'Skopje costume',
    region: 'Skopje, Skopska Crna Gora',
    image: skopje,
    imageCredit: 'Alex Iva, CC BY-SA 3.0',
    imagePage: commons('Folk_costume_from_Skopje,_Macedonian_-_1.jpg'),
    detail: 'The folk dress of the Skopje basin, with layered shirts, a vest and aprons woven with geometric motifs. Still worn by folk ensembles, such as the University Ensemble "Macedonia".',
    wiki: 'https://en.wikipedia.org/wiki/Macedonian_traditional_clothing',
  },
];
