import type { Culture } from '../../types';
import anuradhapura from './heritage/anuradhapura.jpg';
import polonnaruwa from './heritage/polonnaruwa.jpg';
import sigiriya from './heritage/sigiriya.jpg';
import galle from './heritage/galle.jpg';
import kandy from './heritage/kandy.jpg';
import dambulla from './heritage/dambulla.jpg';

export const heritage: NonNullable<Culture['heritage']> = { total: 8, source: { name: "Wikipedia: List of World Heritage Sites in Sri Lanka", url: "https://en.wikipedia.org/wiki/List_of_World_Heritage_Sites_in_Sri_Lanka" }, sites: [
{ name: "Sacred City of Anuradhapura", place: "North Central Province", inscribed: "1982", image: anuradhapura, imageCredit: 'Philip Nalangan, CC BY 4.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Ruwanwelisaya_Stupa_Anuradhapura.jpg', detail: "Vast domed stupas and monastery ruins of the first great capital.", wiki: "https://en.wikipedia.org/wiki/Anuradhapura" },
{ name: "Ancient City of Polonnaruwa", place: "North Central Province", inscribed: "1982", image: polonnaruwa, imageCredit: 'Simon Frost, CC BY-SA 2.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Polonnaruwa_Vatadage.jpg', detail: "The medieval capital, with temples, palaces and giant stone Buddhas.", wiki: "https://en.wikipedia.org/wiki/Polonnaruwa" },
{ name: "Ancient City of Sigiriya", place: "Central Province", inscribed: "1982", image: sigiriya, imageCredit: 'Bernard Gagnon, CC BY-SA 3.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Sigiriya.jpg', detail: "A palace fortress on top of a sheer rock, with painted maidens and water gardens.", wiki: "https://en.wikipedia.org/wiki/Sigiriya" },
{ name: "Old Town of Galle and its Fortifications", place: "Southern Province", inscribed: "1988", image: galle, imageCredit: 'Rovin Shanila, CC BY-SA 4.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Galle_Fort.jpg', detail: "A walled port built by the Portuguese and Dutch.", wiki: "https://en.wikipedia.org/wiki/Galle_Fort" },
{ name: "Sacred City of Kandy", place: "Central Province", inscribed: "1988", image: kandy, imageCredit: 'Rashod Korala, CC BY-SA 4.0', imagePage: 'https://commons.wikimedia.org/wiki/File:The_Temple_of_Tooth_relic_in_Kandy,_Sri_Lanka_3.jpg', detail: "The last royal capital, home of the Temple of the Tooth.", wiki: "https://en.wikipedia.org/wiki/Temple_of_the_Tooth" },
{ name: "Rangiri Dambulla Cave Temple", place: "Central Province", inscribed: "1991", image: dambulla, imageCredit: 'Lankapic, CC BY 2.5', imagePage: 'https://commons.wikimedia.org/wiki/File:Dambulla-buddhastupa.jpg', detail: "Caves filled with Buddha statues and painted ceilings.", wiki: "https://en.wikipedia.org/wiki/Dambulla_cave_temple" },
] };
