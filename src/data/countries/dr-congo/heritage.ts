import type { Culture } from '../../types';
import virunga from './heritage/virunga.jpg';
import garamba from './heritage/garamba.jpg';
import kahuzi from './heritage/kahuzi.jpg';
import salonga from './heritage/salonga.jpg';
import okapi from './heritage/okapi.jpg';
import matupiCave from './heritage/matupi-cave.jpg';

export const heritage: NonNullable<Culture['heritage']> = { total: 5, note: 'DR Congo has five World Heritage sites. The last card is a place on the tentative list.', source: {"name": "Wikipedia: List of World Heritage Sites in the Democratic Republic of the Congo", "url": "https://en.wikipedia.org/wiki/List_of_World_Heritage_Sites_in_the_Democratic_Republic_of_the_Congo"}, sites: [
{ "name": "Virunga National Park", "place": "North Kivu", "inscribed": "1979", "imageCredit": 'Yvette Kaboza, CC BY-SA 3.0 igo', "imagePage": 'https://commons.wikimedia.org/wiki/File:Virunga_National_Park-107997.jpg', "detail": "Volcanoes, savanna and snowy peaks, home to mountain gorillas.", "wiki": "https://en.wikipedia.org/wiki/Virunga_National_Park", "image": virunga },
{ "name": "Garamba National Park", "place": "Haut-Uele", "inscribed": "1980", "imageCredit": 'Nuria Ortega, CC BY-SA 3.0', "imagePage": 'https://commons.wikimedia.org/wiki/File:Garamba_National_Park_overhead.jpg', "detail": "Savanna with elephants and giraffes near South Sudan.", "wiki": "https://en.wikipedia.org/wiki/Garamba_National_Park", "image": garamba },
{ "name": "Kahuzi-Biéga National Park", "place": "South Kivu", "inscribed": "1980", "imageCredit": 'Lydie maliki, CC BY-SA 4.0', "imagePage": 'https://commons.wikimedia.org/wiki/File:PXL_20230311_111951731.jpg', "detail": "Forest around two dead volcanoes, a refuge of eastern lowland gorillas.", "wiki": "https://en.wikipedia.org/wiki/Kahuzi-Bi%C3%A9ga_National_Park", "image": kahuzi },
{ "name": "Salonga National Park", "place": "Central basin", "inscribed": "1984", "imageCredit": 'Radio Okapi, CC BY 2.0', "imagePage": 'https://commons.wikimedia.org/wiki/File:La_rivi%C3%A8re_Lulilaka,_parc_national_de_Salonga,_2005.jpg', "detail": "One of the largest rainforest reserves, home to bonobos.", "wiki": "https://en.wikipedia.org/wiki/Salonga_National_Park", "image": salonga },
{ "name": "Okapi Wildlife Reserve", "place": "Ituri", "inscribed": "1996", "imageCredit": 'J. Doremus, Public domain', "imagePage": 'https://commons.wikimedia.org/wiki/File:Epulu_Okapi_Reserve.jpg', "detail": "Forest that shelters the okapi, a striped relative of the giraffe.", "wiki": "https://en.wikipedia.org/wiki/Okapi_Wildlife_Reserve", "image": okapi },
{"name": "Matupi Cave", "place": "Ituri", "inscribed": "Tentative list", image: matupiCave, imageCredit: '', "detail": "A cave with very old traces of Stone Age people and their tiny stone tools.", "wiki": "https://en.wikipedia.org/wiki/Matupi_Cave"},
] };
