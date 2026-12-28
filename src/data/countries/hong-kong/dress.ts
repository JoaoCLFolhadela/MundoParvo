import type { Dress } from '../../types';
// Photos: Wikimedia Commons, credited on each card
import cheongsam from './dress/cheongsam.jpg';
import tangsuit from './dress/tangsuit.jpg';
import hakka from './dress/hakka.jpg';

export const dress: Dress[] = [
{ name: 'Cheongsam', region: 'Citywide', image: cheongsam, imageCredit: 'CREDIT_cheongsam', imagePage: 'PAGE_cheongsam', detail: 'A close-fitting gown with a high collar, daily wear in the mid-20th century and now for weddings, schools and occasions.', wiki: 'https://en.wikipedia.org/wiki/Cheongsam' },
{ name: 'Tang suit', region: 'Citywide', image: tangsuit, imageCredit: 'CREDIT_tangsuit', imagePage: 'PAGE_tangsuit', detail: 'A jacket with a standing collar and knotted buttons, often worn at Lunar New Year.', wiki: 'https://en.wikipedia.org/wiki/Tangzhuang' },
{ name: 'Hakka hat and tunic', region: 'New Territories', image: hakka, imageCredit: 'CREDIT_hakka', imagePage: 'PAGE_hakka', detail: 'Hakka farm women wore dark tunics and a flat straw hat with a black cloth fringe against the sun.', wiki: 'https://en.wikipedia.org/wiki/Hakka_people' },
];
