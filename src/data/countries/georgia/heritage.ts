import type { Culture } from '../../types';
// Photos: Wikimedia Commons, credited on each card
import mtskheta from './heritage/mtskheta.jpg';
import gelati from './heritage/gelati.jpg';
import svaneti from './heritage/svaneti.jpg';
import colchic from './heritage/colchic.jpg';
import vardzia from './heritage/vardzia.jpg';
import uplistsikhe from './heritage/uplistsikhe.jpg';

export const heritage: NonNullable<Culture['heritage']> = { total: 4, source: { name: 'Wikipedia: List of World Heritage Sites in Georgia', url: 'https://en.wikipedia.org/wiki/List_of_World_Heritage_Sites_in_Georgia' }, sites: [
{ name: 'Historical Monuments of Mtskheta', place: 'Mtskheta', inscribed: '1994', image: mtskheta, imageCredit: 'Alexxx1979, CC BY-SA 4.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Georgia_Jvari_monastery_IMG_9345_2070.jpg', detail: 'Churches of the old capital, including Jvari and Svetitskhoveli.', wiki: 'https://en.wikipedia.org/wiki/Historical_Monuments_of_Mtskheta' },
{ name: 'Gelati Monastery', place: 'Imereti', inscribed: '1994', image: gelati, imageCredit: 'ilan molcho from israel, CC BY 2.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Gelati_Monastery,_Georgia,_Sept._2007-2.jpg', detail: 'A royal monastery and academy of the 12th century, rich in mosaics and wall paintings.', wiki: 'https://en.wikipedia.org/wiki/Gelati_Monastery' },
{ name: 'Upper Svaneti', place: 'Svaneti', inscribed: '1996', image: svaneti, imageCredit: 'Jaba1977, CC BY-SA 4.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Village_Chazhashi.jpg', detail: 'Mountain villages with medieval defence towers.', wiki: 'https://en.wikipedia.org/wiki/Svaneti' },
{ name: 'Colchic Rainforests and Wetlands', place: 'Black Sea coast', inscribed: '2021', image: colchic, imageCredit: 'Paata vardanashvili, CC BY-SA 4.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Kolkheti_National_Park,_Western_Georgia,_Sept._2017.jpg', detail: 'Warm, wet forests and peat bogs full of rare species.', wiki: 'https://en.wikipedia.org/wiki/Colchic_Rainforests_and_Wetlands' },
{ name: 'Vardzia', place: 'Samtskhe-Javakheti', inscribed: 'Tentative list', image: vardzia, imageCredit: 'Levan Gokadze , uploader Giorgi Balakhadze, CC BY-SA 2.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Vardzia,_Georgia.jpg', detail: 'A monastery of caves cut into a cliff above the Mtkvari.', wiki: 'https://en.wikipedia.org/wiki/Vardzia' },
{ name: 'Uplistsikhe', place: 'Shida Kartli', inscribed: 'Tentative list', image: uplistsikhe, imageCredit: 'Dudva, CC BY-SA 4.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Uplistsikhe_cave_city.jpg', detail: 'An ancient town carved from rock.', wiki: 'https://en.wikipedia.org/wiki/Uplistsikhe' },
] };
