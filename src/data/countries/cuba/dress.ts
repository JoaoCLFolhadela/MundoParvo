import type { Dress } from '../../types';
// Photos: Wikimedia Commons, credited on each card
import guayabera from './dress/guayabera.jpg';
import batacubana from './dress/batacubana.jpg';
import guajiro from './dress/guajiro.jpg';

export const dress: Dress[] = [
{ name: "Guayabera", region: "All of Cuba", image: guayabera, imageCredit: "No machine-readable author provided. Maurice Marcellin~commo, CC BY-SA 3.0", imagePage: "https://commons.wikimedia.org/wiki/File:Guayaberas.jpg", detail: "A light shirt with four pockets and rows of pleats, the national formal dress for men." },
{ name: "Rumba dress", region: "Havana and Matanzas", image: batacubana, imageCredit: "", imagePage: "", detail: "A long gown with cascades of ruffles, swirled in rumba and carnival." },
{ name: "Guajiro dress", region: "The countryside", image: guajiro, imageCredit: "", imagePage: "", detail: "Farmers wear a palm-fibre hat, a loose shirt and a red neckerchief at country feasts." },
];
