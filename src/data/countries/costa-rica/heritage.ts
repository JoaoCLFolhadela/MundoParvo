import type { Culture } from '../../types';
// Photos: Wikimedia Commons, credited on each card
import amistad from './heritage/amistad.jpg';
import cocos from './heritage/cocos.jpg';
import guanacaste from './heritage/guanacaste.jpg';
import spheres from './heritage/spheres.jpg';
import corcovado from './heritage/corcovado.jpg';
import teatro from './heritage/teatro.jpg';

export const heritage: NonNullable<Culture['heritage']> = { total: 4, note: 'Four sites are listed; the last two shown are other notable places.', source: { name: 'Wikipedia: List of World Heritage Sites in Costa Rica', url: 'https://en.wikipedia.org/wiki/List_of_World_Heritage_Sites_in_Costa_Rica' }, sites: [
{ name: 'Talamanca Range and La Amistad', place: 'Puntarenas and beyond', inscribed: '1983', image: amistad, imageCredit: 'The original uploader was DirkvdM at English Wikipedia ., CC BY 1.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Cloud_forest_panama_1.jpg', detail: 'High forested mountains rich in wildlife, shared with Panama.', wiki: 'https://en.wikipedia.org/wiki/La_Amistad_International_Park' },
{ name: 'Cocos Island National Park', place: 'Pacific Ocean', inscribed: '1997', image: cocos, imageCredit: 'J RAWLS, CC BY 2.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Isla_del_coco.jpg', detail: 'A far-off rainforest island whose waters teem with sharks.', wiki: 'https://en.wikipedia.org/wiki/Cocos_Island' },
{ name: 'Area de Conservación Guanacaste', place: 'Guanacaste', inscribed: '1999', image: guanacaste, imageCredit: 'cyph3r [2], CC BY-SA 2.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Guanacaste_National_Park.jpg', detail: 'Land and sea from the Pacific over volcanoes to the Caribbean side, with rare dry forest.', wiki: 'https://en.wikipedia.org/wiki/Area_de_Conservaci%C3%B3n_Guanacaste_World_Heritage_Site' },
{ name: 'Stone Spheres of the Diquís', place: 'Puntarenas', inscribed: '2014', image: spheres, imageCredit: 'Axxis10, CC BY-SA 3.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Parque_de_las_Esferas_de_Costa_Rica.JPG', detail: 'Ancient settlements with mounds and great carved stone balls.', wiki: 'https://en.wikipedia.org/wiki/Stone_spheres_of_Costa_Rica' },
{ name: 'Corcovado and Caño Island', place: 'Osa Peninsula', inscribed: 'Not inscribed', image: corcovado, imageCredit: 'Julio-César Chávez, CC BY 4.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Sirena_Station_at_Corcovado_National_Park_Costa_Rica.jpg', detail: 'Lowland rainforest meeting the sea, proposed for the list.', wiki: 'https://en.wikipedia.org/wiki/Corcovado_National_Park' },
{ name: 'National Theatre', place: 'San José', inscribed: 'Not inscribed', image: teatro, imageCredit: 'AndSalx95, CC BY-SA 4.0', imagePage: 'https://commons.wikimedia.org/wiki/File:National_Theatre_of_Costa_Rica_-_October_2023.jpg', detail: 'An ornate theatre of the 1890s, built with coffee money.', wiki: 'https://en.wikipedia.org/wiki/National_Theatre_of_Costa_Rica' },
] };
