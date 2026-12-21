import type { Dress } from '../../types';
// Photos: Wikimedia Commons, credited on each card
import clothing from './dress/clothing.jpg';
import couple005 from './dress/couple-005.jpg';
import couple011 from './dress/couple-011.jpg';
import couple001 from './dress/couple-001.jpg';
import masculin from './dress/masculin.jpg';

const commons = (file: string) => `https://commons.wikimedia.org/wiki/File:${file}`;
const WIKI = 'https://en.wikipedia.org/wiki/Culture_of_Montenegro';

export const dress: Dress[] = [
  {
    name: 'Montenegrin festive costume',
    region: 'Whole country (Old Montenegro)',
    image: clothing,
    imageCredit: 'Ivan.Petrović.Poljak.001, CC BY-SA 4.0',
    imagePage: commons('Wearing_traditional_Montenegrin_clothing.jpg'),
    detail: 'The classic highland look: a cap with a red crown and gold embroidery, an embroidered waistcoat and jacket, a sash and pistol belt for men; for women a white blouse, a long embroidered waistcoat and an apron. Worn today at weddings, folk dances and on Statehood Day.',
    wiki: WIKI,
  },
  {
    name: 'Couple in festive dress',
    region: 'Montenegro',
    image: couple005,
    imageCredit: 'Ivan.Petrović.Poljak.001, CC BY-SA 4.0',
    imagePage: commons('Montenegrin_couple_005.jpg'),
    detail: 'A man and woman in costume. The man’s dress is cloth with braided and gold-thread trim, a sign of rank and wealth; the woman’s is a layered outfit of silk and embroidery handed down in families.',
    wiki: WIKI,
  },
  {
    name: 'Women’s costume',
    region: 'Montenegro',
    image: couple011,
    imageCredit: 'Ivan.Petrović.Poljak.001, CC BY-SA 4.0',
    imagePage: commons('Montenegrin_couple_011.jpg'),
    detail: 'A woman’s costume with a long waistcoat over a white chemise, an apron and a head covering. Fabric, colour and the amount of coin jewellery once told which region and family a woman belonged to.',
    wiki: WIKI,
  },
  {
    name: 'Highland costume, formal portrait',
    region: 'Montenegro',
    image: couple001,
    imageCredit: 'Ivan.Petrović.Poljak.001, CC BY-SA 4.0',
    imagePage: commons('Montenegrin_couple_001.jpg'),
    detail: 'A second view of the festive costume, in the style worn by clan chiefs and warriors in the 19th century, when the prince-bishops of Cetinje ruled the mountain tribes.',
    wiki: WIKI,
  },
  {
    name: 'Men’s costume (1980 photograph)',
    region: 'Montenegro',
    image: masculin,
    imageCredit: 'Lidine Mia, CC BY-SA 4.0',
    imagePage: commons('Costume_masculin_-_Montenegro.jpg'),
    detail: 'A man in costume, scanned from a 1980 film photograph: the embroidered jacket and waistcoat, wide sash and cap that Montenegrin men wore as everyday dress into the early 20th century.',
    wiki: WIKI,
  },
];
