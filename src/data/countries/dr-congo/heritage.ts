import type { Culture } from '../../types';
import virunga from './heritage/virunga.jpg';
import garamba from './heritage/garamba.jpg';
import kahuzi from './heritage/kahuzi.jpg';
import salonga from './heritage/salonga.jpg';
import okapi from './heritage/okapi.jpg';

export const heritage: NonNullable<Culture['heritage']> = { total: 5, note: 'DR Congo has five World Heritage sites. The last card is a place on the tentative list.', source: {"name": "Wikipedia: List of World Heritage Sites in the Democratic Republic of the Congo", "url": "https://en.wikipedia.org/wiki/List_of_World_Heritage_Sites_in_the_Democratic_Republic_of_the_Congo"}, sites: [
{ "name": "Virunga National Park", "place": "North Kivu", "inscribed": "1979", "imageCredit": "CREDIT_virunga", "imagePage": "PAGE_virunga", "detail": "Volcanoes, savanna and snowy peaks, home to mountain gorillas.", "wiki": "https://en.wikipedia.org/wiki/Virunga_National_Park", "image": virunga },
{ "name": "Garamba National Park", "place": "Haut-Uele", "inscribed": "1980", "imageCredit": "CREDIT_garamba", "imagePage": "PAGE_garamba", "detail": "Savanna with elephants and giraffes near South Sudan.", "wiki": "https://en.wikipedia.org/wiki/Garamba_National_Park", "image": garamba },
{ "name": "Kahuzi-Biéga National Park", "place": "South Kivu", "inscribed": "1980", "imageCredit": "CREDIT_kahuzi", "imagePage": "PAGE_kahuzi", "detail": "Forest around two dead volcanoes, a refuge of eastern lowland gorillas.", "wiki": "https://en.wikipedia.org/wiki/Kahuzi-Bi%C3%A9ga_National_Park", "image": kahuzi },
{ "name": "Salonga National Park", "place": "Central basin", "inscribed": "1984", "imageCredit": "CREDIT_salonga", "imagePage": "PAGE_salonga", "detail": "One of the largest rainforest reserves, home to bonobos.", "wiki": "https://en.wikipedia.org/wiki/Salonga_National_Park", "image": salonga },
{ "name": "Okapi Wildlife Reserve", "place": "Ituri", "inscribed": "1996", "imageCredit": "CREDIT_okapi", "imagePage": "PAGE_okapi", "detail": "Forest that shelters the okapi, a striped relative of the giraffe.", "wiki": "https://en.wikipedia.org/wiki/Okapi_Wildlife_Reserve", "image": okapi },
{"name": "Matupi Cave", "place": "Ituri", "inscribed": "Tentative list", "detail": "A cave with very old traces of Stone Age people and their tiny stone tools.", "wiki": "https://en.wikipedia.org/wiki/Matupi_Cave"},
] };
