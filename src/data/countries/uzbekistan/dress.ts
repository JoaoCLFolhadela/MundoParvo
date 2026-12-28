import type { Dress } from '../../types';
// Photos: Wikimedia Commons, credited on each card
import chapan from './dress/chapan.jpg';
import doppa from './dress/doppa.jpg';
import atlas from './dress/atlas.jpg';

export const dress: Dress[] = [
 { "name": "Chapan", "region": "Across the country", "image": chapan, "imageCredit": "CREDIT_chapan", "imagePage": "PAGE_chapan", "detail": "A long quilted or striped coat tied with a sash, often given as a gift of honour." },
 { "name": "Doppa skullcap", "region": "Especially Chust, Fergana Valley", "image": doppa, "imageCredit": "CREDIT_doppa", "imagePage": "PAGE_doppa", "detail": "A square embroidered cap; the black Chust kind has white pepper-shaped motifs." },
 { "name": "Khan atlas dress", "region": "Margilan, Fergana Valley", "image": atlas, "imageCredit": "CREDIT_atlas", "imagePage": "PAGE_atlas", "detail": "A loose silk dress in flame-like ikat colours, worn by women over trousers." },
];
