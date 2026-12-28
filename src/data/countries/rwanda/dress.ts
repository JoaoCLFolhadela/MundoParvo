import type { Dress } from '../../types';
// Photos: Wikimedia Commons, credited on each card
import umushanana from './dress/umushanana.jpg';
import intore from './dress/intore.jpg';
import urugori from './dress/urugori.jpg';

export const dress: Dress[] = [
{ name: "Umushanana", region: "Nationwide", image: umushanana, imageCredit: 'CREDIT_umushanana', imagePage: 'PAGE_umushanana', detail: "A long skirt and a sash draped over one shoulder, worn by women at weddings and ceremonies." },
{ name: "Intore dance dress", region: "Nationwide", image: intore, imageCredit: 'CREDIT_intore', imagePage: 'PAGE_intore', detail: "Dancers wear long pale manes, beaded straps and ankle bells, and carry spears or shields." },
{ name: "Urugori headband", region: "Nationwide", image: urugori, imageCredit: 'CREDIT_urugori', imagePage: 'PAGE_urugori', detail: "A headband made from sorghum stalk, worn by married mothers as a sign of dignity." },
];
