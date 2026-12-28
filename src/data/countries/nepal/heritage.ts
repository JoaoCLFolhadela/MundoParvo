import type { Culture } from '../../types';
// Photos: Wikimedia Commons, credited on each card
import kathmandu from './heritage/kathmandu.jpg';
import sagarmatha from './heritage/sagarmatha.jpg';
import chitwan from './heritage/chitwan.jpg';
import lumbini from './heritage/lumbini.jpg';
import lomanthang from './heritage/lomanthang.jpg';
import janaki from './heritage/janaki.jpg';

export const heritage: NonNullable<Culture['heritage']> = { total: 4, note: 'Nepal has four World Heritage sites. The other cards are places on the tentative list.', source: {"name": "Wikipedia: List of World Heritage Sites in Nepal", "url": "https://en.wikipedia.org/wiki/List_of_World_Heritage_Sites_in_Nepal"}, sites: [
{"name": "Kathmandu Valley", "place": "Bagmati province", "inscribed": "1979", "imageCredit": "CREDIT_kathmandu", "imagePage": "PAGE_kathmandu", "detail": "Seven monument zones with royal squares, the Swayambhu and Boudha stupas and the Pashupati temple.", "wiki": "https://en.wikipedia.org/wiki/Kathmandu_Valley", image: kathmandu },
{"name": "Sagarmatha National Park", "place": "Koshi province", "inscribed": "1979", "imageCredit": "CREDIT_sagarmatha", "imagePage": "PAGE_sagarmatha", "detail": "The park around Everest, with glaciers, deep valleys and Sherpa villages.", "wiki": "https://en.wikipedia.org/wiki/Sagarmatha_National_Park", image: sagarmatha },
{"name": "Chitwan National Park", "place": "Southern plains", "inscribed": "1984", "imageCredit": "CREDIT_chitwan", "imagePage": "PAGE_chitwan", "detail": "Lowland forest and grassland sheltering one-horned rhinos and tigers.", "wiki": "https://en.wikipedia.org/wiki/Chitwan_National_Park", image: chitwan },
{"name": "Lumbini, Birthplace of the Buddha", "place": "Lumbini province", "inscribed": "1997", "imageCredit": "CREDIT_lumbini", "imagePage": "PAGE_lumbini", "detail": "Temple, pool and ancient pillar at the spot revered as the Buddha’s birthplace.", "wiki": "https://en.wikipedia.org/wiki/Lumbini", image: lumbini },
{"name": "Lo Manthang", "place": "Upper Mustang", "inscribed": "Tentative list", "imageCredit": "CREDIT_lomanthang", "imagePage": "PAGE_lomanthang", "detail": "A walled earthen town, once capital of a small Himalayan kingdom.", "wiki": "https://en.wikipedia.org/wiki/Lo_Manthang", image: lomanthang },
{"name": "Janaki Mandir", "place": "Janakpur", "inscribed": "Tentative list", "imageCredit": "CREDIT_janaki", "imagePage": "PAGE_janaki", "detail": "A white palace-like temple to the goddess Sita.", "wiki": "https://en.wikipedia.org/wiki/Janaki_Mandir", image: janaki },
] };
