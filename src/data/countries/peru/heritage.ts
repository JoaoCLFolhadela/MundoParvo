import type { Culture } from '../../types';
// Photos: Wikimedia Commons, credited on each card
import machupicchu from './heritage/machupicchu.jpg';
import cusco from './heritage/cusco.jpg';
import chanchan from './heritage/chanchan.jpg';
import lima from './heritage/lima.jpg';
import nazca from './heritage/nazca.jpg';
import arequipa from './heritage/arequipa.jpg';

export const heritage: NonNullable<Culture['heritage']> = { total: 13, source: { name: 'Wikipedia: List of World Heritage Sites in Peru', url: 'https://en.wikipedia.org/wiki/List_of_World_Heritage_Sites_in_Peru' }, sites: [
{ name: 'Historic Sanctuary of Machu Picchu', place: 'Cusco', inscribed: '1983', image: machupicchu, imageCredit: 'CREDIT_machupicchu', imagePage: 'PAGE_machupicchu', detail: 'An Inca citadel on a ridge between peaks and cloud forest.', wiki: 'https://en.wikipedia.org/wiki/Machu_Picchu' },
{ name: 'City of Cusco', place: 'Cusco', inscribed: '1983', image: cusco, imageCredit: 'CREDIT_cusco', imagePage: 'PAGE_cusco', detail: 'The Inca capital, where Spanish churches stand on Inca walls.', wiki: 'https://en.wikipedia.org/wiki/Cusco' },
{ name: 'Chan Chan Archaeological Zone', place: 'La Libertad', inscribed: '1986', image: chanchan, imageCredit: 'CREDIT_chanchan', imagePage: 'PAGE_chanchan', detail: 'The vast adobe capital of the Chimú kingdom.', wiki: 'https://en.wikipedia.org/wiki/Chan_Chan' },
{ name: 'Historic Centre of Lima', place: 'Lima', inscribed: '1988', image: lima, imageCredit: 'CREDIT_lima', imagePage: 'PAGE_lima', detail: 'Colonial squares, churches and carved wooden balconies.', wiki: 'https://en.wikipedia.org/wiki/Historic_Centre_of_Lima' },
{ name: 'Nazca and Palpa Lines', place: 'Ica', inscribed: '1994', image: nazca, imageCredit: 'CREDIT_nazca', imagePage: 'PAGE_nazca', detail: 'Giant figures and lines drawn on the desert floor, best seen from the air.', wiki: 'https://en.wikipedia.org/wiki/Nazca_lines' },
{ name: 'Historic Centre of Arequipa', place: 'Arequipa', inscribed: '2000', image: arequipa, imageCredit: 'CREDIT_arequipa', imagePage: 'PAGE_arequipa', detail: 'A centre built of pale volcanic stone beneath the Misti volcano.', wiki: 'https://en.wikipedia.org/wiki/Arequipa' },
] };
