import type { Culture } from '../../types';
// Photos: Wikimedia Commons, credited on each card
import nimba from './heritage/nimba.jpg';
import tai from './heritage/tai.jpg';
import comoe from './heritage/comoe.jpg';
import bassam from './heritage/bassam.jpg';
import mosques from './heritage/mosques.jpg';
import basilica from './heritage/basilica.jpg';

export const heritage: NonNullable<Culture['heritage']> = { total: 5, note: 'Côte d’Ivoire has five World Heritage sites. The last card is a well-known place that is not inscribed.', source: { name: 'Wikipedia: List of World Heritage Sites in Côte d’Ivoire', url: 'https://en.wikipedia.org/wiki/List_of_World_Heritage_Sites_in_C%C3%B4te_d%27Ivoire' }, sites: [
{ name: 'Mount Nimba Strict Nature Reserve', place: 'Western border', inscribed: '1981', image: nimba, imageCredit: 'Yakoo1986, CC BY-SA 4.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Nimba_Range.jpg', detail: 'A mountain ridge with rare life, including toads that give birth to live young. Shared with Guinea.', wiki: 'https://en.wikipedia.org/wiki/Mount_Nimba_Strict_Nature_Reserve' },
{ name: 'Taï National Park', place: 'Southwest', inscribed: '1982', image: tai, imageCredit: 'yakovlev.alexey from Moscow, Russia, CC BY-SA 2.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Ta%C3%AF_National_Park_(24148248710).jpg', detail: 'Old rainforest with chimpanzees and pygmy hippos.', wiki: 'https://en.wikipedia.org/wiki/Taï_National_Park' },
{ name: 'Comoé National Park', place: 'Northeast', inscribed: '1983', image: comoe, imageCredit: 'ETF89, CC BY-SA 4.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Comoe_savannah.jpg', detail: 'A vast park of savanna and river forest.', wiki: 'https://en.wikipedia.org/wiki/Comoé_National_Park' },
{ name: 'Historic Town of Grand-Bassam', place: 'Sud-Comoé', inscribed: '2012', image: bassam, imageCredit: 'Joker-x http://fr.wikipedia.org/wiki/User:Joker-x, CC BY-SA 3.0', imagePage: 'https://commons.wikimedia.org/wiki/File:800px-Grand-Bassam.jpg', detail: 'The first colonial capital, with old trading houses between lagoon and sea.', wiki: 'https://en.wikipedia.org/wiki/Grand-Bassam' },
{ name: 'Sudanese-style mosques', place: 'Northern Côte d’Ivoire', inscribed: '2021', image: mosques, imageCredit: 'Ivoire8, CC BY-SA 3.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Kong3.jpg', detail: 'Small earthen mosques bristling with timber posts.', wiki: 'https://en.wikipedia.org/wiki/Sudanese_style_mosques_in_northern_Côte_d\'Ivoire' },
{ name: 'Basilica of Our Lady of Peace', place: 'Yamoussoukro', inscribed: 'Not inscribed', image: basilica, imageCredit: 'Didierwiki, CC0', imagePage: 'https://commons.wikimedia.org/wiki/File:Portail_de_Basilique_notre_Dame_de_la_Paix_de_Yamoussoukro.jpg', detail: 'A giant domed church rising from the capital, consecrated in 1990.', wiki: 'https://en.wikipedia.org/wiki/Basilica_of_Our_Lady_of_Peace' },
] };
