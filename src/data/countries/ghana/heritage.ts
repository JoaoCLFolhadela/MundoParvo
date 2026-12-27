import type { Culture } from '../../types';
// Photos: Wikimedia Commons, credited on each card
import forts from './heritage/forts.jpg';
import asante from './heritage/asante.jpg';
import kakum from './heritage/kakum.jpg';
import mole from './heritage/mole.jpg';
import larabanga from './heritage/larabanga.jpg';
import nzulezu from './heritage/nzulezu.jpg';

export const heritage: NonNullable<Culture['heritage']> = { total: 2, note: 'Ghana has two World Heritage sites. The other cards are well-known places that are not inscribed.', source: { name: 'UNESCO World Heritage Centre', url: 'https://whc.unesco.org/en/statesparties/gh' }, sites: [
{ name: 'Forts and Castles of Ghana', place: 'Volta, Greater Accra, Central and Western regions', inscribed: '1979', image: forts, imageCredit: 'CREDIT_forts', imagePage: 'PAGE_forts', detail: 'A chain of European trading forts, later used to hold enslaved people before the Atlantic crossing.', wiki: 'https://en.wikipedia.org/wiki/Forts_and_castles_of_Ghana' },
{ name: 'Asante Traditional Buildings', place: 'Near Kumasi', inscribed: '1980', image: asante, imageCredit: 'CREDIT_asante', imagePage: 'PAGE_asante', detail: 'The last shrine houses of the Asante kingdom, with clay walls, carved reliefs and thatch.', wiki: 'https://en.wikipedia.org/wiki/Asante_Traditional_Buildings' },
{ name: 'Kakum National Park', place: 'Central Region', inscribed: 'Not inscribed', image: kakum, imageCredit: 'CREDIT_kakum', imagePage: 'PAGE_kakum', detail: 'Rainforest with a rope walkway among the treetops.', wiki: 'https://en.wikipedia.org/wiki/Kakum_National_Park' },
{ name: 'Mole National Park', place: 'Savannah Region', inscribed: 'Not inscribed', image: mole, imageCredit: 'CREDIT_mole', imagePage: 'PAGE_mole', detail: 'The largest park in the country, known for its elephants.', wiki: 'https://en.wikipedia.org/wiki/Mole_National_Park' },
{ name: 'Larabanga Mosque', place: 'Savannah Region', inscribed: 'Not inscribed', image: larabanga, imageCredit: 'CREDIT_larabanga', imagePage: 'PAGE_larabanga', detail: 'A small white mosque of mud and timber, among the oldest in West Africa.', wiki: 'https://en.wikipedia.org/wiki/Larabanga_Mosque' },
{ name: 'Nzulezo stilt village', place: 'Western Region', inscribed: 'Not inscribed', image: nzulezu, imageCredit: 'CREDIT_nzulezu', imagePage: 'PAGE_nzulezu', detail: 'A village built on stilts over a lagoon, reached by canoe.', wiki: 'https://en.wikipedia.org/wiki/Nzulezo' },
] };
