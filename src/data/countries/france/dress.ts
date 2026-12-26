import type { Dress } from '../../types';
import breton from './dress/breton.jpg';
import provencal from './dress/provencal.jpg';
import beret from './dress/beret.jpg';

export const dress: Dress[] = [
  { name: 'Breton coiffe', region: 'Brittany', image: breton, imageCredit: "Constant Puyo, CC BY-SA 3.0, via Wikimedia Commons", imagePage: 'https://commons.wikimedia.org/wiki/File:Costume_traditionnel_bretagne_couple_grand.jpg', detail: 'Starched white lace headdresses, different in every village, worn with black velvet dress and embroidered bodice; today seen at pardons and the Festival Interceltique of Lorient.', wiki: 'https://en.wikipedia.org/wiki/Breton_costume' },
  { name: 'Provençal costume', region: 'Provence', image: provencal, imageCredit: "Fiore S. Barbato, CC BY-SA 2.0, via Wikimedia Commons", imagePage: 'https://commons.wikimedia.org/wiki/File:Arl%C3%A9sienne_en_costume_aux_Saintes-Maries-de-la-Mer.jpg', detail: 'Printed cotton skirts and shawls in the Indienne style, with the Arlésienne lace cap, worn at the Fête des Gardians in Arles each year.', wiki: 'https://en.wikipedia.org/wiki/Arl%C3%A9sienne' },
  { name: 'Beret', region: 'Béarn and Basque Country', image: beret, imageCredit: "Lidine Mia, CC BY-SA 4.0, via Wikimedia Commons", imagePage: 'https://commons.wikimedia.org/wiki/File:Le_béret_basque_est_un_couvre_chef_plat_en_feutre_du_Béarn.jpg', detail: 'Flat wool cap made in Oloron-Sainte-Marie since the 19th century, once the headwear of shepherds and now an international symbol of France.', wiki: 'https://en.wikipedia.org/wiki/Beret' },
];
