import type { Dress } from '../../types';
// Photos: Wikimedia Commons, credited on each card
import group from './dress/group.jpg';
import balcony from './dress/balcony.jpg';
import velvet from './dress/velvet.jpg';
import men from './dress/men.jpg';
import tomislavgrad from './dress/tomislavgrad.jpg';

const commons = (file: string) => `https://commons.wikimedia.org/wiki/File:${file}`;

export const dress: Dress[] = [
  {
    name: 'Bosnian town costume, women',
    region: 'Bosnia (towns and valleys)',
    image: group,
    imageCredit: 'Nearly Witch, CC BY-SA 4.0',
    imagePage: commons('Traditional_bosnian_costume_-_group.jpg'),
    detail: 'Velvet and brocade dresses in deep green, red and purple, embroidered in gold thread, worn by a folklore group. The style came from Ottoman town dress (the entari and a gold-braided jacket), and is kept alive by cultural societies of all communities.',
    wiki: 'https://en.wikipedia.org/wiki/Bosnia_and_Herzegovina#Culture',
  },
  {
    name: 'Women in white with fez and headscarf',
    region: 'Bosnia (Sarajevo style)',
    image: balcony,
    imageCredit: 'Historym1468, CC BY 4.0',
    imagePage: commons('Folk_group_Costume_Dress,_Bosnia_Herzegovina.jpg'),
    detail: 'White linen blouses and aprons with red and green embroidery, worn with a small red fez or a white headscarf, on the porch (doksat) of a traditional wooden house. The costume keeps the lines of Ottoman village dress.',
  },
  {
    name: 'Velvet kaftan and gold braid',
    region: 'Bosnia (urban Bosniak tradition)',
    image: velvet,
    imageCredit: 'Nearly Witch, CC BY-SA 4.0',
    imagePage: commons('Girl_traditional_costume.jpg'),
    detail: 'A black velvet coat richly embroidered in gold (zlatovez), with a gold-trimmed cap and jewellery. Gold embroidery was a speciality of Sarajevo\'s craftsmen and is now a heritage craft.',
  },
  {
    name: 'Men\'s costume with fez and sash',
    region: 'Bosnia',
    image: men,
    imageCredit: 'Nearly Witch, CC BY-SA 4.0',
    imagePage: commons('Men_-_traditional_costumes.jpg'),
    detail: 'A white shirt, black waistcoat (jelek) and trousers, a wide red sash and a red fez, as worn by male folk dancers. Variations of the outfit are found across Bosnia and the Balkans, with the fez a legacy of Ottoman rule.',
  },
  {
    name: 'Herzegovina highlander',
    region: 'Tomislavgrad (western Herzegovina)',
    image: tomislavgrad,
    imageCredit: 'Unknown author, public domain',
    imagePage: commons('An_old_man_from_Tomislavgrad_(1).jpg'),
    detail: 'A black-and-white photo of an old man from the Duvno plateau near Tomislavgrad, in a wrapped headcloth, white shirt and dark waistcoat. Rural men\'s dress of the highlands combined a turban or cap, a waistcoat and wool trousers, and varied between Catholic, Orthodox and Muslim villages.',
  },
];
