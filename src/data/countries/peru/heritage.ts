import type { Culture } from '../../types';
// Photos: Wikimedia Commons, credited on each card
import machupicchu from './heritage/machupicchu.jpg';
import cusco from './heritage/cusco.jpg';
import chanchan from './heritage/chanchan.jpg';
import lima from './heritage/lima.jpg';
import nazca from './heritage/nazca.jpg';
import arequipa from './heritage/arequipa.jpg';

export const heritage: NonNullable<Culture['heritage']> = { total: 13, source: { name: 'Wikipedia: List of World Heritage Sites in Peru', url: 'https://en.wikipedia.org/wiki/List_of_World_Heritage_Sites_in_Peru' }, sites: [
{ name: 'Historic Sanctuary of Machu Picchu', place: 'Cusco', inscribed: '1983', image: machupicchu, imageCredit: 'Draceane, CC BY-SA 4.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Machu_Picchu,_2023_(012).jpg', detail: 'An Inca citadel on a ridge between peaks and cloud forest.', wiki: 'https://en.wikipedia.org/wiki/Machu_Picchu' },
{ name: 'City of Cusco', place: 'Cusco', inscribed: '1983', image: cusco, imageCredit: 'tomscoffin, CC BY 2.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Vista_Calle_Suecia.jpg', detail: 'The Inca capital, where Spanish churches stand on Inca walls.', wiki: 'https://en.wikipedia.org/wiki/Cusco' },
{ name: 'Chan Chan Archaeological Zone', place: 'La Libertad', inscribed: '1986', image: chanchan, imageCredit: 'Håkan Svensson, CC BY-SA 3.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Chan_chan_view1.jpg', detail: 'The vast adobe capital of the Chimú kingdom.', wiki: 'https://en.wikipedia.org/wiki/Chan_Chan' },
{ name: 'Historic Centre of Lima', place: 'Lima', inscribed: '1988', image: lima, imageCredit: 'Art DiNo from Lima, Perú, CC BY-SA 2.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Plaza_de_Armas,_Lima.jpg', detail: 'Colonial squares, churches and carved wooden balconies.', wiki: 'https://en.wikipedia.org/wiki/Historic_Centre_of_Lima' },
{ name: 'Nazca and Palpa Lines', place: 'Ica', inscribed: '1994', image: nazca, imageCredit: 'Diego Delso, CC BY-SA 4.0', imagePage: 'https://commons.wikimedia.org/wiki/File:L%C3%ADneas_de_Nazca,_Nazca,_Per%C3%BA,_2015-07-29,_DD_49.JPG', detail: 'Giant figures and lines drawn on the desert floor, best seen from the air.', wiki: 'https://en.wikipedia.org/wiki/Nazca_lines' },
{ name: 'Historic Centre of Arequipa', place: 'Arequipa', inscribed: '2000', image: arequipa, imageCredit: 'Murray Foubister, CC BY-SA 2.0', imagePage: 'https://commons.wikimedia.org/wiki/File:In_Aerquipa_Peru,%E2%80%A6Plaza_de_Armas_(8443293545).jpg', detail: 'A centre built of pale volcanic stone beneath the Misti volcano.', wiki: 'https://en.wikipedia.org/wiki/Arequipa' },
] };
