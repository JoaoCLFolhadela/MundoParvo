import type { Culture } from '../../types';
// Photos: Wikimedia Commons, credited on each card
import agadez from './heritage/agadez.jpg';
import airtenere from './heritage/airtenere.jpg';
import wpark from './heritage/wpark.jpg';
import djado from './heritage/djado.jpg';
import zinder from './heritage/zinder.jpg';
import koure from './heritage/koure.jpg';

export const heritage: NonNullable<Culture['heritage']> = { total: 3, note: 'Three sites are listed; the other cards are well-known places that are not.', source: { name: 'CIA World Factbook: Niger', url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/africa/ng.json' }, sites: [
{ name: "Historic Centre of Agadez", place: "Agadez", inscribed: "2013", image: agadez, imageCredit: 'CREDIT_agadez', imagePage: 'PAGE_agadez', detail: "An old caravan city of earth houses, crowned by a tall mud-brick minaret.", wiki: 'https://en.wikipedia.org/wiki/Agadez' },
{ name: "Aïr and Ténéré Natural Reserves", place: "Agadez region", inscribed: "1991", image: airtenere, imageCredit: 'CREDIT_airtenere', imagePage: 'PAGE_airtenere', detail: "Mountains and dunes that shelter rare desert wildlife.", wiki: 'https://en.wikipedia.org/wiki/Aïr_and_Ténéré_Natural_Reserves' },
{ name: "W-Arly-Pendjari Complex", place: "Niger, Benin and Burkina Faso", inscribed: "1996", image: wpark, imageCredit: 'CREDIT_wpark', imagePage: 'PAGE_wpark', detail: "Savanna and river wetlands with elephants, shared by three countries.", wiki: 'https://en.wikipedia.org/wiki/W_National_Park' },
{ name: "Djado", place: "Kawar, northeast", inscribed: "Not inscribed", image: djado, imageCredit: 'CREDIT_djado', imagePage: 'PAGE_djado', detail: "Ruined earth fortresses beside palm groves at the foot of a plateau.", wiki: 'https://en.wikipedia.org/wiki/Djado_Plateau' },
{ name: "Old town of Zinder", place: "Zinder", inscribed: "Not inscribed", image: zinder, imageCredit: 'CREDIT_zinder', imagePage: 'PAGE_zinder', detail: "The quarter around the sultan’s palace, with painted and moulded house fronts.", wiki: 'https://en.wikipedia.org/wiki/Zinder' },
{ name: "Kouré giraffes", place: "Near Niamey", inscribed: "Not inscribed", image: koure, imageCredit: 'CREDIT_koure', imagePage: 'PAGE_koure', detail: "Open bush where one of the last herds of West African giraffes roams freely.", wiki: 'https://en.wikipedia.org/wiki/Kouré' },
] };
