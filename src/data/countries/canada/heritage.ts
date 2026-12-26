import type { Culture } from '../../types';
// Photos: Wikimedia Commons, credited on each card
import quebec from './heritage/quebec.jpg';
import rockies from './heritage/rockies.jpg';
import lunenburg from './heritage/lunenburg.jpg';
import nahanni from './heritage/nahanni.jpg';
import meadows from './heritage/meadows.jpg';
import dinosaur from './heritage/dinosaur.jpg';
import grosmorne from './heritage/grosmorne.jpg';
import buffalo from './heritage/buffalo.jpg';

export const heritage: NonNullable<Culture['heritage']> = { total: 22, source: { name: 'Wikipedia: List of World Heritage Sites in Canada', url: 'https://en.wikipedia.org/wiki/List_of_World_Heritage_Sites_in_Canada' }, sites: [
{ name: 'Historic District of Old Québec', place: 'Quebec City', inscribed: '1985', image: quebec, imageCredit: 'Xavier Fournier-Blais, CC BY-SA 4.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Le_tourisme_dans_le_vieux_Qu%C3%A9bec.jpg', detail: 'The only walled city north of Mexico still standing, with the Château Frontenac above the St Lawrence.', wiki: 'https://en.wikipedia.org/wiki/Old_Quebec' },
{ name: 'Canadian Rocky Mountain Parks', place: 'Alberta and British Columbia', inscribed: '1984', image: rockies, imageCredit: 'Gorgo, Public domain', imagePage: 'https://commons.wikimedia.org/wiki/File:Moraine_Lake_17092005.jpg', detail: 'Peaks, glaciers and lakes in Banff, Jasper and neighbouring parks. The photo shows Moraine Lake.', wiki: 'https://en.wikipedia.org/wiki/Canadian_Rocky_Mountain_Parks_World_Heritage_Site', visitors: { count: 4558171, year: '2025-26', confidence: 'official', covers: 'Banff National Park', source: { name: 'Parks Canada, via Camper Champ', url: 'https://camperchamp.com/canada/banff-national-park-tourism-statistics/' } } },
{ name: 'Old Town Lunenburg', place: 'Nova Scotia', inscribed: '1995', image: lunenburg, imageCredit: 'Jvienneau, CC BY-SA 3.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Lunenburg_Aerial.jpg', detail: 'A brightly painted fishing port that keeps its planned colonial layout of the 1750s.', wiki: 'https://en.wikipedia.org/wiki/Old_Town_Lunenburg' },
{ name: 'Nahanni National Park', place: 'Northwest Territories', inscribed: '1978', image: nahanni, imageCredit: 'Paul Gierszewski (Gierszep), Public domain', imagePage: 'https://commons.wikimedia.org/wiki/File:Nahanni_-VirginiaFalls2.jpg', detail: 'Deep river canyons and a waterfall about twice the height of Niagara.', wiki: 'https://en.wikipedia.org/wiki/Nahanni_National_Park_Reserve' },
{ name: 'L’Anse aux Meadows', place: 'Newfoundland', inscribed: '1978', image: meadows, imageCredit: 'Dylan Kereluk from White Rock, Canada, CC BY 2.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Authentic_Viking_recreation.jpg', detail: 'Remains of a Norse settlement from around the year 1000, the first known European presence in the Americas outside Greenland.', wiki: 'https://en.wikipedia.org/wiki/L%27Anse_aux_Meadows' },
{ name: 'Dinosaur Provincial Park', place: 'Alberta', inscribed: '1979', image: dinosaur, imageCredit: 'Aacounthingy, CC BY-SA 4.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Rock_formations_in_Dinosaur_Provincial_Park_near_an_Albertan_river_-_July_2014.jpg', detail: 'Badlands rich in dinosaur fossils about 75 million years old.', wiki: 'https://en.wikipedia.org/wiki/Dinosaur_Provincial_Park' },
{ name: 'Gros Morne National Park', place: 'Newfoundland', inscribed: '1987', image: grosmorne, imageCredit: 'Adavyd, CC BY-SA 4.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Western_Brook_Pond_Newfoundland_Canada_DSC_6405.jpg', detail: 'Fjords and bare mantle rock that helped prove how continents drift.', wiki: 'https://en.wikipedia.org/wiki/Gros_Morne_National_Park' },
{ name: 'Head-Smashed-In Buffalo Jump', place: 'Alberta', inscribed: '1981', image: buffalo, imageCredit: 'Ken Thomas, Public domain', imagePage: 'https://commons.wikimedia.org/wiki/File:Head-Smashed-In_Buffalo_Jump-27527-2.jpg', detail: 'A cliff where Plains peoples drove bison for thousands of years.', wiki: 'https://en.wikipedia.org/wiki/Head-Smashed-In_Buffalo_Jump' },
] };
