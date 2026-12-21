import type { Dress } from '../../types';
// Photos: Wikimedia Commons, credited on each card
import vraka from './dress/vraka.jpg';
import townLady from './dress/town-lady.jpg';
import folkCostume from './dress/folk-costume.jpg';
import maronite from './dress/maronite.jpg';
import turkishCypriot from './dress/turkish-cypriot.jpg';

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
  {
    name: 'Maronite costume',
    region: 'Kormakitis, Kyrenia district',
    image: maronite,
    imageCredit: 'Fady Noun, CC0',
    imagePage: commons('Maronite_Cypriots_traditional_costume.png'),
    detail: 'Traditional dress of the Cypriot Maronites, a small Catholic community whose home villages, such as Kormakitis, now lie largely in the north. They speak a form of Arabic, Cypriot Maronite Arabic, and keep their own dress for festivals.',
    wiki: 'https://en.wikipedia.org/wiki/Maronites_in_Cyprus',
  },
  {
    name: 'Turkish Cypriot festive dress',
    region: 'Turkish Cypriot communities',
    image: turkishCypriot,
    imageCredit: 'Seksen iki yüz kırk beş, CC0',
    imagePage: commons('Turkish_Cypriot_children_in_traditional_clothes.JPG'),
    detail: 'Children in the traditional dress of the Turkish Cypriot community, with its brightly embroidered waistcoats, sashes and headscarves, worn at folk dances and national days. Greek and Turkish Cypriot dress shared many shapes and patterns before the island’s division.',
  },
];
