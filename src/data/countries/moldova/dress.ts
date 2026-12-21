import type { Dress } from '../../types';
// Photos: Wikimedia Commons, credited on each card
import festiveIe from './dress/festive-ie.jpg';
import headscarf from './dress/headscarf.jpg';
import plaidSkirt from './dress/plaid-skirt.jpg';
import man from './dress/man.jpg';
import gagauz from './dress/gagauz.jpg';

const commons = (file: string) => `https://commons.wikimedia.org/wiki/File:${file}`;

export const dress: Dress[] = [
  {
    name: 'Embroidered blouse and skirt',
    region: 'Central Moldova',
    image: festiveIe,
    imageCredit: 'Ion Chibzii, CC BY-SA 2.0, via Wikimedia Commons',
    imagePage: commons('Moldavian_national_costume_-_2_(1983)._(40547604923).jpg'),
    detail: 'A white linen or cotton blouse (ie) embroidered on the shoulders and sleeves, worn with a dark skirt embroidered with flowers and a belt. The ie is also the subject of a joint Romanian-Moldovan UNESCO listing for 2022. This photograph from 1983 shows a young woman beside a decorated village house.',
    wiki: 'https://en.wikipedia.org/wiki/Romanian_blouse',
  },
  {
    name: 'Festive costume with headscarf',
    region: 'Moldovan villages',
    image: headscarf,
    imageCredit: 'Ion Chibzii, CC BY-SA 2.0, via Wikimedia Commons',
    imagePage: commons('Moldavian_national_costume_-_4_(1983)._(40555112263).jpg'),
    detail: 'The woman’s costume for church and feasts: an embroidered ie, a woven apron or belt, and a fine white headscarf, here on the porch of a house with painted columns. Embroidery patterns differ from village to village.',
  },
  {
    name: 'Woven plaid skirt',
    region: 'Everyday dress, countryside',
    image: plaidSkirt,
    imageCredit: 'Ion Chibzii, CC BY-SA 2.0, via Wikimedia Commons',
    imagePage: commons('Moldavian_national_costume_-_3_(1983)._(46598155325).jpg'),
    detail: 'Women wove their own cloth: a wool wrap skirt in checks, a linen blouse and a headscarf were everyday wear, and the loom stood in the yard. Weaving carpets and towels was a skill passed from mother to daughter.',
  },
  {
    name: 'Man’s sheepskin coat and cap',
    region: 'Moldovan hills',
    image: man,
    imageCredit: 'Ion Chibzii, CC BY-SA 2.0, via Wikimedia Commons',
    imagePage: commons('Moldavian_national_costume_-_9_(1983)._(46619180005).jpg'),
    detail: 'A felt or wool coat, a tall black sheepskin cap (căciulă), loose white trousers and boots for winter; the cap and a white shirt with a sash are still worn by folk groups and at weddings.',
  },
  {
    name: 'Gagauz costume',
    region: 'Gagauzia, southern Moldova',
    image: gagauz,
    imageCredit: 'Danyalov, public domain, via Wikimedia Commons',
    imagePage: commons('Gagauz-children.jpg'),
    detail: 'The Gagauz, Orthodox Turkic-speaking people of the south, wear bright red and black waistcoats, embroidered sashes and head cloths at their festivals, such as Hederlez in May. Here dancers in costume at a village gathering greet elders.',
    wiki: 'https://en.wikipedia.org/wiki/Gagauz_people',
  },
];
