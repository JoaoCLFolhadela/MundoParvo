import type { Culture } from '../../types';
// Photos: Wikimedia Commons, credited on each card
import amistad from './heritage/amistad.jpg';
import cocos from './heritage/cocos.jpg';
import guanacaste from './heritage/guanacaste.jpg';
import spheres from './heritage/spheres.jpg';
import corcovado from './heritage/corcovado.jpg';
import teatro from './heritage/teatro.jpg';

export const heritage: NonNullable<Culture['heritage']> = { total: 4, note: 'Four sites are listed; the last two shown are other notable places.', source: { name: 'Wikipedia: List of World Heritage Sites in Costa Rica', url: 'https://en.wikipedia.org/wiki/List_of_World_Heritage_Sites_in_Costa_Rica' }, sites: [
{ name: 'Talamanca Range and La Amistad', place: 'Puntarenas and beyond', inscribed: '1983', image: amistad, imageCredit: 'CREDIT_amistad', imagePage: 'PAGE_amistad', detail: 'High forested mountains rich in wildlife, shared with Panama.', wiki: 'https://en.wikipedia.org/wiki/La_Amistad_International_Park' },
{ name: 'Cocos Island National Park', place: 'Pacific Ocean', inscribed: '1997', image: cocos, imageCredit: 'CREDIT_cocos', imagePage: 'PAGE_cocos', detail: 'A far-off rainforest island whose waters teem with sharks.', wiki: 'https://en.wikipedia.org/wiki/Cocos_Island' },
{ name: 'Area de Conservación Guanacaste', place: 'Guanacaste', inscribed: '1999', image: guanacaste, imageCredit: 'CREDIT_guanacaste', imagePage: 'PAGE_guanacaste', detail: 'Land and sea from the Pacific over volcanoes to the Caribbean side, with rare dry forest.', wiki: 'https://en.wikipedia.org/wiki/Area_de_Conservaci%C3%B3n_Guanacaste_World_Heritage_Site' },
{ name: 'Stone Spheres of the Diquís', place: 'Puntarenas', inscribed: '2014', image: spheres, imageCredit: 'CREDIT_spheres', imagePage: 'PAGE_spheres', detail: 'Ancient settlements with mounds and great carved stone balls.', wiki: 'https://en.wikipedia.org/wiki/Stone_spheres_of_Costa_Rica' },
{ name: 'Corcovado and Caño Island', place: 'Osa Peninsula', inscribed: 'Not inscribed', image: corcovado, imageCredit: 'CREDIT_corcovado', imagePage: 'PAGE_corcovado', detail: 'Lowland rainforest meeting the sea, proposed for the list.', wiki: 'https://en.wikipedia.org/wiki/Corcovado_National_Park' },
{ name: 'National Theatre', place: 'San José', inscribed: 'Not inscribed', image: teatro, imageCredit: 'CREDIT_teatro', imagePage: 'PAGE_teatro', detail: 'An ornate theatre of the 1890s, built with coffee money.', wiki: 'https://en.wikipedia.org/wiki/National_Theatre_of_Costa_Rica' },
] };
