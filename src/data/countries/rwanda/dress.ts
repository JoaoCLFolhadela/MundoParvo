import type { Dress } from '../../types';
// Photos: Wikimedia Commons, credited on each card
import umushanana from './dress/umushanana.jpg';
import intore from './dress/intore.jpg';
import urugori from './dress/urugori.jpg';

export const dress: Dress[] = [
{ name: "Umushanana", region: "Nationwide", image: umushanana, imageCredit: '', imagePage: '', detail: "A long skirt and a sash draped over one shoulder, worn by women at weddings and ceremonies." },
{ name: "Intore dance dress", region: "Nationwide", image: intore, imageCredit: 'configmanager from Greenbelt, MD, CC BY 2.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Rwanda_IntoreDancers.jpg', detail: "Dancers wear long pale manes, beaded straps and ankle bells, and carry spears or shields." },
{ name: "Urugori headband", region: "Nationwide", image: urugori, imageCredit: '', imagePage: '', detail: "A headband made from sorghum stalk, worn by married mothers as a sign of dignity." },
];
