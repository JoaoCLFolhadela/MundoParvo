import type { Culture } from '../../types';
// Photos: Wikimedia Commons, credited on each card
import kathmandu from './heritage/kathmandu.jpg';
import sagarmatha from './heritage/sagarmatha.jpg';
import chitwan from './heritage/chitwan.jpg';
import lumbini from './heritage/lumbini.jpg';
import lomanthang from './heritage/lomanthang.jpg';
import janaki from './heritage/janaki.jpg';

export const heritage: NonNullable<Culture['heritage']> = { total: 4, note: 'Nepal has four World Heritage sites. The other cards are places on the tentative list.', source: {"name": "Wikipedia: List of World Heritage Sites in Nepal", "url": "https://en.wikipedia.org/wiki/List_of_World_Heritage_Sites_in_Nepal"}, sites: [
{"name": "Kathmandu Valley", "place": "Bagmati province", "inscribed": "1979", "imageCredit": 'Bijay Chaurasia, CC BY-SA 4.0', "imagePage": 'https://commons.wikimedia.org/wiki/File:Patan_Durbar_Square-2644.jpg', "detail": "Seven monument zones with royal squares, the Swayambhu and Boudha stupas and the Pashupati temple.", "wiki": "https://en.wikipedia.org/wiki/Kathmandu_Valley", image: kathmandu },
{"name": "Sagarmatha National Park", "place": "Koshi province", "inscribed": "1979", "imageCredit": 'Babin Dulal, CC BY-SA 4.0', "imagePage": 'https://commons.wikimedia.org/wiki/File:Amazing_Sunset_of_Pheriche.jpg', "detail": "The park around Everest, with glaciers, deep valleys and Sherpa villages.", "wiki": "https://en.wikipedia.org/wiki/Sagarmatha_National_Park", image: sagarmatha },
{"name": "Chitwan National Park", "place": "Southern plains", "inscribed": "1984", "imageCredit": 'USAID Biodiversity & Forestry, Public domain', "imagePage": 'https://commons.wikimedia.org/wiki/File:USAID_Measuring_Impact_Conservation_Enterprise_Retrospective_(Nepal;_National_Trust_for_Nature_Conservation)_(40301455971).jpg', "detail": "Lowland forest and grassland sheltering one-horned rhinos and tigers.", "wiki": "https://en.wikipedia.org/wiki/Chitwan_National_Park", image: chitwan },
{"name": "Lumbini, Birthplace of the Buddha", "place": "Lumbini province", "inscribed": "1997", "imageCredit": 'Bibek Raj Pandeya, CC BY-SA 4.0', "imagePage": 'https://commons.wikimedia.org/wiki/File:BRP_Lumbini_Mayadevi_temple.jpg', "detail": "Temple, pool and ancient pillar at the spot revered as the Buddha’s birthplace.", "wiki": "https://en.wikipedia.org/wiki/Lumbini", image: lumbini },
{"name": "Lo Manthang", "place": "Upper Mustang", "inscribed": "Tentative list", "imageCredit": 'Glama1, CC BY-SA 4.0', "imagePage": 'https://commons.wikimedia.org/wiki/File:Lo_Manthang.jpg', "detail": "A walled earthen town, once capital of a small Himalayan kingdom.", "wiki": "https://en.wikipedia.org/wiki/Lo_Manthang", image: lomanthang },
{"name": "Janaki Mandir", "place": "Janakpur", "inscribed": "Tentative list", "imageCredit": 'Abhishek Dutta (https://abhishekdutta.org), CC BY-SA 3.0', "imagePage": 'https://commons.wikimedia.org/wiki/File:Janki_Mandir.JPG', "detail": "A white palace-like temple to the goddess Sita.", "wiki": "https://en.wikipedia.org/wiki/Janaki_Mandir", image: janaki },
] };
