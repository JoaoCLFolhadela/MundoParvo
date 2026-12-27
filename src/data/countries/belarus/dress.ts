import type { Dress } from '../../types';
// Photos: Wikimedia Commons, credited on each card
import palesse from './dress/palesse.jpg';
import summer from './dress/summer.jpg';
import nobleMan from './dress/noble-man.jpg';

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
];
