import type { Culture } from '../../types';
// Photos: Wikimedia Commons, credited on each card
import bagan from './heritage/bagan.jpg';
import pyu from './heritage/pyu.jpg';
import shwedagon from './heritage/shwedagon.jpg';
import mrauku from './heritage/mrauku.jpg';
import inle from './heritage/inle.jpg';
import goldenrock from './heritage/goldenrock.jpg';

export const heritage: NonNullable<Culture['heritage']> = { total: 2, note: 'Myanmar has two World Heritage sites, Bagan and the Pyu cities. The other cards are well-known places that are not inscribed.', source: { name: 'Wikipedia: List of World Heritage Sites in Myanmar', url: 'https://en.wikipedia.org/wiki/List_of_World_Heritage_Sites_in_Myanmar' }, sites: [
{ name: "Bagan", place: "Mandalay Region", inscribed: "2019", image: bagan, imageCredit: 'Nicholas Kenrick, CC BY 2.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Ruins_of_Bagan,_1999.jpg', detail: "A plain with thousands of temples and stupas from a kingdom of the 11th to 13th centuries.", wiki: 'https://en.wikipedia.org/wiki/Bagan' },
{ name: "Pyu Ancient Cities", place: "Central Myanmar", inscribed: "2014", image: pyu, imageCredit: 'Jakub Hałun, CC BY-SA 4.0', imagePage: 'https://commons.wikimedia.org/wiki/File:20160810_Bawbawgyi_Pogoda_Sri_Ksetra_Pyay_Myanmar_9252.jpg', detail: "Brick walls, moats and stupas of three early Buddhist cities.", wiki: 'https://en.wikipedia.org/wiki/Pyu_city-states' },
{ name: "Shwedagon Pagoda", place: "Yangon", inscribed: "Not inscribed", image: shwedagon, imageCredit: 'Bjørn Christian Tørrissen, CC BY-SA 4.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Shwedagon_Pagoda_2017.jpg', detail: "A great gilded stupa, the most revered Buddhist shrine in the country.", wiki: 'https://en.wikipedia.org/wiki/Shwedagon_Pagoda' },
{ name: "Mrauk U", place: "Rakhine State", inscribed: "Not inscribed", image: mrauku, imageCredit: 'Jmhullot, CC BY 3.0', imagePage: 'https://commons.wikimedia.org/wiki/File:MysticalMraukU.jpg', detail: "Stone temples of the old Arakanese royal capital.", wiki: 'https://en.wikipedia.org/wiki/Mrauk_U' },
{ name: "Inle Lake", place: "Shan State", inscribed: "Not inscribed", image: inle, imageCredit: 'Marc Veraart from Haarlem, Netherlands, CC BY 2.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Inle_Lake_(Myanmar).jpg', detail: "Stilt villages, floating gardens and fishermen who row with one leg.", wiki: 'https://en.wikipedia.org/wiki/Inle_Lake' },
{ name: "Golden Rock", place: "Mon State", inscribed: "Not inscribed", image: goldenrock, imageCredit: 'Go-Myanmar, CC BY-SA 3.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Mount_Kyaiktiyo_(the_Golden_Rock)_14.jpg', detail: "A gilded boulder balanced on a cliff edge, a major place of pilgrimage.", wiki: 'https://en.wikipedia.org/wiki/Kyaiktiyo_Pagoda' },
] };
