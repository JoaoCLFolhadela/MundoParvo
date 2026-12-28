import type { Culture } from '../../types';
// Photos: Wikimedia Commons, credited on each card
import memorial from './heritage/memorial.jpg';
import nyungwe from './heritage/nyungwe.jpg';
import volcanoes from './heritage/volcanoes.jpg';
import nyanza from './heritage/nyanza.jpg';
import museum from './heritage/museum.jpg';
import akagera from './heritage/akagera.jpg';

export const heritage: NonNullable<Culture['heritage']> = { total: 2, note: 'Rwanda has two World Heritage sites. The other cards are well-known places that are not inscribed.', source: { name: 'UNESCO World Heritage Centre: Rwanda', url: 'https://whc.unesco.org/en/statesparties/rw' }, sites: [
{ name: "Memorial sites of the Genocide", place: "Nyamata, Murambi, Gisozi and Bisesero", inscribed: "2023", image: memorial, imageCredit: 'Hanay, CC BY-SA 3.0', imagePage: 'https://commons.wikimedia.org/wiki/File:%D7%90%D7%AA%D7%A8_%D7%94%D7%94%D7%A0%D7%A6%D7%97%D7%94_%D7%9C%D7%A8%D7%A6%D7%97_%D7%94%D7%A2%D7%9D_%D7%91%D7%A8%D7%95%D7%90%D7%A0%D7%93%D7%94_%D7%91%D7%A7%D7%99%D7%92%D7%90%D7%9C%D7%99_12.jpg', detail: "Four places of remembrance for the victims of the 1994 genocide against the Tutsi.", wiki: 'https://en.wikipedia.org/wiki/Kigali_Genocide_Memorial' },
{ name: "Nyungwe National Park", place: "South-west", inscribed: "2023", image: nyungwe, imageCredit: 'Dusabinemaclaire, CC BY-SA 4.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Nyungwe_canopywalk-way_View.jpg', detail: "An old mountain rainforest with chimpanzees, many other primates and rare birds.", wiki: 'https://en.wikipedia.org/wiki/Nyungwe_Forest' },
{ name: "Volcanoes National Park", place: "North-west", inscribed: "Not inscribed", image: volcanoes, imageCredit: 'Charles J. Sharp, CC BY-SA 4.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Mountain_gorilla_(Gorilla_beringei_beringei)_female_with_baby.jpg', detail: "Forested Virunga volcanoes that shelter mountain gorillas and golden monkeys.", wiki: 'https://en.wikipedia.org/wiki/Volcanoes_National_Park_(Rwanda)' },
{ name: "King's Palace Museum", place: "Nyanza", inscribed: "Not inscribed", image: nyanza, imageCredit: 'Amakuru, CC BY-SA 3.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Rwanda_Nyanza_Mwami_Palace.jpg', detail: "A rebuilt royal house of thatch, kept with a herd of long-horned cattle.", wiki: 'https://en.wikipedia.org/wiki/King%27s_Palace_Museum' },
{ name: "Ethnographic Museum", place: "Huye", inscribed: "Not inscribed", image: museum, imageCredit: 'Amakuru, CC BY-SA 3.0', imagePage: 'https://commons.wikimedia.org/wiki/File:RwandaNationalMuseum.jpg', detail: "A museum of tools, crafts and daily life, opened in 1989.", wiki: 'https://en.wikipedia.org/wiki/Ethnographic_Museum_(Rwanda)' },
{ name: "Akagera National Park", place: "East", inscribed: "Not inscribed", image: akagera, imageCredit: 'Louis Dewame, CC BY 3.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Parc_National_d%27Akagera.jpg', detail: "Savanna, hills and swamp lakes where lions and rhinos have been brought back.", wiki: 'https://en.wikipedia.org/wiki/Akagera_National_Park' },
] };
