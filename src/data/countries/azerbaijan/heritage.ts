import type { Culture } from '../../types';
// Photos: Wikimedia Commons, credited on each card
import walledcity from './heritage/walledcity.jpg';
import gobustan from './heritage/gobustan.jpg';
import sheki from './heritage/sheki.jpg';
import hyrcanian from './heritage/hyrcanian.jpg';
import khinalig from './heritage/khinalig.jpg';
import ateshgah from './heritage/ateshgah.jpg';

export const heritage: NonNullable<Culture['heritage']> = { total: 5, note: 'Azerbaijan has five World Heritage sites. The fire temple is on the tentative list, not inscribed.', source: {"name": "Wikipedia: List of World Heritage Sites in Azerbaijan", "url": "https://en.wikipedia.org/wiki/List_of_World_Heritage_Sites_in_Azerbaijan"}, sites: [
{ name: "Walled City of Baku", place: "Baku", inscribed: "2000", image: walledcity, imageCredit: 'Diego Delso, CC BY-SA 4.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Torre_de_la_Doncella,_Baku,_Azerbaiy%C3%A1n,_2016-09-26,_DD_08.jpg', detail: "The old walled town with the Maiden Tower and the palace of the Shirvanshahs.", wiki: 'https://en.wikipedia.org/wiki/Old_City_(Baku)' },
{ name: "Gobustan Rock Art Cultural Landscape", place: "Near Baku", inscribed: "2007", image: gobustan, imageCredit: 'No machine-readable author provided. KristianEllisWood assum, Public domain', imagePage: 'https://commons.wikimedia.org/wiki/File:Qobustan.jpg', detail: "Thousands of carvings of people, animals and boats on rocky plateaus.", wiki: 'https://en.wikipedia.org/wiki/Gobustan_Rock_Art_Cultural_Landscape' },
{ name: "Historic Centre of Sheki with the Khan’s Palace", place: "Sheki", inscribed: "2019", image: sheki, imageCredit: 'Urek Meniashvili, CC BY-SA 3.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Shaki_khan_palace_1.jpg', detail: "A silk-trading town with gabled houses and a palace of coloured glass windows.", wiki: 'https://en.wikipedia.org/wiki/Palace_of_Shaki_Khans' },
{ name: "Hyrcanian Forests", place: "Lankaran and Astara", inscribed: "2023", image: hyrcanian, imageCredit: 'Emin Bashirov, CC BY-SA 3.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Lerik_Azerbaijan_03.JPG', detail: "Ancient broadleaf forest shared with Iran, home to the Persian leopard.", wiki: 'https://en.wikipedia.org/wiki/Hyrcanian_forests' },
{ name: "Khinalig People and the Köç Yolu Route", place: "Quba District", inscribed: "2023", image: khinalig, imageCredit: 'Chingiz khalafov, CC BY-SA 4.0', imagePage: 'https://commons.wikimedia.org/wiki/File:%D0%A5%D1%8B%D0%BD%D0%B0%D0%BB%D1%8B%D0%B3_-_%D0%BC%D0%B5%D1%81%D1%82%D0%BE,_%D0%B8%D1%81%D1%82%D0%BE%D1%80%D0%B8%D1%8F_%D0%BA%D0%BE%D1%82%D0%BE%D1%80%D0%BE%D0%B9_%D0%BD%D0%B0%D1%81%D1%87%D0%B8%D1%82%D1%8B%D0%B2%D0%B0%D0%B5%D1%82_%D0%B1%D0%BE%D0%BB%D0%B5%D0%B5_5000_%D0%BB%D0%B5%D1%82.jpg', detail: "A high mountain village and the route along which herders move their flocks each season.", wiki: 'https://en.wikipedia.org/wiki/Khinalug' },
{ name: "Ateshgah Fire Temple", place: "Surakhany, Baku", inscribed: "Not inscribed", image: ateshgah, imageCredit: 'Nick Taylor, CC BY 2.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Ateshgah_Fire_Temple.jpg', detail: "A walled temple where natural gas once fed sacred flames.", wiki: 'https://en.wikipedia.org/wiki/Ateshgah_of_Baku' },
] };
