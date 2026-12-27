import type { Dress } from '../../types';
// Photos: Wikimedia Commons, credited on each card
import djellaba from './dress/djellaba.jpg';
import caftan from './dress/caftan.jpg';
import amazigh from './dress/amazigh.jpg';

export const dress: Dress[] = [
{ name: 'Djellaba', region: 'All Morocco', image: djellaba, imageCredit: 'Amine Charnoubi, CC BY-SA 4.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Moroccan_djellaba.jpg', detail: 'A long hooded robe with wide sleeves, worn by men and women, often with soft leather slippers.' },
{ name: 'Caftan and takchita', region: 'The cities, above all Fez', image: caftan, imageCredit: 'مصطفى ملو, CC BY-SA 4.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Moroccan_Qaftan_and_Takchita.jpg', detail: 'Richly embroidered gowns for weddings and feasts; the takchita has two layers held by a wide belt.' },
{ name: 'Amazigh festive dress', region: 'Atlas and Souss', image: amazigh, imageCredit: 'Fotograaf / photographer: niet bekend / unknown, CC BY-SA 3.0', imagePage: 'https://commons.wikimedia.org/wiki/File:COLLECTIE_TROPENMUSEUM_Berbervrouw_in_feestkledij_uit_Tafraoute_Zuid-Marokko_TMnr_60033850.jpg', detail: 'Draped cloth with heavy silver, amber and coral jewellery, differing from valley to valley.' },
];
