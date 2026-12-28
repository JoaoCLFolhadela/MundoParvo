import type { Culture } from '../../types';
// Photos: Wikimedia Commons, credited on each card
import victoriafalls from './heritage/victoriafalls.jpg';
import southluangwa from './heritage/southluangwa.jpg';
import kafue from './heritage/kafue.jpg';
import kalambo from './heritage/kalambo.jpg';
import lowerzambezi from './heritage/lowerzambezi.jpg';
import mwela from './heritage/mwela.jpg';

export const heritage: NonNullable<Culture['heritage']> = { total: 1, note: 'Zambia has one World Heritage site, shared with Zimbabwe. The other cards are landmarks that are not inscribed.', source: { name: 'Wikipedia: List of World Heritage Sites in Zambia', url: 'https://en.wikipedia.org/wiki/List_of_World_Heritage_Sites_in_Zambia' }, sites: [
{ name: 'Mosi-oa-Tunya / Victoria Falls', place: 'Southern Province', inscribed: '1989', image: victoriafalls, imageCredit: 'CREDIT_victoriafalls', imagePage: 'PAGE_victoriafalls', detail: 'The Zambezi plunges into a narrow gorge, throwing up spray seen from far off.', wiki: 'https://en.wikipedia.org/wiki/Victoria_Falls' },
{ name: 'South Luangwa National Park', place: 'Eastern Province', inscribed: 'Not inscribed', image: southluangwa, imageCredit: 'CREDIT_southluangwa', imagePage: 'PAGE_southluangwa', detail: 'A winding river and its lagoons draw elephants, giraffes and hundreds of kinds of bird.', wiki: 'https://en.wikipedia.org/wiki/South_Luangwa_National_Park' },
{ name: 'Kafue National Park', place: 'Central and western Zambia', inscribed: 'Not inscribed', image: kafue, imageCredit: 'CREDIT_kafue', imagePage: 'PAGE_kafue', detail: 'One of Africa’s largest parks, with woodland, rivers and flooded plains.', wiki: 'https://en.wikipedia.org/wiki/Kafue_National_Park' },
{ name: 'Kalambo Falls', place: 'Northern Province', inscribed: 'Not inscribed', image: kalambo, imageCredit: 'CREDIT_kalambo', imagePage: 'PAGE_kalambo', detail: 'A tall waterfall above an archaeological site used for hundreds of thousands of years.', wiki: 'https://en.wikipedia.org/wiki/Kalambo_Falls' },
{ name: 'Lower Zambezi National Park', place: 'Lusaka Province', inscribed: 'Not inscribed', image: lowerzambezi, imageCredit: 'CREDIT_lowerzambezi', imagePage: 'PAGE_lowerzambezi', detail: 'Remote river flats facing Zimbabwe, seen best from a canoe.', wiki: 'https://en.wikipedia.org/wiki/Lower_Zambezi_National_Park' },
{ name: 'Mwela Rock Paintings', place: 'Near Kasama', inscribed: 'Not inscribed', image: mwela, imageCredit: 'CREDIT_mwela', imagePage: 'PAGE_mwela', detail: 'Hundreds of paintings in rock shelters, some of them about 2,000 years old.', wiki: 'https://en.wikipedia.org/wiki/Mwela_Rock_Paintings' },
] };
