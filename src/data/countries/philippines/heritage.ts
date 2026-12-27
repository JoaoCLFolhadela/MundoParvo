import type { Culture } from '../../types';
// Photos: Wikimedia Commons, credited on each card
import baroque from './heritage/baroque.jpg';
import tubbataha from './heritage/tubbataha.jpg';
import terraces from './heritage/terraces.jpg';
import vigan from './heritage/vigan.jpg';
import river from './heritage/river.jpg';
import hamiguitan from './heritage/hamiguitan.jpg';

export const heritage: NonNullable<Culture['heritage']> = { total: 6, source: { name: 'UNESCO: Philippines', url: 'https://whc.unesco.org/en/statesparties/ph' }, sites: [
{ name: 'Baroque Churches of the Philippines', place: 'Luzon and Panay', inscribed: '1993', image: baroque, imageCredit: 'Luzviminda7641, CC0', imagePage: 'https://commons.wikimedia.org/wiki/File:Paoay_Church_and_Bell_Tower.jpg', detail: 'Four stone churches of the Spanish era, built heavy to stand up to earthquakes.', wiki: 'https://en.wikipedia.org/wiki/Baroque_Churches_of_the_Philippines' },
{ name: 'Tubbataha Reefs Natural Park', place: 'Sulu Sea', inscribed: '1993', image: tubbataha, imageCredit: 'Simon Hefti, Schweiz ( de:User:Nikswieweg ), CC BY-SA 3.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Tubbataha_Shark.jpg', detail: 'Remote coral atolls with sharks, turtles and nesting seabirds.', wiki: 'https://en.wikipedia.org/wiki/Tubbataha_Reef' },
{ name: 'Rice Terraces of the Philippine Cordilleras', place: 'Ifugao', inscribed: '1995', image: terraces, imageCredit: 'Seventide, CC BY-SA 4.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Batad_Rice_Terraces,_Ifugao_Province,_Philippines.jpg', detail: 'Mountain fields carved and watered by hand over centuries.', wiki: 'https://en.wikipedia.org/wiki/Rice_Terraces_of_the_Philippine_Cordilleras' },
{ name: 'Historic City of Vigan', place: 'Ilocos Sur', inscribed: '1999', image: vigan, imageCredit: 'Allan Jay Quesada, CC BY-SA 4.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Allan_Jay_Quesada_-_Vigan_Cathedral_001.jpg', detail: 'A Spanish colonial trading town with cobbled streets and old merchant houses.', wiki: 'https://en.wikipedia.org/wiki/Vigan' },
{ name: 'Puerto-Princesa Subterranean River National Park', place: 'Palawan', inscribed: '1999', image: river, imageCredit: 'Ron Van Oers, CC BY-SA 3.0 igo', imagePage: 'https://commons.wikimedia.org/wiki/File:Puerto-Princesa_Subterranean_River_National_Park-112012.jpg', detail: 'A river running through a great limestone cave to the sea.', wiki: 'https://en.wikipedia.org/wiki/Puerto_Princesa_Subterranean_River_National_Park' },
{ name: 'Mount Hamiguitan Range Wildlife Sanctuary', place: 'Davao Oriental', inscribed: '2014', image: hamiguitan, imageCredit: 'Kleomarlo, CC BY-SA 3.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Mount_Hamiguitan_peak.JPG', detail: 'A mountain with a forest of dwarf trees and many species found nowhere else.', wiki: 'https://en.wikipedia.org/wiki/Mount_Hamiguitan' },
] };
