import type { Culture } from '../../types';
// Photos: Wikimedia Commons, credited on each card
import ilha from './heritage/ilha.jpg';
import maputopark from './heritage/maputopark.jpg';
import quirimbas from './heritage/quirimbas.jpg';
import manyikeni from './heritage/manyikeni.jpg';
import gorongosa from './heritage/gorongosa.jpg';
import bazaruto from './heritage/bazaruto.jpg';

export const heritage: NonNullable<Culture['heritage']> = { total: 2, note: 'Mozambique has two World Heritage sites. The other cards are places on the tentative list or not inscribed.', source: { name: 'Wikipedia: List of World Heritage Sites in Mozambique', url: 'https://en.wikipedia.org/wiki/List_of_World_Heritage_Sites_in_Mozambique' }, sites: [
{ name: 'Island of Mozambique', place: 'Nampula province', inscribed: '1991', image: ilha, imageCredit: 'CREDIT_ilha', imagePage: 'PAGE_ilha', detail: 'A small coral island and old trading port that gave the country its name, with a stone town and fort.', wiki: 'https://en.wikipedia.org/wiki/Island_of_Mozambique' },
{ name: 'Maputo National Park', place: 'Maputo province', inscribed: '2025', image: maputopark, imageCredit: 'CREDIT_maputopark', imagePage: 'PAGE_maputopark', detail: 'Coast, lakes and elephant country, listed together with South Africa’s iSimangaliso Wetland Park.', wiki: 'https://en.wikipedia.org/wiki/Maputo_National_Park' },
{ name: 'Quirimbas Archipelago', place: 'Cabo Delgado', inscribed: 'Tentative list', image: quirimbas, imageCredit: 'CREDIT_quirimbas', imagePage: 'PAGE_quirimbas', detail: 'Coral islands with mangroves and the old stone town of Ibo.', wiki: 'https://en.wikipedia.org/wiki/Quirimbas_Islands' },
{ name: 'Manyikeni', place: 'Inhambane province', inscribed: 'Tentative list', image: manyikeni, imageCredit: 'CREDIT_manyikeni', imagePage: 'PAGE_manyikeni', detail: 'Stone ruins of an inland trading settlement, linked to the world of Great Zimbabwe.', wiki: 'https://en.wikipedia.org/wiki/Manyikeni' },
{ name: 'Gorongosa National Park', place: 'Sofala province', inscribed: 'Not inscribed', image: gorongosa, imageCredit: 'CREDIT_gorongosa', imagePage: 'PAGE_gorongosa', detail: 'A park famous for bringing its wildlife back after the civil war.', wiki: 'https://en.wikipedia.org/wiki/Gorongosa_National_Park' },
{ name: 'Bazaruto Archipelago', place: 'Off Inhambane', inscribed: 'Not inscribed', image: bazaruto, imageCredit: 'CREDIT_bazaruto', imagePage: 'PAGE_bazaruto', detail: 'Dune islands and a marine park, a refuge for dugongs.', wiki: 'https://en.wikipedia.org/wiki/Bazaruto_Archipelago' },
] };
