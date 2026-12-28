import type { Culture } from '../../types';
// Photos: Wikimedia Commons, credited on each card
import tikal from './heritage/tikal.jpg';
import antigua from './heritage/antigua.jpg';
import quirigua from './heritage/quirigua.jpg';
import takalik from './heritage/takalik.jpg';
import yaxha from './heritage/yaxha.jpg';
import atitlan from './heritage/atitlan.jpg';

export const heritage: NonNullable<Culture['heritage']> = { total: 4, note: 'Guatemala has four World Heritage sites. The other two cards are well-known places that are not inscribed.', source: { name: 'Wikipedia: List of World Heritage Sites in Guatemala', url: 'https://en.wikipedia.org/wiki/List_of_World_Heritage_Sites_in_Guatemala' }, sites: [
{ name: 'Tikal National Park', place: 'Petén', inscribed: '1979', image: tikal, imageCredit: 'CREDIT_tikal', imagePage: 'PAGE_tikal', detail: 'Great Maya temples rising out of the rainforest, listed for both its ruins and its wildlife.', wiki: 'https://en.wikipedia.org/wiki/Tikal' },
{ name: 'Antigua Guatemala', place: 'Sacatepéquez', inscribed: '1979', image: antigua, imageCredit: 'CREDIT_antigua', imagePage: 'PAGE_antigua', detail: 'The colonial capital, with cobbled streets and ruined churches below volcanoes.', wiki: 'https://en.wikipedia.org/wiki/Antigua_Guatemala' },
{ name: 'Ruins of Quiriguá', place: 'Izabal', inscribed: '1981', image: quirigua, imageCredit: 'CREDIT_quirigua', imagePage: 'PAGE_quirigua', detail: 'A small Maya city famous for very tall carved stone slabs.', wiki: 'https://en.wikipedia.org/wiki/Quirigu%C3%A1' },
{ name: 'Tak’alik Ab’aj', place: 'Retalhuleu', inscribed: '2023', image: takalik, imageCredit: 'CREDIT_takalik', imagePage: 'PAGE_takalik', detail: 'An ancient trading city where Olmec ways gave way to early Maya culture.', wiki: 'https://en.wikipedia.org/wiki/Takalik_Abaj' },
{ name: 'Yaxhá', place: 'Petén', inscribed: 'Not inscribed', image: yaxha, imageCredit: 'CREDIT_yaxha', imagePage: 'PAGE_yaxha', detail: 'Pyramids above a jungle lagoon, on the list of possible future sites.', wiki: 'https://en.wikipedia.org/wiki/Yaxha' },
{ name: 'Lake Atitlán', place: 'Sololá', inscribed: 'Not inscribed', image: atitlan, imageCredit: 'CREDIT_atitlan', imagePage: 'PAGE_atitlan', detail: 'A volcanic lake surrounded by Maya towns.', wiki: 'https://en.wikipedia.org/wiki/Lake_Atitl%C3%A1n' },
] };
