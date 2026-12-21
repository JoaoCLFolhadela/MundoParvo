import type { Dress } from '../../types';
// Photos: Wikimedia Commons, credited on each card
import krakowiak from './dress/krakowiak.jpg';
import goral from './dress/goral-wedding.jpg';
import lowicz from './dress/lowicz.jpg';
import kashubian from './dress/kashubian.jpg';
import kurpie from './dress/kurpie.jpg';

const commons = (file: string) => `https://commons.wikimedia.org/wiki/File:${file}`;

export const dress: Dress[] = [
  {
    name: 'Kraków costume (Krakowiak)',
    region: 'Kraków and Lesser Poland',
    image: krakowiak,
    imageCredit: 'Silar, CC BY-SA 4.0',
    imagePage: commons('02015_022.1_Feierlichkeiten_zum_Unabhängigkeitstag_in_Sanok_-_Volkstanz_"Krakowiak".jpg'),
    detail: 'Often seen as the Polish national costume. Men wear a crimson cap (rogatywka) with peacock feathers, a navy coat with red cord and a wide belt with brass studs; women wear a red bodice, a white headscarf and flowery skirts. It is danced in the fast krakowiak, one of the five Polish national dances.',
    wiki: 'https://en.wikipedia.org/wiki/Krakowiak',
  },
  {
    name: 'Highlander costume (Górale)',
    region: 'Podhale and the Tatras',
    image: goral,
    imageCredit: 'Marta Malina Moraczewska, CC BY-SA 4.0',
    imagePage: commons('"A_Goral_Wedding"_at_Dom_Ludowy_Theatre.jpg'),
    detail: 'The mountain highlanders’ men wear a white linen shirt with a brass brooch, cream-coloured felt trousers decorated with a red-and-black parzenica motif, a leather belt up to 20 cm wide with brass studs and a hat decorated with shells. Women wear floral-embroidered bodices and coral necklaces.',
    wiki: 'https://en.wikipedia.org/wiki/Gorals',
  },
  {
    name: 'Łowicz costume',
    region: 'Łowicz, Łódź region',
    image: lowicz,
    imageCredit: 'Emilia Wiśniewska, CC BY-SA 4.0',
    imagePage: commons('Łowicz_traditional_costume,_Poland_01.jpg'),
    detail: 'The best known regional dress in the country: vertically striped wool skirts and aprons in bright reds, greens and blues, white blouses with lace, and embroidery of large flowers. It is worn each year at the Corpus Christi procession through Łowicz, and its patterns appear in Polish folk art.',
    wiki: 'https://en.wikipedia.org/wiki/%C5%81owicz',
  },
  {
    name: 'Kashubian costume',
    region: 'Kashubia, Pomerania',
    image: kashubian,
    imageCredit: 'Marek Kwidziński (Kaszeba), CC BY-SA 2.5',
    imagePage: commons('Dzewus_w_kaszebsczich_ruchnach.jpg'),
    detail: 'The Kashubians, a West Slavic people of the Baltic coast with their own language, wear black velvet bodices embroidered in gold and blue flowers over white blouses, with a dark skirt and a small embroidered cap. Kashubian embroidery with its blue and white patterns is a regional trademark.',
    wiki: 'https://en.wikipedia.org/wiki/Kashubians',
  },
  {
    name: 'Green Kurpie costume',
    region: 'Kurpie, Masovia and Podlaskie',
    image: kurpie,
    imageCredit: 'Wikimedia Commons, public domain (old photograph, author not credited)',
    imagePage: commons('Polish_folk_figures_in_traditional_costumes_from_Green_Kurpie_(Kurpie_Zielone).jpg'),
    detail: 'From the Green Kurpie forest villages: women wear tall dark headdresses with feather and flower plumes and heavy rows of beads (often of amber); men wear grey coats with black cord loops (sukmana) and fur-trimmed caps. The Kurpie are known for amber, paper cut-outs (wycinanki) and folk singing.',
    wiki: 'https://en.wikipedia.org/wiki/Kurpie',
  },
];
