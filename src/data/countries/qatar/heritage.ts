import type { Culture } from '../../types';
// Photos: Wikimedia Commons, credited on each card
import zubarah from './heritage/zubarah.jpg';
import adaid from './heritage/adaid.jpg';
import jassasiya from './heritage/jassasiya.jpg';
import barzan from './heritage/barzan.jpg';
import mia from './heritage/mia.jpg';
import waqif from './heritage/waqif.jpg';

export const heritage: NonNullable<Culture['heritage']> = { total: 1, note: 'The country has one World Heritage site. The other cards are well-known places that are not inscribed.', source: { name: 'Wikipedia: Al Zubarah', url: 'https://en.wikipedia.org/wiki/Al_Zubarah' }, sites: [
{ name: "Al Zubarah", place: "North-west coast", inscribed: '2013', image: zubarah, imageCredit: 'Rafeek Qatar, CC BY-SA 2.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Zubara_Fort.jpg', detail: "The excavated remains and fort of a pearling and trading town of the 1700s.", wiki: 'https://en.wikipedia.org/wiki/Al_Zubarah' },
{ name: "Khor Al Adaid", place: "South-east", inscribed: 'Not inscribed', image: adaid, imageCredit: 'Em and Ernie @ Flickr, CC BY-SA 2.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Dunes_at_Khawr_al_Udayd_in_2004.jpg', detail: "The inland sea, a tidal inlet ringed by tall dunes.", wiki: 'https://en.wikipedia.org/wiki/Khor_Al_Adaid' },
{ name: "Al Jassasiya Carvings", place: "North-east coast", inscribed: 'Not inscribed', image: jassasiya, imageCredit: 'Peter, CC BY 2.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Jebel_Jassassiyeh_rock_carvings.jpg', detail: "Hundreds of rock carvings, including boats seen from above.", wiki: 'https://en.wikipedia.org/wiki/Al_Jassasiya' },
{ name: "Barzan Towers", place: "Umm Salal Mohammed", inscribed: 'Not inscribed', image: barzan, imageCredit: 'Ziad Hunesh, CC BY-SA 4.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Barzan_towers_3.jpg', detail: "White watchtowers once used to look out for rain and raiders.", wiki: 'https://en.wikipedia.org/wiki/Barzan_Towers' },
{ name: "Museum of Islamic Art", place: "Doha", inscribed: 'Not inscribed', image: mia, frame: 'top', imageCredit: 'Chainwit., CC BY-SA 4.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Doha_-_towards_the_islamic_art_museum.jpg', detail: "A stepped stone museum on the bay, designed by I. M. Pei.", wiki: 'https://en.wikipedia.org/wiki/Museum_of_Islamic_Art,_Doha' },
{ name: "Souq Waqif", place: "Doha", inscribed: 'Not inscribed', image: waqif, imageCredit: 'Diego Delso, CC BY-SA 3.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Souq_Waqif,_Doha,_Catar,_2013-08-05,_DD_84.JPG', detail: "A rebuilt old market of lanes selling spices, cloth and falcons.", wiki: 'https://en.wikipedia.org/wiki/Souq_Waqif' },
] };
