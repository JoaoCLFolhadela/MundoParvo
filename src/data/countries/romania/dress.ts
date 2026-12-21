import type { Dress } from '../../types';
// Photos: Wikimedia Commons, credited on each card
import maramures from './dress/maramures.jpg';
import transilvania from './dress/transilvania.jpg';
import calusari from './dress/calusari.jpg';
import ie from './dress/romanian-lady.jpg';
import folkDancing from './dress/folk-dancing.jpg';

const commons = (file: string) => `https://commons.wikimedia.org/wiki/File:${file}`;

export const dress: Dress[] = [
  {
    name: 'Maramureș costume',
    region: 'Maramureș, north',
    image: maramures,
    imageCredit: 'Openiris, CC BY-SA 4.0',
    imagePage: commons('Romanian_girls_in_Maramures_Ttraditional_Clothes.jpg'),
    detail: 'Women wear a white embroidered blouse (ie) with a wide gathered sleeve, a wool skirt in bold woven stripes or flowers, and a kerchief. In the villages of Maramureș, the costume is still worn to church on Sundays and at weddings.',
    wiki: 'https://en.wikipedia.org/wiki/Maramure%C8%99',
  },
  {
    name: 'Transylvanian dance costume',
    region: 'Transylvania, centre and north-west',
    image: transilvania,
    imageCredit: 'Silar, CC BY-SA 3.0',
    imagePage: commons('Romanian_Folk_Group_Transilvania_Cluj_Napoca.jpg'),
    detail: 'Men wear a white linen shirt and trousers, a broad leather belt and a black felt hat with a feather; women wear a vest over the blouse and a pleated apron over the skirt, in red, black and white. Colours and patterns differ from valley to valley, and a trained eye can tell the village by the embroidery.',
    wiki: 'https://en.wikipedia.org/wiki/Transylvania',
  },
  {
    name: 'Căluşari costume',
    region: 'Oltenia and Muntenia, south',
    image: calusari,
    imageCredit: 'El bes, CC BY 3.0',
    imagePage: commons('Căluşari_Cristian,_Sibiu.jpg'),
    detail: 'The căluşari, a men’s dance troupe, dance in white with ribbons and bells on their boots, hats crowned with feathers and a ritual stick. The ritual of healing and fertility at Pentecost is on UNESCO’s list of intangible heritage (2008).',
    wiki: 'https://en.wikipedia.org/wiki/C%C4%83lu%C8%99ari',
  },
  {
    name: 'The ie blouse',
    region: 'All of Romania',
    image: ie,
    imageCredit: 'Ymuge, CC BY-SA 4.0',
    imagePage: commons('Romanian_lady.jpg'),
    detail: 'The ie is the Romanian peasant blouse, hand-embroidered in black or coloured thread with patterns that name the village, worn here with a tricolour woven belt. The ie was a source of inspiration for Matisse, and the Romanian Blouse Day (24 June) draws crowds in blouses around the world. The blouse is on UNESCO’s intangible heritage list (2022).',
    wiki: 'https://en.wikipedia.org/wiki/Romanian_blouse',
  },
  {
    name: 'Folk dance costume',
    region: 'Festival costume, nationwide',
    image: folkDancing,
    imageCredit: 'David Stanley from Nanaimo, Canada, CC BY 2.0',
    imagePage: commons('Romanian_Folk_Dancing_(38822614751).jpg'),
    detail: 'Red wool or felt vests with braid and embroidery over a white shirt for women, white linen with a black hat for men: the stage version of village costume, seen at festivals, weddings and national holidays. Each region of Romania has its own dances: the hora, sârba, brâul and the Transylvanian învârtita.',
    wiki: 'https://en.wikipedia.org/wiki/Hora_(dance)',
  },
];
