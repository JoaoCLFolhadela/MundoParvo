import type { Culture } from '../../types';
// Photos: Wikimedia Commons, credited on each card
import tajmahal from './heritage/tajmahal.jpg';
import ajanta from './heritage/ajanta.jpg';
import konark from './heritage/konark.jpg';
import kaziranga from './heritage/kaziranga.jpg';
import hampi from './heritage/hampi.jpg';
import khajuraho from './heritage/khajuraho.jpg';
import redfort from './heritage/redfort.jpg';
import jaipur from './heritage/jaipur.jpg';

export const heritage: NonNullable<Culture['heritage']> = { total: 45, source: { name: 'Wikipedia: List of World Heritage Sites in India', url: 'https://en.wikipedia.org/wiki/List_of_World_Heritage_Sites_in_India' }, sites: [
{ name: "Taj Mahal", place: "Agra, Uttar Pradesh", inscribed: '1983', image: tajmahal, imageCredit: 'Yann; edited by Jim Carter, CC BY-SA 4.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Taj_Mahal_(Edited).jpeg', detail: "A white marble tomb built by Shah Jahan for his wife Mumtaz Mahal.", wiki: "https://en.wikipedia.org/wiki/Taj_Mahal", visitors: { count: 6900000, qualifier: 'about', year: '2024-25', confidence: 'official', source: { name: 'India Tourism Data Compendium, via The Independent', url: 'https://www.independent.co.ug/taj-mahal-remains-indias-most-visited-monument-attracts-6-9-mln-visitors-in-2024-25' } } },
{ name: "Ajanta Caves", place: "Maharashtra", inscribed: '1983', image: ajanta, imageCredit: 'No machine-readable author provided. Soman assumed (based on, CC BY 2.5', imagePage: 'https://commons.wikimedia.org/wiki/File:Ajanta_(63).jpg', detail: "Rock-cut Buddhist caves with ancient wall paintings.", wiki: "https://en.wikipedia.org/wiki/Ajanta_Caves" },
{ name: "Sun Temple, Konark", place: "Odisha", inscribed: '1984', image: konark, imageCredit: 'Subham9423, CC BY-SA 4.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Konarka_Temple.jpg', detail: "A 13th-century temple built as the chariot of the sun god.", wiki: "https://en.wikipedia.org/wiki/Konark_Sun_Temple" },
{ name: "Kaziranga National Park", place: "Assam", inscribed: '1985', image: kaziranga, imageCredit: 'Diganta Talukdar, CC BY-SA 4.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Beauty_of_Kaziranga_National_Park.jpg', detail: "Wet grasslands that shelter most of the world’s one-horned rhinos.", wiki: "https://en.wikipedia.org/wiki/Kaziranga_National_Park", visitors: { count: 468000, qualifier: 'about', year: '2025-26', confidence: 'official', source: { name: 'Assam government, via India Today', url: 'https://www.indiatodayne.in/assam/story/kaziranga-records-highest-ever-468-lakh-tourists-in-2025-26-assam-cm-1399686-2026-05-29' } } },
{ name: "Group of Monuments at Hampi", place: "Karnataka", inscribed: '1986', image: hampi, imageCredit: 'iMahesh, CC BY-SA 4.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Wide_angle_of_Galigopuram_of_Virupaksha_Temple,_Hampi_(04)_(cropped).jpg', detail: "Ruins of the capital of the Vijayanagara empire among giant boulders.", wiki: "https://en.wikipedia.org/wiki/Hampi" },
{ name: "Khajuraho Group of Monuments", place: "Madhya Pradesh", inscribed: '1986', image: khajuraho, imageCredit: 'PLBechly, CC BY-SA 4.0', imagePage: 'https://commons.wikimedia.org/wiki/File:1_Khajuraho.jpg', detail: "Hindu and Jain temples covered in fine carving.", wiki: "https://en.wikipedia.org/wiki/Khajuraho_Group_of_Monuments" },
{ name: "Red Fort Complex", place: "Delhi", inscribed: '2007', image: redfort, imageCredit: 'PerSona77, CC BY-SA 3.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Delhi_fort.jpg', detail: "The Mughal palace fort where the prime minister speaks on Independence Day.", wiki: "https://en.wikipedia.org/wiki/Red_Fort" },
{ name: "Jaipur City", place: "Rajasthan", inscribed: '2019', image: jaipur, imageCredit: 'Chainwit., CC BY-SA 4.0', imagePage: 'https://commons.wikimedia.org/wiki/File:East_facade_Hawa_Mahal_Jaipur_from_ground_level_(July_2022)_-_img_01.jpg', detail: "A planned 18th-century city known for its pink buildings.", wiki: "https://en.wikipedia.org/wiki/Hawa_Mahal" },
] };
