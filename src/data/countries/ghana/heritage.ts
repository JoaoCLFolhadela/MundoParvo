import type { Culture } from '../../types';
// Photos: Wikimedia Commons, credited on each card
import forts from './heritage/forts.jpg';
import asante from './heritage/asante.jpg';
import kakum from './heritage/kakum.jpg';
import mole from './heritage/mole.jpg';
import larabanga from './heritage/larabanga.jpg';
import nzulezu from './heritage/nzulezu.jpg';

export const heritage: NonNullable<Culture['heritage']> = { total: 2, note: 'Ghana has two World Heritage sites. The other cards are well-known places that are not inscribed.', source: { name: 'UNESCO World Heritage Centre', url: 'https://whc.unesco.org/en/statesparties/gh' }, sites: [
{ name: 'Forts and Castles of Ghana', place: 'Volta, Greater Accra, Central and Western regions', inscribed: '1979', image: forts, imageCredit: 'Rjruiziii, CC BY-SA 3.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Cape_Coast_Castle,_Cape_Coast,_Ghana.JPG', detail: 'A chain of European trading forts, later used to hold enslaved people before the Atlantic crossing.', wiki: 'https://en.wikipedia.org/wiki/Forts_and_castles_of_Ghana' },
{ name: 'Asante Traditional Buildings', place: 'Near Kumasi', inscribed: '1980', image: asante, imageCredit: 'Thomas Edward Bowdich, Public domain', imagePage: 'https://commons.wikimedia.org/wiki/File:Ashant_architecture.jpg', detail: 'The last shrine houses of the Asante kingdom, with clay walls, carved reliefs and thatch.', wiki: 'https://en.wikipedia.org/wiki/Asante_Traditional_Buildings' },
{ name: 'Kakum National Park', place: 'Central Region', inscribed: 'Not inscribed', image: kakum, imageCredit: 'Original uploader was Chiappinik at it.wikipedia, CC BY 2.5 it', imagePage: 'https://commons.wikimedia.org/wiki/File:Kakum.jpg', detail: 'Rainforest with a rope walkway among the treetops.', wiki: 'https://en.wikipedia.org/wiki/Kakum_National_Park' },
{ name: 'Mole National Park', place: 'Savannah Region', inscribed: 'Not inscribed', image: mole, imageCredit: 'Stig Nygaard, CC BY 2.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Elefant_Ghana.jpg', detail: 'The largest park in the country, known for its elephants.', wiki: 'https://en.wikipedia.org/wiki/Mole_National_Park' },
{ name: 'Larabanga Mosque', place: 'Savannah Region', inscribed: 'Not inscribed', image: larabanga, imageCredit: 'Sathyan Velumani, CC BY-SA 3.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Larabanga_Mosque_Ghana.jpg', detail: 'A small white mosque of mud and timber, among the oldest in West Africa.', wiki: 'https://en.wikipedia.org/wiki/Larabanga_Mosque' },
{ name: 'Nzulezo stilt village', place: 'Western Region', inscribed: 'Not inscribed', image: nzulezu, imageCredit: 'The original uploader was Chiappinik at Italian Wikipedia ., CC BY 2.5 it', imagePage: 'https://commons.wikimedia.org/wiki/File:Nzulezo1.jpg', detail: 'A village built on stilts over a lagoon, reached by canoe.', wiki: 'https://en.wikipedia.org/wiki/Nzulezo' },
] };
