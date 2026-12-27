import type { Culture, HeritageSite } from '../../types';
// Photos: Wikimedia Commons, credited on each card
import bagerhat from './heritage/bagerhat.jpg';
import paharpur from './heritage/paharpur.jpg';
import sundarbans from './heritage/sundarbans.jpg';
import lalbagh from './heritage/lalbagh.jpg';
import mahasthangarh from './heritage/mahasthangarh.jpg';
import kantajew from './heritage/kantajew.jpg';

const LIST = { name: 'UNESCO World Heritage Centre: Bangladesh', url: 'https://whc.unesco.org/en/statesparties/bd/' };

const site = (name: string, place: string, inscribed: string, image: string, key: string, detail: string, article: string): HeritageSite =>
  ({ name, place, inscribed, image, imageCredit: `CREDIT_${key}`, imagePage: `PAGE_${key}`, detail, wiki: `https://en.wikipedia.org/wiki/${article}` });

export const heritage: NonNullable<Culture['heritage']> = { total: 3, note: 'Three sites are listed; the others shown are notable places.', source: LIST, sites: [
site('Historic Mosque City of Bagerhat', 'Khulna', '1985', bagerhat, 'bagerhat', 'A lost 15th-century town of brick mosques, led by the many-domed Sixty Dome Mosque.', 'Mosque_City_of_Bagerhat'),
site('Buddhist Vihara at Paharpur', 'Naogaon', '1985', paharpur, 'paharpur', 'Ruins of a great monastery built around a cross-shaped temple some 1,200 years ago.', 'Somapura_Mahavihara'),
site('The Sundarbans', 'Southwest coast', '1997', sundarbans, 'sundarbans', 'Tidal mangrove forest where tigers, crocodiles and river dolphins live.', 'Sundarbans'),
site('Lalbagh Fort', 'Dhaka', 'Not inscribed', lalbagh, 'lalbagh', 'An unfinished 17th-century Mughal fort with gardens in the old city.', 'Lalbagh_Fort'),
site('Mahasthangarh', 'Bogura', 'Not inscribed', mahasthangarh, 'mahasthangarh', 'The walled remains of ancient Pundranagara, among the oldest cities found in the country.', 'Mahasthangarh'),
site('Kantajew Temple', 'Dinajpur', 'Not inscribed', kantajew, 'kantajew', 'An 18th-century Hindu temple covered in terracotta scenes.', 'Kantajew_Temple'),
] };
