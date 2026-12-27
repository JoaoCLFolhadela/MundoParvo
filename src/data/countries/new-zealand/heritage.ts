import type { Culture } from '../../types';
// Photos: Wikimedia Commons, credited on each card
import tongariro from './heritage/tongariro.jpg';
import wahipounamu from './heritage/wahipounamu.jpg';
import subantarctic from './heritage/subantarctic.jpg';
import waitangi from './heritage/waitangi.jpg';
import napier from './heritage/napier.jpg';
import kerikeri from './heritage/kerikeri.jpg';

export const heritage: Culture['heritage'] = { total: 3, source: { name: 'Wikipedia: List of World Heritage Sites in New Zealand', url: 'https://en.wikipedia.org/wiki/List_of_World_Heritage_Sites_in_New_Zealand' },
  note: 'Only three sites are inscribed, so the last three cards show other places: two on the national tentative list and the Treaty Grounds at Waitangi.',
  sites: [
{ name: 'Tongariro National Park', place: 'Central North Island', inscribed: '1990', image: tongariro, imageCredit: 'CREDIT_tongariro', imagePage: 'PAGE_tongariro', detail: 'Active volcanoes sacred to Māori, listed for both nature and culture.', wiki: 'https://en.wikipedia.org/wiki/Tongariro_National_Park' },
{ name: 'Te Wahipounamu', place: 'South West of the South Island', inscribed: '1990', image: wahipounamu, imageCredit: 'CREDIT_wahipounamu', imagePage: 'PAGE_wahipounamu', detail: 'Fiords, glaciers, mountains and rainforest, including Milford Sound.', wiki: 'https://en.wikipedia.org/wiki/Te_Wahipounamu' },
{ name: 'Sub-Antarctic Islands', place: 'Southern Ocean', inscribed: '1998', image: subantarctic, imageCredit: 'CREDIT_subantarctic', imagePage: 'PAGE_subantarctic', detail: 'Windswept island groups crowded with seabirds, seals and rare plants.', wiki: 'https://en.wikipedia.org/wiki/New_Zealand_Subantarctic_Islands' },
{ name: 'Waitangi Treaty Grounds', place: 'Bay of Islands', inscribed: 'Not listed', image: waitangi, imageCredit: 'CREDIT_waitangi', imagePage: 'PAGE_waitangi', detail: 'The place where the treaty was first signed in 1840, with a carved meeting house.', wiki: 'https://en.wikipedia.org/wiki/Waitangi,_Northland' },
{ name: 'Napier Art Deco precinct', place: 'Hawke’s Bay', inscribed: 'Tentative list', image: napier, imageCredit: 'CREDIT_napier', imagePage: 'PAGE_napier', detail: 'A town centre rebuilt in the 1930s after a great earthquake.', wiki: 'https://en.wikipedia.org/wiki/Napier,_New_Zealand' },
{ name: 'Kerikeri Basin', place: 'Northland', inscribed: 'Tentative list', image: kerikeri, imageCredit: 'CREDIT_kerikeri', imagePage: 'PAGE_kerikeri', detail: 'An early mission station with the Stone Store and the oldest surviving house.', wiki: 'https://en.wikipedia.org/wiki/Kerikeri_Mission_House' },
] };
