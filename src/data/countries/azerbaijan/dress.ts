import type { Dress } from '../../types';
// Photos: Wikimedia Commons, credited on each card
import women from './dress/women.jpg';
import chokha from './dress/chokha.jpg';
import kelaghayi from './dress/kelaghayi.jpg';

export const dress: Dress[] = [
{ name: "Silk skirt and jacket", region: "Across the country", image: women, imageCredit: 'Konstantin Zanis (1864 - 1947), Public domain', imagePage: 'https://commons.wikimedia.org/wiki/File:Azerbaijani_woman_from_Shusha_in_silk_national_garments.jpg', detail: "Full silk skirts, a fitted jacket called arkhalig, gold jewellery and a headscarf." },
{ name: "Chokha", region: "Across the Caucasus", image: chokha, imageCredit: '', imagePage: '', detail: "A long fitted coat for men with a belt, often with cartridge loops on the chest and a sheepskin hat." },
{ name: "Kelaghayi scarf", region: "Sheki and Basgal", image: kelaghayi, imageCredit: 'Irada, CC BY-SA 3.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Azerigirl_ira.JPG', detail: "A square silk headscarf with block-printed patterns, on the UNESCO list of living heritage." },
];
