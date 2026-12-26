import type { Culture } from '../../types';
// Photos: Wikimedia Commons, credited on each dish and drink
import trinxat from './dishes/trinxat.jpg';
import escudella from './dishes/escudella.jpg';
import mato from './dishes/mato.jpg';
import mulledWine from './drinks/mulled-wine.jpg';
import ratafia from './drinks/ratafia.jpg';
import porro from './drinks/porro.jpg';

export const dishes: Culture['gastronomy']['dishes'] = [
  { course: 'starter', name: 'Trinxat', detail: 'Cabbage and potato mashed and fried together with pork, the winter dish of the Pyrenees', image: trinxat, imageCredit: 'daniel.julia, CC BY-SA 2.0' },
  { course: 'main', name: 'Escudella', detail: 'A hearty stew of meats, chickpeas and vegetables, cooked in great pots at village feasts', image: escudella, imageCredit: 'Tamorlan, CC BY 3.0' },
  { course: 'dessert', name: 'Mel i mató', detail: 'Fresh unsalted whey cheese with honey', image: mato, imageCredit: 'Yearofthedragon, CC BY-SA 3.0' },
];

export const drinks: NonNullable<Culture['gastronomy']['drinks']> = [
  { name: 'Ratafia', kind: 'Liqueur', detail: 'A dark liqueur of green walnuts and mountain herbs, made across the Catalan Pyrenees', image: ratafia, imageCredit: 'IGP Ratafia Catalana, CC BY-SA 4.0' },
  { name: 'Wine from the porró', kind: 'Wine', detail: 'Red wine poured straight into the mouth from a long-spouted glass jug, a Catalan table custom', image: porro, imageCredit: 'Chironicmonstah, CC0' },
  { name: 'Mulled wine', kind: 'Hot drink', detail: 'Warm spiced wine for cold evenings, popular in the valleys', image: mulledWine, imageCredit: 'Basotxerri, CC BY-SA 4.0' },
];
