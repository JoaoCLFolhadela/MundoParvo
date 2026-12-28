import type { Dress } from '../../types';
// Photos: Wikimedia Commons, credited on each card
import chapan from './dress/chapan.jpg';
import doppa from './dress/doppa.jpg';
import atlas from './dress/atlas.jpg';

export const dress: Dress[] = [
 { "name": "Chapan", "region": "Across the country", "image": chapan, "imageCredit": 'Ayqironlik, CC BY-SA 4.0', "imagePage": 'https://commons.wikimedia.org/wiki/File:Chapan.jpg', "detail": "A long quilted or striped coat tied with a sash, often given as a gift of honour." },
 { "name": "Doppa skullcap", "region": "Especially Chust, Fergana Valley", "image": doppa, "imageCredit": 'Jasper Lee, CC BY-SA 4.0', "imagePage": 'https://commons.wikimedia.org/wiki/File:Uyghur_doppa_from_%C3%9Cr%C3%BCmqi.jpg', "detail": "A square embroidered cap; the black Chust kind has white pepper-shaped motifs." },
 { "name": "Khan atlas dress", "region": "Margilan, Fergana Valley", "image": atlas, "imageCredit": 'Bunyod Rustamov, CC0', "imagePage": 'https://commons.wikimedia.org/wiki/File:Dress_for_women_of_Uzbekistan.jpg', "detail": "A loose silk dress in flame-like ikat colours, worn by women over trousers." },
];
