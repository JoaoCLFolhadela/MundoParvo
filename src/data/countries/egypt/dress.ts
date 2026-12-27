import type { Dress } from '../../types';
// Photos: Wikimedia Commons, credited on each card
import galabeya from './dress/galabeya.jpg';
import siwa from './dress/siwa.jpg';
import bedouin from './dress/bedouin.jpg';

export const dress: Dress[] = [
{ name: 'Galabeya', region: 'The Nile valley', image: galabeya, imageCredit: 'عبدالرحمن, CC0', imagePage: 'https://commons.wikimedia.org/wiki/File:Egyptian_galabeya.jpg', detail: 'A long loose robe worn by men and women, plain for work and finer for feasts.', wiki: 'https://en.wikipedia.org/wiki/Jellabiya' },
{ name: 'Siwan dress', region: 'Siwa Oasis', image: siwa, imageCredit: 'Annie Dumont, CC BY-SA 4.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Traditional_clothes,_Siwa.jpg', detail: 'Wide robes stitched with bright threads that fan out like sun rays, worn with silver jewellery.', wiki: 'https://en.wikipedia.org/wiki/Siwa_Oasis' },
{ name: 'Bedouin dress', region: 'Sinai', image: bedouin, imageCredit: 'dalbera from Paris, France, CC BY 2.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Niqab_dune_b%C3%A9douine_du_Sina%C3%AF_(lOrient_des_femmes,_mus%C3%A9e_du_quai_Branly)_(5439036221).jpg', detail: 'Black robes with rich cross-stitch and face veils hung with coins.', wiki: 'https://en.wikipedia.org/wiki/Bedouin' },
];
