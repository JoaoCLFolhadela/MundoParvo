import type { Dress } from '../../types';
// Photos: Wikimedia Commons, credited on each card
import galabeya from './dress/galabeya.jpg';
import siwa from './dress/siwa.jpg';
import bedouin from './dress/bedouin.jpg';

export const dress: Dress[] = [
{ name: 'Galabeya', region: 'The Nile valley', image: galabeya, imageCredit: 'CREDIT_galabeya', imagePage: 'PAGE_galabeya', detail: 'A long loose robe worn by men and women, plain for work and finer for feasts.', wiki: 'https://en.wikipedia.org/wiki/Jellabiya' },
{ name: 'Siwan dress', region: 'Siwa Oasis', image: siwa, imageCredit: 'CREDIT_siwa', imagePage: 'PAGE_siwa', detail: 'Wide robes stitched with bright threads that fan out like sun rays, worn with silver jewellery.', wiki: 'https://en.wikipedia.org/wiki/Siwa_Oasis' },
{ name: 'Bedouin dress', region: 'Sinai', image: bedouin, imageCredit: 'CREDIT_bedouin', imagePage: 'PAGE_bedouin', detail: 'Black robes with rich cross-stitch and face veils hung with coins.', wiki: 'https://en.wikipedia.org/wiki/Bedouin' },
];
