import type { Dress } from '../../types';
// Photos: Wikimedia Commons, credited on each card
import khalaqa from './dress/khalaqa.jpg';
import shemagh from './dress/shemagh.jpg';
import madraqa from './dress/madraqa.jpg';

export const dress: Dress[] = [
{ name: 'Khalaqa of As-Salt', region: 'As-Salt and the Balqa', image: khalaqa, imageCredit: 'CREDIT_khalaqa', imagePage: 'PAGE_khalaqa', detail: 'A dark dress far longer than its wearer, folded up and belted into layers.' },
{ name: 'Red shemagh and agal', region: 'Across the country', image: shemagh, imageCredit: 'CREDIT_shemagh', imagePage: 'PAGE_shemagh', detail: 'The red-and-white headcloth held by a black cord, a national emblem.' },
{ name: 'Madraqa', region: 'Bedouin and village communities', image: madraqa, imageCredit: 'CREDIT_madraqa', imagePage: 'PAGE_madraqa', detail: 'A long, often black dress with bright embroidery.' },
];
