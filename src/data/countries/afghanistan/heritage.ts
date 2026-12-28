import type { Culture } from '../../types';
// Photos: Wikimedia Commons, credited on each card
import jam from './heritage/jam.jpg';
import bamiyan from './heritage/bamiyan.jpg';
import herat from './heritage/herat.jpg';
import balkh from './heritage/balkh.jpg';
import bandeamir from './heritage/bandeamir.jpg';
import babur from './heritage/babur.jpg';

export const heritage: NonNullable<Culture['heritage']> = { total: 2, note: 'The country has two World Heritage sites. The other cards are on the tentative list, not inscribed.', source: { name: "Wikipedia: List of World Heritage Sites in Afghanistan", url: "https://en.wikipedia.org/wiki/List_of_World_Heritage_Sites_in_Afghanistan" }, sites: [
{ name: "Minaret and Archaeological Remains of Jam", place: "Ghor", inscribed: '2002', image: jam, imageCredit: 'CREDIT_jam', imagePage: 'PAGE_jam', detail: "A slender 12th-century brick minaret, some 65 m tall, alone in a deep river valley.", wiki: "https://en.wikipedia.org/wiki/Minaret_of_Jam" },
{ name: "Bamiyan Valley", place: "Bamyan", inscribed: '2003', image: bamiyan, imageCredit: 'CREDIT_bamiyan', imagePage: 'PAGE_bamiyan', detail: "Cliff monasteries and the empty niches of the giant Buddhas destroyed in 2001.", wiki: "https://en.wikipedia.org/wiki/Buddhas_of_Bamiyan" },
{ name: "City of Herat", place: "Herat", inscribed: 'Not inscribed', image: herat, imageCredit: 'CREDIT_herat', imagePage: 'PAGE_herat', detail: "An old Silk Road city with a great tiled Friday Mosque and a restored citadel.", wiki: "https://en.wikipedia.org/wiki/Great_Mosque_of_Herat" },
{ name: "City of Balkh", place: "Balkh", inscribed: 'Not inscribed', image: balkh, imageCredit: 'CREDIT_balkh', imagePage: 'PAGE_balkh', detail: "The ancient Bactra, with huge earth walls and a blue-tiled shrine.", wiki: "https://en.wikipedia.org/wiki/Balkh" },
{ name: "Band-e Amir", place: "Bamyan", inscribed: 'Not inscribed', image: bandeamir, imageCredit: 'CREDIT_bandeamir', imagePage: 'PAGE_bandeamir', detail: "A chain of blue lakes and the country’s first national park.", wiki: "https://en.wikipedia.org/wiki/Band-e_Amir_National_Park" },
{ name: "Gardens of Babur", place: "Kabul", inscribed: 'Not inscribed', image: babur, imageCredit: 'CREDIT_babur', imagePage: 'PAGE_babur', detail: "Terraced gardens holding the tomb of Babur, founder of the Mughal Empire.", wiki: "https://en.wikipedia.org/wiki/Gardens_of_Babur" },
] };
