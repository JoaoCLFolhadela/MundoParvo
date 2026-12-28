import type { Culture } from '../../types';
// Photos: Wikimedia Commons, credited on each card
import bahla from './heritage/bahla.jpg';
import bat from './heritage/bat.jpg';
import frankincense from './heritage/frankincense.jpg';
import aflaj from './heritage/aflaj.jpg';
import qalhat from './heritage/qalhat.jpg';
import nizwa from './heritage/nizwa.jpg';

export const heritage: NonNullable<Culture['heritage']> = { total: 5, note: 'The country has five World Heritage sites. The last card is a well-known place that is not inscribed.', source: {"name": "Wikipedia: List of World Heritage Sites in Oman", "url": "https://en.wikipedia.org/wiki/List_of_World_Heritage_Sites_in_Oman"}, sites: [
{ name: "Bahla Fort", place: "Ad Dakhiliyah", inscribed: "1987", image: bahla, imageCredit: 'CREDIT_bahla', imagePage: 'PAGE_bahla', detail: "A vast mud-brick fort and walled oasis of the late Middle Ages.", wiki: "https://en.wikipedia.org/wiki/Bahla_Fort" },
{ name: "Bat, Al-Khutm and Al-Ayn", place: "Ad Dhahirah", inscribed: "1988", image: bat, imageCredit: 'CREDIT_bat', imagePage: 'PAGE_bat', detail: "Bronze Age beehive tombs and settlements.", wiki: "https://en.wikipedia.org/wiki/Archaeological_Sites_of_Bat,_Al-Khutm_and_Al-Ayn" },
{ name: "Land of Frankincense", place: "Dhofar", inscribed: "2000", image: frankincense, imageCredit: 'CREDIT_frankincense', imagePage: 'PAGE_frankincense', detail: "Incense trees and the old ports that shipped their resin.", wiki: "https://en.wikipedia.org/wiki/Land_of_Frankincense" },
{ name: "Aflaj Irrigation Systems", place: "Northern Oman", inscribed: "2006", image: aflaj, imageCredit: 'CREDIT_aflaj', imagePage: 'PAGE_aflaj', detail: "Old water channels that still feed oasis farms.", wiki: "https://en.wikipedia.org/wiki/Aflaj_Irrigation_Systems_of_Oman" },
{ name: "Ancient City of Qalhat", place: "East coast", inscribed: "2018", image: qalhat, imageCredit: 'CREDIT_qalhat', imagePage: 'PAGE_qalhat', detail: "Ruins of a great medieval port, with a domed tomb.", wiki: "https://en.wikipedia.org/wiki/Qalhat" },
{ name: "Nizwa Fort", place: "Nizwa", inscribed: "Not inscribed", image: nizwa, imageCredit: 'CREDIT_nizwa', imagePage: 'PAGE_nizwa', detail: "A massive round tower from the 1600s above an old market town.", wiki: "https://en.wikipedia.org/wiki/Nizwa_Fort" },
] };
