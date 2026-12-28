import type { Culture } from '../../types';
// Photos: Wikimedia Commons, credited on each card
import koguryo from './heritage/koguryo.jpg';
import kaesong from './heritage/kaesong.jpg';
import kumgang from './heritage/kumgang.jpg';
import myohyang from './heritage/myohyang.jpg';
import paektu from './heritage/paektu.jpg';
import mountChilbo from './heritage/mount-chilbo.jpg';

export const heritage: NonNullable<Culture['heritage']> = { total: 3, note: 'North Korea has three World Heritage sites. The other cards are well-known places that are not inscribed.', source: { name: "Wikipedia: List of World Heritage Sites in North Korea", url: "https://en.wikipedia.org/wiki/List_of_World_Heritage_Sites_in_North_Korea" }, sites: [
{ name: "Complex of Koguryo Tombs", place: "Pyongyang and Nampo", inscribed: "2004", image: koguryo, imageCredit: 'Sgnpkd, CC BY-SA 4.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Tomb_of_King_Tongmyong.jpg', detail: "Painted royal and noble tombs from the ancient kingdom of Koguryo.", wiki: "https://en.wikipedia.org/wiki/Complex_of_Koguryo_Tombs" },
{ name: "Historic Monuments and Sites in Kaesong", place: "Kaesong", inscribed: "2013", image: kaesong, imageCredit: 'David Stanley from Nanaimo, Canada, CC BY 2.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Nam_Gate_in_Kaesong_(5063812320).jpg', detail: "Walls, gates, tombs and a Confucian academy from the capital of the Koryo dynasty.", wiki: "https://en.wikipedia.org/wiki/Kaesong" },
{ name: "Mount Kumgang", place: "Kangwon", inscribed: "2025", image: kumgang, imageCredit: 'Clay Gilliland, CC BY-SA 2.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Kumgangsan_National_Park_(14720065038).jpg', detail: "Granite peaks and waterfalls with temples and Buddhist rock carvings.", wiki: "https://en.wikipedia.org/wiki/Mount_Kumgang" },
{ name: "Mount Myohyang", place: "North Pyongan", inscribed: "Not inscribed", image: myohyang, imageCredit: 'Mark Fahey from Sydney, Australia, CC BY 2.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Mounts_Myohyang_from_the_Pohyon_Temple.jpg', detail: "A wooded mountain with the old Pohyon Temple, on the tentative list.", wiki: "https://en.wikipedia.org/wiki/Myohyangsan" },
{ name: "Mount Chilbo", place: "North Hamgyong", inscribed: "Not inscribed", image: mountChilbo, imageCredit: 'Uri Tours, CC BY-SA 2.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Chilbo_Mountains_(14561374852).jpg', detail: "Volcanic crags and cliffs by the sea, on the tentative list.", wiki: "https://en.wikipedia.org/wiki/Chilbosan" },
{ name: "Mount Paektu", place: "Ryanggang", inscribed: "Not inscribed", image: paektu, imageCredit: 'Laika ac from USA, CC BY-SA 2.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Laika_ac_Mt._Paekdu_(7998657081).jpg', detail: "The highest peak of the peninsula, with a deep blue crater lake.", wiki: "https://en.wikipedia.org/wiki/Paektu_Mountain" },
] };
