import type { Culture } from '../../types';
// Photos: Wikimedia Commons, credited on each card
import itchankala from './heritage/itchankala.jpg';
import bukhara from './heritage/bukhara.jpg';
import shakhrisabz from './heritage/shakhrisabz.jpg';
import samarkand from './heritage/samarkand.jpg';
import tianshan from './heritage/tianshan.jpg';
import modernism from './heritage/modernism.jpg';

export const heritage: NonNullable<Culture['heritage']> = { total: 8, source: {"name": "Wikipedia: List of World Heritage Sites in Uzbekistan", "url": "https://en.wikipedia.org/wiki/List_of_World_Heritage_Sites_in_Uzbekistan"}, sites: [
 { "name": "Itchan Kala", "place": "Khiva, Khorezm", "inscribed": "1990", "image": itchankala, "imageCredit": 'Bgag, CC0', "imagePage": 'https://commons.wikimedia.org/wiki/File:Islam_Khodja_Madrasa_01.jpg', "detail": "The walled inner town of Khiva, packed with tiled minarets and madrasas.", "wiki": "https://en.wikipedia.org/wiki/Itchan_Kala" },
 { "name": "Historic Centre of Bukhara", "place": "Bukhara", "inscribed": "1993", "image": bukhara, "imageCredit": 'Euyasik, CC BY-SA 3.0', "imagePage": 'https://commons.wikimedia.org/wiki/File:Kalon-Ensemble_Buchara.jpg', "detail": "A Silk Road city of domed bazaars, mosques and the Kalon minaret.", "wiki": "https://en.wikipedia.org/wiki/Bukhara" },
 { "name": "Historic Centre of Shakhrisabz", "place": "Qashqadaryo", "inscribed": "2000", "image": shakhrisabz, "imageCredit": 'SAKRI, CC BY-SA 4.0', "imagePage": 'https://commons.wikimedia.org/wiki/File:Oq_Saroy,_Qashqadaryo_viloyati,_Shahrisabz,_O%60rda_MFY,_Shahrisabz_Tarixiy_markazi._3.jpg', "detail": "Timur’s home town, with the vast ruined gate of his White Palace.", "wiki": "https://en.wikipedia.org/wiki/Shakhrisabz" },
 { "name": "Samarkand: Crossroad of Cultures", "place": "Samarkand", "inscribed": "2001", "image": samarkand, "imageCredit": 'Registan_-_Gusjer.jpg : Gustavo Jeronimo from Aranjuez, Spai, CC BY 2.0', "imagePage": 'https://commons.wikimedia.org/wiki/File:RegistanSquare_Samarkand.jpg', "detail": "The Registan, Timur’s tomb and the avenue of tombs at Shah-i-Zinda.", "wiki": "https://en.wikipedia.org/wiki/Registan" },
 { "name": "Western Tien-Shan", "place": "Tashkent region", "inscribed": "2016", "image": tianshan, "imageCredit": 'Jabez at English Wikipedia, Public domain', "imagePage": 'https://commons.wikimedia.org/wiki/File:Greater_Chimgan_Mountain.JPG', "detail": "Mountain forests rich in wild fruit and nut trees, shared with Kazakhstan and Kyrgyzstan.", "wiki": "https://en.wikipedia.org/wiki/Chatkal_Range" },
 { "name": "Tashkent Modernist Architecture", "place": "Tashkent", "inscribed": "2026", "image": modernism, "imageCredit": 'Theklan, CC BY-SA 4.0', "imagePage": 'https://commons.wikimedia.org/wiki/File:Chorsu_Market_general_view.jpg', "detail": "Boldly patterned public buildings raised from the 1960s, many after the great earthquake.", "wiki": "https://en.wikipedia.org/wiki/Chorsu_Bazaar" },
] };
