import type { Culture } from '../../types';
// Photos: Wikimedia Commons, credited on each card
import wpark from './heritage/wpark.jpg';
import djado from './heritage/djado.jpg';
import koure from './heritage/koure.jpg';
import historicCentreOfAgadez from './heritage/historic-centre-of-agadez.jpg';
import airAndTenereNaturalReserves from './heritage/air-and-tenere-natural-reserves.jpg';
import oldTownOfZinder from './heritage/old-town-of-zinder.jpg';

export const heritage: NonNullable<Culture['heritage']> = { total: 3, note: 'Three sites are listed; the other cards are well-known places that are not.', source: { name: 'CIA World Factbook: Niger', url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/africa/ng.json' }, sites: [
{ name: "Historic Centre of Agadez", place: "Agadez", inscribed: "2013", image: historicCentreOfAgadez, frame: 'top', imageCredit: 'Dan Lundberg, CC BY-SA 2.0', imagePage: 'https://commons.wikimedia.org/wiki/File:1997_277-9A_Agadez_mosque_cropped.jpg', detail: "An old caravan city of earth houses, crowned by a tall mud-brick minaret.", wiki: 'https://en.wikipedia.org/wiki/Agadez' },
{ name: "Aïr and Ténéré Natural Reserves", place: "Agadez region", inscribed: "1991", image: airAndTenereNaturalReserves, imageCredit: '', detail: "Mountains and dunes that shelter rare desert wildlife.", wiki: 'https://en.wikipedia.org/wiki/Aïr_and_Ténéré_Natural_Reserves' },
{ name: "W-Arly-Pendjari Complex", place: "Niger, Benin and Burkina Faso", inscribed: "1996", image: wpark, imageCredit: 'Marco Schmidt, CC BY-SA 3.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Mekrou_river_in_W-National_Park_MS_6380.JPG', detail: "Savanna and river wetlands with elephants, shared by three countries.", wiki: 'https://en.wikipedia.org/wiki/W_National_Park' },
{ name: "Djado", place: "Kawar, northeast", inscribed: "Not inscribed", image: djado, imageCredit: 'Maireymaradi, CC BY-SA 4.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Niger_Djado.jpg', detail: "Ruined earth fortresses beside palm groves at the foot of a plateau.", wiki: 'https://en.wikipedia.org/wiki/Djado_Plateau' },
{ name: "Old town of Zinder", place: "Zinder", inscribed: "Not inscribed", image: oldTownOfZinder, imageCredit: '', detail: "The quarter around the sultan’s palace, with painted and moulded house fronts.", wiki: 'https://en.wikipedia.org/wiki/Zinder' },
{ name: "Kouré giraffes", place: "Near Niamey", inscribed: "Not inscribed", image: koure, imageCredit: 'Yann Fauché and Alma Mulalic, CC BY-SA 3.0', imagePage: 'https://commons.wikimedia.org/wiki/File:West_African_Giraffes_near_Kour%C3%A9.jpg', detail: "Open bush where one of the last herds of West African giraffes roams freely.", wiki: 'https://en.wikipedia.org/wiki/Kouré' },
] };
