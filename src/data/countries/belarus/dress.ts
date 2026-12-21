import type { Dress } from '../../types';
// Photos: Wikimedia Commons, credited on each card
import palesse from './dress/palesse.jpg';
import winter from './dress/winter.jpg';
import summer from './dress/summer.jpg';
import nobleMan from './dress/noble-man.jpg';
import noble from './dress/noble.jpg';
import kaliada from './dress/kaliada.jpg';

const commons = (file: string) => `https://commons.wikimedia.org/wiki/File:${file}`;

export const dress: Dress[] = [
  {
    name: 'Palesse woman’s costume',
    region: 'Palesse (Polesia), south',
    image: palesse,
    imageCredit: 'Tatiana Markina, CC BY-SA 4.0',
    imagePage: commons('2024.11.03_Palesse_Traditional_Woman\'s_Costume_1890_–_1920_Museum_of_Belarusian_Folk_Art.jpg'),
    detail: 'A linen shirt with red and black cross-stitch at the sleeves and collar, a wool skirt in dark stripes and a woven sash, worn in the marshy south around 1890–1920. Embroidery patterns differ by district and carry protective symbols.',
    wiki: 'https://en.wikipedia.org/wiki/Belarusian_clothing',
  },
  {
    name: 'Peasant winter dress',
    region: 'Nationwide, 19th century',
    image: winter,
    imageCredit: 'Belarusian folk art, CC0',
    imagePage: commons('Traditional_winter_clothing_of_Belarusian_peasants_-_XIXth_cent_-_Museum_of_Belarusian_Folk_Art.jpg'),
    detail: 'Sheepskin coats, heavy wool coats with woven belts and felt boots for the long cold winters. Cloth was spun and woven at home from flax and sheep’s wool, then dyed with plants.',
    wiki: 'https://en.wikipedia.org/wiki/Belarusian_clothing',
  },
  {
    name: 'Peasant summer dress',
    region: 'Malaryta district, Brest region',
    image: summer,
    imageCredit: 'Belarusian folk art, CC0',
    imagePage: commons('Traditional_summer_clothing_of_Belarusian_peasants_-_XIXth_cent_-_Museum_of_Belarusian_Folk_Art.jpg'),
    detail: 'Light white linen shirts and aprons with bands of embroidery, worn with a skirt and woven belt. White linen with red thread is the classic Belarusian colour pairing, repeated on the national flag’s ornament.',
    wiki: 'https://en.wikipedia.org/wiki/Belarusian_clothing',
  },
  {
    name: 'Nobility costume (kontush)',
    region: 'Grand Duchy of Lithuania, 16th–18th centuries',
    image: nobleMan,
    imageCredit: 'Tess Mattew, CC BY-SA 4.0',
    imagePage: commons('2025.05.21_Belarusian_Traditional_Male_Clothing_of_Nobility.jpg'),
    detail: 'The szlachta wore a long silk kontush coat with a fine woven sash, the Slutsk belt, a style shared with Poland and Lithuania. The Slutsk workshops of the Radziwiłłs made some of the most famous sashes.',
    wiki: 'https://en.wikipedia.org/wiki/Kontusz',
  },
  {
    name: 'Noble women’s dress',
    region: 'Grand Duchy of Lithuania',
    image: noble,
    imageCredit: 'Tess Mattew, CC BY-SA 4.0',
    imagePage: commons('2025.05.21_Belarusian_Traditional_Clothing_of_Nobility.jpg'),
    detail: 'Gentry costume of silk and brocade shaped by fashions from Poland and Western Europe, which set it apart from peasant linen and wool.',
    wiki: 'https://en.wikipedia.org/wiki/Belarusian_clothing',
  },
  {
    name: 'Kaliada festival costume',
    region: 'Nationwide, winter festival',
    image: kaliada,
    imageCredit: 'Tatiana Markina, CC BY-SA 4.0',
    imagePage: commons('2024.11.03_Traditional_Belarusian_Costumes_for_Kaliada_Folk_Festivals_Complete_with_Masks_Woven_from_Straw.jpg'),
    detail: 'At Kaliada (the midwinter festival around Christmas), groups of mummers wear costumes with masks and animal figures woven from straw, such as the goat and the bear, and go from house to house with songs.',
    wiki: 'https://en.wikipedia.org/wiki/Koliada_(festival)',
  },
];
