import type { Culture } from '../../types';
// Photos: Wikimedia Commons, credited on each card
import djenne from './heritage/djenne.jpg';
import timbuktu from './heritage/timbuktu.jpg';
import bandiagara from './heritage/bandiagara.jpg';
import askia from './heritage/askia.jpg';
import boucleDuBaoule from './heritage/boucle-du-baoule.jpg';
import esSouk from './heritage/es-souk.jpg';

export const heritage: NonNullable<Culture['heritage']> = { total: 4, note: 'The country has four World Heritage sites. The other cards are on the tentative list, not inscribed.', source: { name: 'Wikipedia: List of World Heritage Sites in Mali', url: 'https://en.wikipedia.org/wiki/List_of_World_Heritage_Sites_in_Mali' }, sites: [
{ name: "Old Towns of Djenné", place: "Mopti region", inscribed: "1988", image: djenne, imageCredit: 'Ruud Zwart, CC BY-SA 3.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Djenne_great_mud_mosque.jpg', detail: "Earthen houses and the great mud-brick mosque, replastered by the townspeople each year.", wiki: "https://en.wikipedia.org/wiki/Djenn%C3%A9" },
{ name: "Timbuktu", place: "Timbuktu region", inscribed: "1988", image: timbuktu, imageCredit: 'KaTeznik, CC BY-SA 2.0 fr', imagePage: 'https://commons.wikimedia.org/wiki/File:Djingareiber_cour.jpg', detail: "Mud mosques and manuscript libraries of a desert city of learning.", wiki: "https://en.wikipedia.org/wiki/Timbuktu" },
{ name: "Cliff of Bandiagara (Land of the Dogons)", place: "Bandiagara region", inscribed: "1989", image: bandiagara, imageCredit: 'Timm Guenther, CC BY-SA 3.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Les_Falaises_de_Bandiagara.jpg', detail: "Villages, granaries and old cliff dwellings along a long sandstone escarpment.", wiki: "https://en.wikipedia.org/wiki/Bandiagara_Escarpment" },
{ name: "Tomb of Askia", place: "Gao", inscribed: "2004", image: askia, imageCredit: 'Taguelmoust, CC BY-SA 3.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Askia.jpg', detail: "A stepped earthen pyramid linked to Askia Muhammad, ruler of Songhai.", wiki: "https://en.wikipedia.org/wiki/Tomb_of_Askia" },
{ name: "Boucle du Baoulé", place: "Kayes and Koulikoro", inscribed: "Not inscribed", image: boucleDuBaoule, imageCredit: '', detail: "Savanna along a bend of the Baoulé River, with old sites and wildlife.", wiki: "https://en.wikipedia.org/wiki/Boucle_du_Baoul%C3%A9_National_Park" },
{ name: "Es-Souk", place: "Kidal region", inscribed: "Not inscribed", image: esSouk, imageCredit: '', detail: "Ruins of the medieval caravan town of Tadmakka, among rock carvings.", wiki: "https://en.wikipedia.org/wiki/Essouk" },
] };
