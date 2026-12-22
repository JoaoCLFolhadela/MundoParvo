import type { Dress } from '../../types';
// Photos: Wikimedia Commons, credited on each card
import kurent from './dress/kurent.jpg';
import kranj from './dress/kranj.jpg';
import gorenjska1830 from './dress/gorenjska1830.jpg';
import clogdance from './dress/clogdance.jpg';
import bojanci from './dress/bojanci.jpg';

const commons = (file: string) => `https://commons.wikimedia.org/wiki/File:${file}`;

export const dress: Dress[] = [
  {
    name: 'Kurent',
    region: 'Ptuj, Styria',
    image: kurent,
    imageCredit: 'Andrejj, CC BY-SA 3.0',
    imagePage: commons('Kurenti_na_Ptuju.jpg'),
    detail: 'At Kurentovanje, the Ptuj carnival before Lent, men in sheepskin suits with cowbells at the belt, a long red tongue and a horned mask crowned with feathers and ribbons jump through the villages to drive out winter. The kurent is on UNESCO’s intangible heritage list.',
    wiki: 'https://en.wikipedia.org/wiki/Kurent',
  },
  {
    name: 'Gorenjska costume, 1920s',
    region: 'Upper Carniola',
    image: kranj,
    imageCredit: 'Fran Vesel, public domain',
    imagePage: commons('Gorenjska_narodna_noša_1920-a.jpg'),
    detail: 'The best-known Slovene festive costume: a dark bodice and full skirt with a silk apron, white linen blouse and a white headcloth for women, and a waistcoat, breeches and hat for men. This is a 1920s drawing by the ethnographer Fran Vesel, who recorded the regional costumes.',
    wiki: 'https://en.wikipedia.org/wiki/Slovenian_national_costume',
  },
  {
    name: 'Gorenjska festive dress, 1830s',
    region: 'Upper Carniola',
    image: gorenjska1830,
    imageCredit: 'Fran Vesel, public domain',
    imagePage: commons('Gorenjska_pražnja_noša_za_svečane_prilike_iz_1830-ih.jpg'),
    detail: 'A reconstruction drawing of the festive costume worn in the 1830s, before the Biedermeier style flattened regional dress: richly decorated bodice, gathered skirt and a headdress, the earlier layer of the costume still shown at parades.',
    wiki: 'https://en.wikipedia.org/wiki/Slovenian_national_costume',
  },
  {
    name: 'Folk dance costume',
    region: 'Slovenia',
    image: clogdance,
    imageCredit: 'annemarie vanloenen, CC BY-SA 2.0',
    imagePage: commons('Slovenian_clogdance_in_traditonal_costumes.jpg'),
    detail: 'Folk dance groups wear the regional festive costume for clog dances and village dances at festivals and abroad. The costumes differ by region, with hats, embroidered vests and aprons, and are kept up mostly by amateur groups.',
    wiki: 'https://en.wikipedia.org/wiki/Slovenian_national_costume',
  },
  {
    name: 'Bela krajina costume',
    region: 'Bela krajina',
    image: bojanci,
    imageCredit: 'Unknown author, 1908, public domain',
    imagePage: 'https://commons.wikimedia.org/wiki/File:Bojanci_in_Bojanke_1908.jpg',
    detail: 'A historical photograph of villagers in the costume of the south-east: white linen with red and black embroidery, dark woven aprons and white headcloths. It is among the most colourful and archaic costumes in Slovenia.',
    wiki: 'https://en.wikipedia.org/wiki/Bela_krajina',
  },
];
