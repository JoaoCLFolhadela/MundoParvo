import type { Dress } from '../../types';
// Photos and plates: Wikimedia Commons, credited on each card
import gakti from './dress/gakti.jpg';
import ruokolahti from './dress/ruokolahti.jpg';
import karelian from './dress/karelian.jpg';

const commons = (file: string) => `https://commons.wikimedia.org/wiki/File:${file.replace(/ /g, '_')}`;

export const dress: Dress[] = [
  {
    name: 'Sámi gákti',
    region: 'Lapland (Sápmi)',
    image: gakti,
    imageCredit: 'Norske Samers Riksforbund, CC BY 2.0',
    imagePage: commons('Kirsti Guvsám juni 2009.jpg'),
    detail: 'The tunic of the Sámi, the Indigenous people of northern Finland, Norway, Sweden and Russia. Its colours, ribbons and silver belt show the wearer\'s home district and family. In Finland there are several local styles, such as Inari and Utsjoki, still worn at festivals, weddings and the Sámi National Day on 6 February.',
    wiki: 'https://en.wikipedia.org/wiki/G%C3%A1kti',
  },
  {
    name: 'Ruokolahti peasant dress',
    region: 'South Karelia (Ruokolahti)',
    image: ruokolahti,
    imageCredit: 'Severin Falkman (1831-1889), public domain',
    imagePage: commons('Talonpoikaisnaisia Ruokolahdelta.jpg'),
    detail: 'Two peasant women of Ruokolahti in the 19th century in striped wool skirts, jackets and bark shoes. Finnish folk costume was homespun, differed by parish and was replaced by factory clothing by 1900, and the national costume (kansallispuku) of today is built on these models.',
    wiki: 'https://en.wikipedia.org/wiki/Folk_costume',
  },
  {
    name: 'Karelian and Iron Age dress',
    region: 'Karelia',
    image: karelian,
    imageCredit: 'Mikhail Semenov, CC BY-SA 3.0',
    imagePage: commons('Карельский костюм.Реконструкция.jpg'),
    detail: 'A museum reconstruction of medieval Karelian dress: a woollen tunic and cloak for the man, and a pinafore dress with bronze jewellery for the woman. Karelia, now split between Finland and Russia, is the source of much of the Kalevala and of Finnish folk costume.',
    wiki: 'https://en.wikipedia.org/wiki/Karelians',
  },
];
