import type { Culture } from '../../types';
// Photos: Wikimedia Commons, credited on each card
import jam from './heritage/jam.jpg';
import bamiyan from './heritage/bamiyan.jpg';
import herat from './heritage/herat.jpg';
import balkh from './heritage/balkh.jpg';
import bandeamir from './heritage/bandeamir.jpg';
import babur from './heritage/babur.jpg';

export const heritage: NonNullable<Culture['heritage']> = { total: 2, note: 'The country has two World Heritage sites. The other cards are on the tentative list, not inscribed.', source: { name: "Wikipedia: List of World Heritage Sites in Afghanistan", url: "https://en.wikipedia.org/wiki/List_of_World_Heritage_Sites_in_Afghanistan" }, sites: [
{ name: "Minaret and Archaeological Remains of Jam", place: "Ghor", inscribed: '2002', image: jam, imageCredit: 'david adamec, Public domain', imagePage: 'https://commons.wikimedia.org/wiki/File:Jam_afghan_architecture_harirud_brick.jpg', detail: "A slender 12th-century brick minaret, some 65 m tall, alone in a deep river valley.", wiki: "https://en.wikipedia.org/wiki/Minaret_of_Jam" },
{ name: "Bamiyan Valley", place: "Bamyan", inscribed: '2003', image: bamiyan, imageCredit: 'James Gordon, CC BY 4.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Buddha_of_Bamiyan.jpg', detail: "Cliff monasteries and the empty niches of the giant Buddhas destroyed in 2001.", wiki: "https://en.wikipedia.org/wiki/Buddhas_of_Bamiyan" },
{ name: "City of Herat", place: "Herat", inscribed: 'Not inscribed', image: herat, imageCredit: 'koldo hormaza from madrid, españa, CC BY-SA 2.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Friday_Mosque_in_Herat,_Afghanistan.jpg', detail: "An old Silk Road city with a great tiled Friday Mosque and a restored citadel.", wiki: "https://en.wikipedia.org/wiki/Great_Mosque_of_Herat" },
{ name: "City of Balkh", place: "Balkh", inscribed: 'Not inscribed', image: balkh, imageCredit: 'AhmadElhan, CC BY-SA 4.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Green_Mosque,_Balkh.jpg', detail: "The ancient Bactra, with huge earth walls and a blue-tiled shrine.", wiki: "https://en.wikipedia.org/wiki/Balkh" },
{ name: "Band-e Amir", place: "Bamyan", inscribed: 'Not inscribed', image: bandeamir, imageCredit: 'USAID, Public domain', imagePage: 'https://commons.wikimedia.org/wiki/File:Afghanistan%27s_Grand_Canyon.jpg', detail: "A chain of blue lakes and the country’s first national park.", wiki: "https://en.wikipedia.org/wiki/Band-e_Amir_National_Park" },
{ name: "Gardens of Babur", place: "Kabul", inscribed: 'Not inscribed', image: babur, imageCredit: 'Danial f4, CC BY-SA 4.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Garden_of_Babur_By_Dani.jpg', detail: "Terraced gardens holding the tomb of Babur, founder of the Mughal Empire.", wiki: "https://en.wikipedia.org/wiki/Gardens_of_Babur" },
] };
