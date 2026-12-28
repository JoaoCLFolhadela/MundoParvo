import type { Culture } from '../../types';
// Photos: Wikimedia Commons, credited on each card
import gebelbarkal from './heritage/gebelbarkal.jpg';
import meroe from './heritage/meroe.jpg';
import sanganeb from './heritage/sanganeb.jpg';
import suakin from './heritage/suakin.jpg';
import kerma from './heritage/kerma.jpg';
import olddongola from './heritage/olddongola.jpg';

export const heritage: NonNullable<Culture['heritage']> = { total: 3, note: 'Sudan has three World Heritage sites. The other cards are places on the national tentative list (marked "Tentative list").', source: {"name": "Wikipedia: List of World Heritage Sites in Sudan", "url": "https://en.wikipedia.org/wiki/List_of_World_Heritage_Sites_in_Sudan"}, sites: [
{ name: "Gebel Barkal and the Napatan Region", place: "Northern State", inscribed: "2003", image: gebelbarkal, imageCredit: 'LassiHU, CC BY-SA 4.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Gebel_Barkal.jpg', detail: "A sacred flat-topped mountain with temples and pyramids of the Kingdom of Kush.", wiki: 'https://en.wikipedia.org/wiki/Jebel_Barkal' },
{ name: "Island of Meroe", place: "River Nile State", inscribed: "2011", image: meroe, imageCredit: 'Fabrizio Demartis, CC BY-SA 2.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Sudan_Meroe_Pyramids_30sep2005_10.jpg', detail: "The royal city of Kush and its many steep pyramids.", wiki: 'https://en.wikipedia.org/wiki/Mero%C3%AB' },
{ name: "Sanganeb and Dungonab Bay marine parks", place: "Red Sea State", inscribed: "2016", image: sanganeb, frame: 'top', imageCredit: '', imagePage: '', detail: "A coral atoll and a bay sheltering dugongs, sharks and turtles.", wiki: 'https://en.wikipedia.org/wiki/Dungonab_Bay' },
{ name: "Suakin", place: "Red Sea State", inscribed: "Tentative list", image: suakin, imageCredit: 'Bertramz, CC BY 3.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Suakin,el-Geyf_mosque.jpg', detail: "An old island port with houses and mosques built of coral stone.", wiki: 'https://en.wikipedia.org/wiki/Suakin' },
{ name: "Kerma", place: "Northern State", inscribed: "Tentative list", image: kerma, imageCredit: 'Lassi, CC BY-SA 4.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Kerma_city.JPG', detail: "Remains of an early Nubian capital, with a huge mud-brick temple.", wiki: 'https://en.wikipedia.org/wiki/Kerma' },
{ name: "Old Dongola", place: "Northern State", inscribed: "Tentative list", image: olddongola, imageCredit: 'Lucio A, CC BY-SA 3.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Church_of_the_Granite_Columns_2007-10-03_01.jpg', detail: "Capital of the Christian kingdom of Makuria, with churches and wall paintings.", wiki: 'https://en.wikipedia.org/wiki/Old_Dongola' },
] };
