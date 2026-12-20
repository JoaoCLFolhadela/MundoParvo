import type { Dress } from '../../types';
import breton from './dress/breton.jpg';
import alsatian from './dress/alsatian.jpg';
import provencal from './dress/provencal.jpg';
import corsican from './dress/corsican.jpg';
import beret from './dress/beret.jpg';
import revolution from './dress/revolution.jpg';

export const dress: Dress[] = [
  { name: 'Breton coiffe', region: 'Brittany', image: breton, imageCredit: "Constant Puyo, CC BY-SA 3.0, via Wikimedia Commons", imagePage: 'https://commons.wikimedia.org/wiki/File:Costume_traditionnel_bretagne_couple_grand.jpg', detail: 'Starched white lace headdresses, different in every village, worn with black velvet dress and embroidered bodice; today seen at pardons and the Festival Interceltique of Lorient.', wiki: 'https://en.wikipedia.org/wiki/Breton_costume' },
  { name: 'Alsatian dress', region: 'Alsace', image: alsatian, imageCredit: "Bibliothèque nationale de France, public domain, via Wikimedia Commons", imagePage: 'https://commons.wikimedia.org/wiki/File:Alsacien_en_costume_(TR)_Alsace_Elsass_-_btv1b10213613k.jpg', detail: 'Black silk bow (the Schlupfkapp) on the head, red bodice and striped apron for women; waistcoat and red-lined jacket for men. Worn at folk festivals and in Strasbourg tourism.', wiki: 'https://en.wikipedia.org/wiki/Alsatian_costume' },
  { name: 'Provençal costume', region: 'Provence', image: provencal, imageCredit: "Fiore S. Barbato, CC BY-SA 2.0, via Wikimedia Commons", imagePage: 'https://commons.wikimedia.org/wiki/File:Arl%C3%A9sienne_en_costume_aux_Saintes-Maries-de-la-Mer.jpg', detail: 'Printed cotton skirts and shawls in the Indienne style, with the Arlésienne lace cap, worn at the Fête des Gardians in Arles each year.', wiki: 'https://en.wikipedia.org/wiki/Arl%C3%A9sienne' },
  { name: 'Corsican dress', region: 'Corsica', image: corsican, imageCredit: "Abel Hugo (France pittoresque), public domain, via Wikimedia Commons", imagePage: 'https://commons.wikimedia.org/wiki/File:France_pittoresque-Costumes_corses.jpg', detail: 'Dark wool and the Corsican black headscarf (the mezzaro), now rare outside festivals and brotherhood processions.', wiki: 'https://en.wikipedia.org/wiki/Corsica' },
  { name: 'Beret', region: 'Béarn and Basque Country', image: beret, imageCredit: "Lidine Mia, CC BY-SA 4.0, via Wikimedia Commons", imagePage: 'https://commons.wikimedia.org/wiki/File:Le_béret_basque_est_un_couvre_chef_plat_en_feutre_du_Béarn.jpg', detail: 'Flat wool cap made in Oloron-Sainte-Marie since the 19th century, once the headwear of shepherds and now an international symbol of France.', wiki: 'https://en.wikipedia.org/wiki/Beret' },
  { name: 'Bonnet rouge', region: 'Revolutionary France', image: revolution, imageCredit: "Unknown artist/illustrator (NYPL Digital Collections), public domain, via Wikimedia Commons", imagePage: 'https://commons.wikimedia.org/wiki/File:Sansculottes.jpg', detail: 'Historical, not worn today: the red Phrygian cap with the tricolour cockade was the badge of the sans-culottes and the Republic from 1792, and later the cap of Marianne.', wiki: 'https://en.wikipedia.org/wiki/Phrygian_cap' },
];
