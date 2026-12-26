import type { Dress } from '../../types';
// Photos: Wikimedia Commons, credited on each card
import evzone from './dress/evzone.jpg';
import cretan from './dress/cretan.jpg';
import xanthi from './dress/xanthi.jpg';

const commons = (file: string) => `https://commons.wikimedia.org/wiki/File:${file}`;

export const dress: Dress[] = [
  {
    name: 'Evzone ceremonial uniform',
    region: 'Athens, Presidential Guard',
    image: evzone,
    imageCredit: 'Jebulon, CC0',
    imagePage: commons('Evzone_ceremonial_clothing.jpg'),
    detail: 'The guard at the Tomb of the Unknown Soldier wears the fustanella, a pleated kilt said to have 400 folds for the years of Ottoman rule, with tsarouchia clogs bearing black pompoms and a red fez-like farion cap with a long tassel.',
    wiki: 'https://en.wikipedia.org/wiki/Evzones',
  },
  {
    name: 'Cretan costume',
    region: 'Crete',
    image: cretan,
    imageCredit: 'E. A. Cavaliero, public domain',
    imagePage: commons('Cretan_Costume.JPG'),
    detail: 'Men wear high black boots, baggy vraka breeches in dark blue and a black headscarf with fringes (the sariki); the fringe is worn in mourning for the island’s fallen.',
    wiki: 'https://en.wikipedia.org/wiki/Cretan_Greeks',
  },
  {
    name: 'Women’s costume of Thrace',
    region: 'Xanthi, Thrace',
    image: xanthi,
    imageCredit: 'Filoproodi Enosi Xanthis (FEX) team, CC BY-SA 4.0',
    imagePage: commons('Greek_traditional_women\'s_costume_7.jpg'),
    detail: 'A layered festive dress of embroidered apron, woven sash and coin-decked headdress from the Xanthi area, kept alive by folklore societies for dances and holidays.',
    wiki: 'https://en.wikipedia.org/wiki/Greek_folk_costume',
  },
];
