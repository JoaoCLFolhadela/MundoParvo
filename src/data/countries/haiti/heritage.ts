import type { Culture } from '../../types';
// Photos: Wikimedia Commons, credited on each card
import citadelle from './heritage/citadelle.jpg';
import jacmel from './heritage/jacmel.jpg';
import matheux from './heritage/matheux.jpg';
import bassinbleu from './heritage/bassinbleu.jpg';
import sautdeau from './heritage/sautdeau.jpg';
import lavisite from './heritage/lavisite.jpg';

export const heritage: NonNullable<Culture['heritage']> = { total: 1, note: 'Haiti has one World Heritage site. The other cards are places on its waiting list or well-known landscapes.', source: { name: 'Wikipedia: List of World Heritage Sites in Haiti', url: 'https://en.wikipedia.org/wiki/List_of_World_Heritage_Sites_in_Haiti' }, sites: [
{ name: 'Citadel, Sans Souci, Ramiers', place: 'Nord', inscribed: '1982', image: citadelle, imageCredit: 'CREDIT_citadelle', imagePage: 'PAGE_citadelle', detail: 'A vast mountain fortress and royal palace built soon after independence.', wiki: 'https://en.wikipedia.org/wiki/Citadelle_Laferri%C3%A8re' },
{ name: 'Historic Centre of Jacmel', place: 'Sud-Est', inscribed: 'Not inscribed', image: jacmel, imageCredit: 'CREDIT_jacmel', imagePage: 'PAGE_jacmel', detail: 'A port town of 19th-century houses with iron balconies.', wiki: 'https://en.wikipedia.org/wiki/Jacmel' },
{ name: 'Matheux Coffee and Freedom Trail', place: 'Ouest and Artibonite', inscribed: 'Not inscribed', image: matheux, imageCredit: 'CREDIT_matheux', imagePage: 'PAGE_matheux', detail: 'Old coffee estates in the hills, linked to slavery and the fight for freedom.', wiki: 'https://en.wikipedia.org/wiki/Cha%C3%AEne_des_Matheux' },
{ name: 'Bassin-Bleu', place: 'Sud-Est', inscribed: 'Not inscribed', image: bassinbleu, imageCredit: 'CREDIT_bassinbleu', imagePage: 'PAGE_bassinbleu', detail: 'Three deep blue pools joined by waterfalls.', wiki: 'https://en.wikipedia.org/wiki/Bassin-Bleu' },
{ name: 'Saut-d’Eau', place: 'Centre', inscribed: 'Not inscribed', image: sautdeau, imageCredit: 'CREDIT_sautdeau', imagePage: 'PAGE_sautdeau', detail: 'A waterfall that draws Catholic and Vodou pilgrims each July.', wiki: 'https://en.wikipedia.org/wiki/Saut-d%27Eau' },
{ name: 'La Visite National Park', place: 'Ouest and Sud-Est', inscribed: 'Not inscribed', image: lavisite, imageCredit: 'CREDIT_lavisite', imagePage: 'PAGE_lavisite', detail: 'Mountain pine forest, a refuge for rare birds.', wiki: 'https://en.wikipedia.org/wiki/La_Visite_National_Park' },
] };
