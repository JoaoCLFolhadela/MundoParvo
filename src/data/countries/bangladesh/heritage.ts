import type { Culture, HeritageSite } from '../../types';
// Photos: Wikimedia Commons, credited on each card
import bagerhat from './heritage/bagerhat.jpg';
import paharpur from './heritage/paharpur.jpg';
import sundarbans from './heritage/sundarbans.jpg';
import lalbagh from './heritage/lalbagh.jpg';
import mahasthangarh from './heritage/mahasthangarh.jpg';
import kantajew from './heritage/kantajew.jpg';

const LIST = { name: 'UNESCO World Heritage Centre: Bangladesh', url: 'https://whc.unesco.org/en/statesparties/bd/' };

const site = (name: string, place: string, inscribed: string, image: string, detail: string, article: string, imageCredit: string, imagePage: string): HeritageSite =>
  ({ name, place, inscribed, image, imageCredit, imagePage, detail, wiki: `https://en.wikipedia.org/wiki/${article}` });

export const heritage: NonNullable<Culture['heritage']> = { total: 3, note: 'Three sites are listed; the others shown are notable places.', source: LIST, sites: [
site('Historic Mosque City of Bagerhat', 'Khulna', '1985', bagerhat, 'A lost 15th-century town of brick mosques, led by the many-domed Sixty Dome Mosque.', 'Mosque_City_of_Bagerhat', 'মোয়ায মাহমুদ, CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Sixty_Dome_Mosque,Bagerhat.jpg'),
site('Buddhist Vihara at Paharpur', 'Naogaon', '1985', paharpur, 'Ruins of a great monastery built around a cross-shaped temple some 1,200 years ago.', 'Somapura_Mahavihara', 'Abdulmominbd, CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Paharpur_Buddhist_Bihar.jpg'),
site('The Sundarbans', 'Southwest coast', '1997', sundarbans, 'Tidal mangrove forest where tigers, crocodiles and river dolphins live.', 'Sundarbans', 'Shihabur Rahman, CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Save_the_sundarbans_20.jpg'),
site('Lalbagh Fort', 'Dhaka', 'Not inscribed', lalbagh, 'An unfinished 17th-century Mughal fort with gardens in the old city.', 'Lalbagh_Fort', 'Farha Fawzia Atashi, CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:%E0%A6%B2%E0%A6%BE%E0%A6%B2_%E0%A6%95%E0%A7%87%E0%A6%B2%E0%A7%8D%E0%A6%B2%E0%A6%BE%E0%A6%B0_%E0%A6%AE%E0%A6%BE%E0%A6%AF%E0%A6%BC%E0%A6%BE.jpg'),
site('Mahasthangarh', 'Bogura', 'Not inscribed', mahasthangarh, 'The walled remains of ancient Pundranagara, among the oldest cities found in the country.', 'Mahasthangarh', 'Picture taken by P.K.Niyogi , people removed by GreenCompute, CC0', 'https://commons.wikimedia.org/wiki/File:BD_Mahasthangarh1_without_people.jpg'),
site('Kantajew Temple', 'Dinajpur', 'Not inscribed', kantajew, 'An 18th-century Hindu temple covered in terracotta scenes.', 'Kantajew_Temple', 'Shahnoor Habib Munmun, CC BY 3.0', 'https://commons.wikimedia.org/wiki/File:Kantaji_Temple_Dinajpur_Bangladesh_(12).JPG'),
] };
