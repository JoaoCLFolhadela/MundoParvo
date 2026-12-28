import type { Culture } from '../../types';
// Photos: Wikimedia Commons, credited on each card
import walledcity from './heritage/walledcity.jpg';
import gobustan from './heritage/gobustan.jpg';
import sheki from './heritage/sheki.jpg';
import hyrcanian from './heritage/hyrcanian.jpg';
import khinalig from './heritage/khinalig.jpg';
import ateshgah from './heritage/ateshgah.jpg';

export const heritage: NonNullable<Culture['heritage']> = { total: 5, note: 'Azerbaijan has five World Heritage sites. The fire temple is on the tentative list, not inscribed.', source: {"name": "Wikipedia: List of World Heritage Sites in Azerbaijan", "url": "https://en.wikipedia.org/wiki/List_of_World_Heritage_Sites_in_Azerbaijan"}, sites: [
{ name: "Walled City of Baku", place: "Baku", inscribed: "2000", image: walledcity, imageCredit: 'CREDIT_walledcity', imagePage: 'PAGE_walledcity', detail: "The old walled town with the Maiden Tower and the palace of the Shirvanshahs.", wiki: 'https://en.wikipedia.org/wiki/Old_City_(Baku)' },
{ name: "Gobustan Rock Art Cultural Landscape", place: "Near Baku", inscribed: "2007", image: gobustan, imageCredit: 'CREDIT_gobustan', imagePage: 'PAGE_gobustan', detail: "Thousands of carvings of people, animals and boats on rocky plateaus.", wiki: 'https://en.wikipedia.org/wiki/Gobustan_Rock_Art_Cultural_Landscape' },
{ name: "Historic Centre of Sheki with the Khan’s Palace", place: "Sheki", inscribed: "2019", image: sheki, imageCredit: 'CREDIT_sheki', imagePage: 'PAGE_sheki', detail: "A silk-trading town with gabled houses and a palace of coloured glass windows.", wiki: 'https://en.wikipedia.org/wiki/Palace_of_Shaki_Khans' },
{ name: "Hyrcanian Forests", place: "Lankaran and Astara", inscribed: "2023", image: hyrcanian, imageCredit: 'CREDIT_hyrcanian', imagePage: 'PAGE_hyrcanian', detail: "Ancient broadleaf forest shared with Iran, home to the Persian leopard.", wiki: 'https://en.wikipedia.org/wiki/Hyrcanian_forests' },
{ name: "Khinalig People and the Köç Yolu Route", place: "Quba District", inscribed: "2023", image: khinalig, imageCredit: 'CREDIT_khinalig', imagePage: 'PAGE_khinalig', detail: "A high mountain village and the route along which herders move their flocks each season.", wiki: 'https://en.wikipedia.org/wiki/Khinalug' },
{ name: "Ateshgah Fire Temple", place: "Surakhany, Baku", inscribed: "Not inscribed", image: ateshgah, imageCredit: 'CREDIT_ateshgah', imagePage: 'PAGE_ateshgah', detail: "A walled temple where natural gas once fed sacred flames.", wiki: 'https://en.wikipedia.org/wiki/Ateshgah_of_Baku' },
] };
