import type { Culture } from '../../types';
// Photos: Wikimedia Commons, credited on each card
import memphis from './heritage/memphis.jpg';
import thebes from './heritage/thebes.jpg';
import nubia from './heritage/nubia.jpg';
import cairo from './heritage/cairo.jpg';
import catherine from './heritage/catherine.jpg';
import whales from './heritage/whales.jpg';

export const heritage: NonNullable<Culture['heritage']> = { total: 7, source: { name: 'Wikipedia: List of World Heritage Sites in Egypt', url: 'https://en.wikipedia.org/wiki/List_of_World_Heritage_Sites_in_Egypt' }, sites: [
{ name: 'Memphis and its Necropolis', place: 'Giza to Dahshur', inscribed: '1979', image: memphis, imageCredit: 'Ricardo Liberato, CC BY-SA 2.0', imagePage: 'https://commons.wikimedia.org/wiki/File:All_Gizah_Pyramids.jpg', detail: 'The pyramid fields of the old capital, including Giza and Saqqara.', wiki: 'https://en.wikipedia.org/wiki/Giza_pyramid_complex' },
{ name: 'Ancient Thebes', place: 'Luxor', inscribed: '1979', image: thebes, imageCredit: 'Ad Meskens, CC BY-SA 3.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Pylons_and_obelisk_Luxor_temple.JPG', detail: 'The temples of Luxor and Karnak and the royal tombs across the river.', wiki: 'https://en.wikipedia.org/wiki/Thebes,_Egypt' },
{ name: 'Nubian Monuments', place: 'Abu Simbel to Philae', inscribed: '1979', image: nubia, imageCredit: 'Diego Delso, CC BY-SA 4.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Templo_de_Rams%C3%A9s_II,_Abu_Simbel,_Egipto,_2022-04-02,_DD_26-28_HDR.jpg', detail: 'Temples saved from the waters of Lake Nasser, led by the colossi of Ramses II.', wiki: 'https://en.wikipedia.org/wiki/Abu_Simbel' },
{ name: 'Historic Cairo', place: 'Cairo', inscribed: '1979', image: cairo, imageCredit: 'Mohamed abdelzaher, CC BY-SA 4.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Qalawun_Complex_morning.jpg', detail: 'A dense old city of mosques, schools, markets and city gates.', wiki: 'https://en.wikipedia.org/wiki/Islamic_Cairo' },
{ name: 'Saint Catherine Area', place: 'South Sinai', inscribed: '2002', image: catherine, imageCredit: 'Berthold Werner, CC BY-SA 3.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Katharinenkloster_Sinai_BW_2.jpg', detail: 'An ancient walled monastery below the mountain where tradition says Moses received the Law.', wiki: 'https://en.wikipedia.org/wiki/Saint_Catherine%27s_Monastery' },
{ name: 'Wadi Al-Hitan (Whale Valley)', place: 'Faiyum', inscribed: '2005', image: whales, imageCredit: 'AhmedMosaad, CC BY-SA 4.0', imagePage: 'https://commons.wikimedia.org/wiki/File:The_whales_fossils_at_Wadi_El-Hitan,_Egypt_2017.jpg', detail: 'Whale skeletons lying in the desert sand, from a time when it was sea.', wiki: 'https://en.wikipedia.org/wiki/Wadi_al_Hitan' },
] };
