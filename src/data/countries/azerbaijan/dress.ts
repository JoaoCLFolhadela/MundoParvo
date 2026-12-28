import type { Dress } from '../../types';
// Photos: Wikimedia Commons, credited on each card
import women from './dress/women.jpg';
import chokha from './dress/chokha.jpg';
import kelaghayi from './dress/kelaghayi.jpg';

export const dress: Dress[] = [
{ name: "Silk skirt and jacket", region: "Across the country", image: women, imageCredit: 'CREDIT_women', imagePage: 'PAGE_women', detail: "Full silk skirts, a fitted jacket called arkhalig, gold jewellery and a headscarf." },
{ name: "Chokha", region: "Across the Caucasus", image: chokha, imageCredit: 'CREDIT_chokha', imagePage: 'PAGE_chokha', detail: "A long fitted coat for men with a belt, often with cartridge loops on the chest and a sheepskin hat." },
{ name: "Kelaghayi scarf", region: "Sheki and Basgal", image: kelaghayi, imageCredit: 'CREDIT_kelaghayi', imagePage: 'PAGE_kelaghayi', detail: "A square silk headscarf with block-printed patterns, on the UNESCO list of living heritage." },
];
