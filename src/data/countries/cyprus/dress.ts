import type { Dress } from '../../types';
// Photos: Wikimedia Commons, credited on each card
import vraka from './dress/vraka.jpg';
import townLady from './dress/town-lady.jpg';
import folkCostume from './dress/folk-costume.jpg';

const commons = (file: string) => `https://commons.wikimedia.org/wiki/File:${file}`;

export const dress: Dress[] = [
  {
    name: 'Vraka (men’s costume)',
    region: 'Rural Cyprus, Greek Cypriot',
    image: vraka,
    imageCredit: 'Nicolas Sperling, public domain',
    imagePage: commons('Vraka_Cyprus_Greek_Costume.JPG'),
    detail: 'Baggy dark-blue breeches (vraka) gathered below the knee, with a white shirt, a waistcoat, a sash and high leather boots. It was everyday dress for village men into the early 20th century and is now worn at folk dances and festivals. The same cut is found across the Aegean and Ottoman lands.',
    wiki: 'https://en.wikipedia.org/wiki/Vraka',
  },
  {
    name: 'Town lady’s festive costume',
    region: 'Nicosia and Cypriot towns',
    image: townLady,
    imageCredit: 'Catlemur, CC BY-SA 4.0',
    imagePage: commons('Cyprus_Town_Lady_Festive_Costume_18th_c.jpg'),
    detail: 'An 18th-century festive outfit for townswomen, with an embroidered jacket, a long skirt and a headscarf, in the Ottoman-era style shared by Greek and Turkish families in the island’s towns. Silk, gold thread and silver belts marked wealth.',
  },
  {
    name: 'Greek Cypriot folk costume',
    region: 'Cyprus',
    image: folkCostume,
    imageCredit: 'Peloponnesian Folklore Foundation, CC BY-SA 4.0',
    imagePage: commons("Cyprus'_costume.JPG"),
    detail: 'Women’s village dress built from a long white or striped chemise, a sleeveless coat and an apron, with a headscarf and embroidery on cuffs and hem. The patterns differed by village and by Lefkara-style lace work, still made by hand.',
  },
];
