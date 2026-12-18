import type { Dress } from '../../types';
// TODO: images and imageCredit/imagePage still to be downloaded from Wikimedia Commons (rate-limited when this was written)
import breton from './dress/breton.jpg';
import alsatian from './dress/alsatian.jpg';
import basque from './dress/basque.jpg';
import provencal from './dress/provencal.jpg';
import corsican from './dress/corsican.jpg';
import beret from './dress/beret.jpg';

export const dress: Dress[] = [
  { name: 'Breton coiffe', region: 'Brittany', image: breton, imageCredit: 'TODO', imagePage: 'TODO', detail: 'Starched white lace headdresses, different in every village, worn with black velvet dress and embroidered bodice; today seen at pardons and the Festival Interceltique of Lorient.', wiki: 'https://en.wikipedia.org/wiki/Breton_costume' },
  { name: 'Alsatian dress', region: 'Alsace', image: alsatian, imageCredit: 'TODO', imagePage: 'TODO', detail: 'Black silk bow (the Schlupfkapp) on the head, red bodice and striped apron for women; waistcoat and red-lined jacket for men. Worn at folk festivals and in Strasbourg tourism.', wiki: 'https://en.wikipedia.org/wiki/Alsatian_costume' },
  { name: 'Basque dress', region: 'Basque Country', image: basque, imageCredit: 'TODO', imagePage: 'TODO', detail: 'White shirts with red scarf and sash, and the red or white beret, worn in dance groups and at the Bayonne festivals.', wiki: 'https://en.wikipedia.org/wiki/Basque_people' },
  { name: 'Provençal costume', region: 'Provence', image: provencal, imageCredit: 'TODO', imagePage: 'TODO', detail: 'Printed cotton skirts and shawls in the Indienne style, with the Arlésienne lace cap, worn at the Fête des Gardians in Arles each year.', wiki: 'https://en.wikipedia.org/wiki/Arl%C3%A9sienne' },
  { name: 'Corsican dress', region: 'Corsica', image: corsican, imageCredit: 'TODO', imagePage: 'TODO', detail: 'Dark wool and the Corsican black headscarf (the mezzaro), now rare outside festivals and brotherhood processions.', wiki: 'https://en.wikipedia.org/wiki/Corsica' },
  { name: 'Beret', region: 'Béarn and Basque Country', image: beret, imageCredit: 'TODO', imagePage: 'TODO', detail: 'Flat wool cap made in Oloron-Sainte-Marie since the 19th century, once the headwear of shepherds and now an international symbol of France.', wiki: 'https://en.wikipedia.org/wiki/Beret' },
];
