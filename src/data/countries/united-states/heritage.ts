import type { Culture } from '../../types';
// Photos: Wikimedia Commons, credited on each card
import yellowstone from './heritage/yellowstone.jpg';
import canyon from './heritage/canyon.jpg';
import liberty from './heritage/liberty.jpg';
import independence from './heritage/independence.jpg';
import yosemite from './heritage/yosemite.jpg';
import mesa from './heritage/mesa.jpg';
import everglades from './heritage/everglades.jpg';
import cahokia from './heritage/cahokia.jpg';

export const heritage: NonNullable<Culture['heritage']> = { total: 27, note: 'No yearly visitor counts were checked.', source: { name: 'Wikipedia: List of World Heritage Sites in the United States', url: 'https://en.wikipedia.org/wiki/List_of_World_Heritage_Sites_in_the_United_States' }, sites: [
{ name: 'Yellowstone National Park', place: 'Wyoming, Montana and Idaho', inscribed: '1978', image: yellowstone, imageCredit: 'Carsten Steger, CC BY-SA 4.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Aerial_image_of_Grand_Prismatic_Spring_(view_from_the_south).jpg', detail: 'Geysers, hot springs and wildlife on a vast volcanic plateau; the first US national park.', wiki: 'https://en.wikipedia.org/wiki/Yellowstone_National_Park' },
{ name: 'Grand Canyon National Park', place: 'Arizona', inscribed: '1979', image: canyon, imageCredit: 'Lennart Sikkema, CC BY 3.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Canyon_River_Tree_(165872763).jpeg', detail: 'The Colorado River has cut about 1.6 km deep into layers of rock up to nearly two billion years old.', wiki: 'https://en.wikipedia.org/wiki/Grand_Canyon' },
{ name: 'Statue of Liberty', place: 'New York', inscribed: '1984', image: liberty, imageCredit: 'AskALotl, CC0', imagePage: 'https://commons.wikimedia.org/wiki/File:Front_view_of_Statue_of_Liberty_(cropped).jpg', detail: 'The copper figure given by France, dedicated in 1886, that greeted millions of immigrants.', wiki: 'https://en.wikipedia.org/wiki/Statue_of_Liberty' },
{ name: 'Independence Hall', place: 'Philadelphia, Pennsylvania', inscribed: '1979', image: independence, imageCredit: 'Rdsmith4, CC BY-SA 2.5', imagePage: 'https://commons.wikimedia.org/wiki/File:Independence_Hall.jpg', detail: 'Where the Declaration of Independence was adopted and the Constitution was drafted.', wiki: 'https://en.wikipedia.org/wiki/Independence_Hall' },
{ name: 'Yosemite National Park', place: 'California', inscribed: '1984', image: yosemite, imageCredit: 'Der Wolf im Wald, CC BY-SA 3.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Half_Dome_with_Eastern_Yosemite_Valley_(50MP).jpg', detail: 'Granite cliffs such as El Capitan, high waterfalls and giant sequoias.', wiki: 'https://en.wikipedia.org/wiki/Yosemite_National_Park' },
{ name: 'Mesa Verde National Park', place: 'Colorado', inscribed: '1978', image: mesa, imageCredit: 'Tobi 87, CC BY-SA 3.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Cliff_Palace-Colorado-Mesa_Verde_NP.jpg', detail: 'Cliff dwellings built by Ancestral Pueblo people, mostly in the 1200s.', wiki: 'https://en.wikipedia.org/wiki/Mesa_Verde_National_Park' },
{ name: 'Everglades National Park', place: 'Florida', inscribed: '1979', image: everglades, imageCredit: 'Everglades National Park (NPS, G. Gardner), Public domain', imagePage: 'https://commons.wikimedia.org/wiki/File:Sunset_over_the_River_of_Grass,_NPSphoto,_G.Gardner_(9255157507).jpg', detail: 'Subtropical wetland with alligators, manatees and wading birds.', wiki: 'https://en.wikipedia.org/wiki/Everglades_National_Park' },
{ name: 'Cahokia Mounds', place: 'Illinois', inscribed: '1982', image: cahokia, imageCredit: 'US Department of Transportation, via National Archives, Public domain', imagePage: 'https://commons.wikimedia.org/wiki/File:Great_River_Road_-_An_Aerial_View_of_Monks_Mound_-_NARA_-_7718947.jpg', detail: 'Earth mounds of the largest ancient city north of Mexico; Monks Mound is the biggest.', wiki: 'https://en.wikipedia.org/wiki/Cahokia' },
] };
