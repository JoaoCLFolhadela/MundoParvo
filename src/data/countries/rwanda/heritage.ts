import type { Culture } from '../../types';
// Photos: Wikimedia Commons, credited on each card
import memorial from './heritage/memorial.jpg';
import nyungwe from './heritage/nyungwe.jpg';
import volcanoes from './heritage/volcanoes.jpg';
import nyanza from './heritage/nyanza.jpg';
import museum from './heritage/museum.jpg';
import akagera from './heritage/akagera.jpg';

export const heritage: NonNullable<Culture['heritage']> = { total: 2, note: 'Rwanda has two World Heritage sites. The other cards are well-known places that are not inscribed.', source: { name: 'UNESCO World Heritage Centre: Rwanda', url: 'https://whc.unesco.org/en/statesparties/rw' }, sites: [
{ name: "Memorial sites of the Genocide", place: "Nyamata, Murambi, Gisozi and Bisesero", inscribed: "2023", image: memorial, imageCredit: 'CREDIT_memorial', imagePage: 'PAGE_memorial', detail: "Four places of remembrance for the victims of the 1994 genocide against the Tutsi.", wiki: 'https://en.wikipedia.org/wiki/Kigali_Genocide_Memorial' },
{ name: "Nyungwe National Park", place: "South-west", inscribed: "2023", image: nyungwe, imageCredit: 'CREDIT_nyungwe', imagePage: 'PAGE_nyungwe', detail: "An old mountain rainforest with chimpanzees, many other primates and rare birds.", wiki: 'https://en.wikipedia.org/wiki/Nyungwe_Forest' },
{ name: "Volcanoes National Park", place: "North-west", inscribed: "Not inscribed", image: volcanoes, imageCredit: 'CREDIT_volcanoes', imagePage: 'PAGE_volcanoes', detail: "Forested Virunga volcanoes that shelter mountain gorillas and golden monkeys.", wiki: 'https://en.wikipedia.org/wiki/Volcanoes_National_Park_(Rwanda)' },
{ name: "King's Palace Museum", place: "Nyanza", inscribed: "Not inscribed", image: nyanza, imageCredit: 'CREDIT_nyanza', imagePage: 'PAGE_nyanza', detail: "A rebuilt royal house of thatch, kept with a herd of long-horned cattle.", wiki: 'https://en.wikipedia.org/wiki/King%27s_Palace_Museum' },
{ name: "Ethnographic Museum", place: "Huye", inscribed: "Not inscribed", image: museum, imageCredit: 'CREDIT_museum', imagePage: 'PAGE_museum', detail: "A museum of tools, crafts and daily life, opened in 1989.", wiki: 'https://en.wikipedia.org/wiki/Ethnographic_Museum_(Rwanda)' },
{ name: "Akagera National Park", place: "East", inscribed: "Not inscribed", image: akagera, imageCredit: 'CREDIT_akagera', imagePage: 'PAGE_akagera', detail: "Savanna, hills and swamp lakes where lions and rhinos have been brought back.", wiki: 'https://en.wikipedia.org/wiki/Akagera_National_Park' },
] };
