import type { Dress } from '../../types';
// Photos: Wikimedia Commons, credited on each card
import kumanovo from './dress/kumanovo.jpg';
import skopje from './dress/skopje.jpg';
import galicnik from './dress/galicnik-outfit.jpg';
import krusevo from './dress/national-51.jpg';
import gorniPolog from './dress/gorni-polog.jpg';
import poreche from './dress/poreche.jpg';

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
  {
    name: 'Krushevo costume',
    region: 'Kruševo, Pelagonia',
    image: krusevo,
    imageCredit: 'Orce Wiki, CC BY-SA 4.0',
    imagePage: commons('Macedonian_national_costume_51.jpg'),
    detail: 'Women\'s folk costume from Kruševo, the highest town in the Balkans at 1,350 m. Its dark vest and wide skirt reflect the mountain town\'s craft and trading traditions.',
    wiki: 'https://en.wikipedia.org/wiki/Kruševo',
  },
  {
    name: 'Gorni Polog bridal dress',
    region: 'Gorni Polog, Tetovo area',
    image: gorniPolog,
    imageCredit: 'Orce Wiki, CC BY-SA 4.0',
    imagePage: commons('Macedonian_national_costume_42.jpg'),
    detail: 'A bride\'s costume from the Upper Polog valley around Tetovo and Gostivar, a region where Macedonians and Albanians live side by side. Gold thread, silver jewellery and rich embroidery mark a wedding dress.',
    wiki: 'https://en.wikipedia.org/wiki/Polog_Statistical_Region',
  },
  {
    name: 'Poreče costume',
    region: 'Poreče, west-central',
    image: poreche,
    imageCredit: 'Orce Wiki, CC BY-SA 4.0',
    imagePage: commons('Macedonian_national_costume_08.jpg'),
    detail: 'Women\'s folk costume from the Poreče valley beside the Treska river, with a long embroidered shirt and layered aprons woven in the dark red typical of the region.',
    wiki: 'https://en.wikipedia.org/wiki/Poreče',
  },
];
