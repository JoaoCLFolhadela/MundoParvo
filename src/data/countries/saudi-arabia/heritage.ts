import type { Culture } from '../../types';
// Photos: Wikimedia Commons, credited on each card
import hegra from './heritage/hegra.jpg';
import turaif from './heritage/turaif.jpg';
import jeddah from './heritage/jeddah.jpg';
import hail from './heritage/hail.jpg';
import ahsa from './heritage/ahsa.jpg';
import hima from './heritage/hima.jpg';
import uruq from './heritage/uruq.jpg';
import faw from './heritage/faw.jpg';

export const heritage: NonNullable<Culture['heritage']> = { total: 8, source: { name: "Wikipedia: List of World Heritage Sites in Saudi Arabia", url: "https://en.wikipedia.org/wiki/List_of_World_Heritage_Sites_in_Saudi_Arabia" }, sites: [
{ name: "Hegra (al-Hijr)", place: "AlUla", inscribed: "2008", image: hegra, imageCredit: 'Richard.hargas, CC BY-SA 4.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Qasr_al_Farid.JPG', detail: "Monumental Nabataean tombs carved into sandstone.", visitors: { count: 318000, qualifier: 'over', year: '2025', confidence: 'official', covers: 'all of AlUla', source: { name: 'Royal Commission for AlUla, via Al Arabiya', url: 'https://www.alarabiya.net/saudi-today/2026/09/29/%D8%A7%D9%84%D8%B9%D9%84%D8%A7-%D8%A7%D9%83%D8%AB%D8%B1-%D9%85%D9%86-318-%D8%A7%D9%84%D9%81-%D8%B2%D8%A7%D8%A6%D8%B1-%D9%81%D9%8A-2025-%D9%88%D8%AA%D8%AD%D9%88%D9%84-%D8%A7%D9%84%D9%89-%D9%88%D8%AC%D9%87%D8%A9-%D8%B3%D9%8A%D8%A7%D8%AD%D9%8A%D8%A9-%D8%B7%D9%88%D8%A7%D9%84-%D8%A7%D9%84%D8%B9%D8%A7%D9%85' } } },
{ name: "At-Turaif District", place: "Diriyah", inscribed: "2010", image: turaif, imageCredit: 'Heritage Commission, CC BY-SA 4.0', imagePage: 'https://commons.wikimedia.org/wiki/File:%D9%82%D8%B5%D8%B1_%D8%B3%D9%84%D9%88%D9%89.jpg', detail: "Mud-brick palaces of the first Saudi state." },
{ name: "Historic Jeddah", place: "Jeddah", inscribed: "2014", image: jeddah, imageCredit: 'Francisco Anzola, CC BY 2.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Old_Jeddah_(Al_Balad)_architecture_3_Feb_2022.jpg', detail: "Tall coral-stone houses with carved wooden balconies on the old pilgrim route." },
{ name: "Rock Art in the Hail Region", place: "Hail Province", inscribed: "2015", image: hail, imageCredit: 'NASA, Public domain', imagePage: 'https://commons.wikimedia.org/wiki/File:ISS-64_Jubba_with_Nefud_Desert,_Saudi_Arabia.jpg', detail: "Thousands of years of carvings of people and animals." },
{ name: "Al-Ahsa Oasis", place: "Eastern Province", inscribed: "2018", image: ahsa, imageCredit: 'Wikimedia Commons, CC BY-SA 3.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Jawatha_Mosque_in_Al-Ahsa_(2007).jpg', detail: "Palm groves, springs and old buildings in a vast oasis." },
{ name: "Hima Cultural Area", place: "Najran", inscribed: "2021", image: hima, imageCredit: 'retlaw snellac, CC BY 2.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Petroglyph_at_Bir_Hima_in_Saudi_Arabia.jpg', detail: "Rock art and wells on an ancient caravan road." },
{ name: "Uruq Bani Mu’arid", place: "Edge of the Empty Quarter", inscribed: "2023", image: uruq, imageCredit: 'Nepenthes, CC BY-SA 3.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Rub_al_Khali_002.JPG', detail: "A protected desert of great dunes, home to reintroduced Arabian oryx." },
{ name: "Al-Faw Archaeological Area", place: "Riyadh Province", inscribed: "2024", image: faw, imageCredit: 'Wolfgang Sauber, CC BY-SA 3.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Pergamon-Museum_-_Bronzekopf.jpg', detail: "Remains of a caravan city on the edge of the Empty Quarter." },
] };
