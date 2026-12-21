import type { Dress } from '../../types';
// Photos and prints: Wikimedia Commons, credited on each card
import dzukija from './dress/dzukija.jpg';
import lietuvininkes from './dress/lietuvininkes.jpg';
import samogitia from './dress/samogitia.jpg';
import uzgavenes from './dress/uzgavenes.jpg';
import folklore from './dress/folklore.jpg';
import songFestival from './dress/song-festival.jpg';

const commons = (file: string) => `https://commons.wikimedia.org/wiki/File:${file}`;

export const dress: Dress[] = [
  {
    name: 'Dzūkija costume',
    region: 'Dzūkija, south-east Lithuania',
    image: dzukija,
    imageCredit: 'Unknown photographer, 1935, public domain',
    imagePage: commons('Ancient_days_in_Merkinė,_a_woman_and_a_man_dressed_up_in_Dzūkija_national_clothes,_photographed_in_the_town_square,_1935,_Merkinė,_Lithuania.jpg'),
    detail: 'A 1935 photograph from Merkinė shows the festive dress of the sandy, forested south-east: linen shirts with embroidery, woven sashes and a vest for the man, a patterned skirt and apron for the woman. The region is known for its fine weaving.',
    wiki: 'https://en.wikipedia.org/wiki/Dz%C5%ABkija',
  },
  {
    name: 'Lietuvininkai costume',
    region: 'Lithuania Minor (Prussian Lithuania)',
    image: lietuvininkes,
    imageCredit: 'Eduard Gisevius (died 1880), public domain',
    imagePage: commons('Prussian_Lithuanians_(lietuvininkės)_with_national_costumes,_painted_in_the_19th_century.jpg'),
    detail: 'A 19th-century painting of Lithuanian women of East Prussia, the Lietuvininkai, in bright regional dress with amber, which in this coastal land was both ornament and trade good. This Protestant community was largely lost after 1945.',
    wiki: 'https://en.wikipedia.org/wiki/Lithuania_Minor',
  },
  {
    name: 'Samogitian peasant',
    region: 'Samogitia (Žemaitija), west',
    image: samogitia,
    imageCredit: 'Jean-Pierre Norblin de La Gourdaine, public domain',
    imagePage: commons('Norblin_-_Peasant_from_Samogitia_02.jpeg'),
    detail: 'An 18th-century drawing by the French-Polish artist Norblin of a peasant from Samogitia, with a long coat of homespun wool and a cap. Samogitians kept their own dialect and darker, simpler dress, and rarely wore bright colours.',
    wiki: 'https://en.wikipedia.org/wiki/Samogitia',
  },
  {
    name: 'Užgavėnės masks',
    region: 'All Lithuania, strongest in Samogitia',
    image: uzgavenes,
    imageCredit: 'Algirdas (Lithuanian Wikipedia), GFDL',
    imagePage: commons('Uzgavenes7.jpg'),
    detail: 'On Shrove Tuesday villagers in carved wooden masks, straw and sheepskins, as Devils, Death, the Goat and the Gypsy, chase out winter and fight Lenten with Morė, a straw figure that is burned or drowned. Pancakes are the day’s food.',
    wiki: 'https://en.wikipedia.org/wiki/U%C5%BEg%C4%97n%C4%97s',
  },
  {
    name: 'Folklore ensemble',
    region: 'Nationwide',
    image: folklore,
    imageCredit: 'Gailė Paštukaitė, CC BY-SA 3.0',
    imagePage: commons('Lithuanian_folklore_performance.jpg'),
    detail: 'Amateur folklore groups wear the linen, wool and woven sashes of each ethnographic region, stitched from museum patterns, and sing the polyphonic sutartinės, part of Lithuania’s UNESCO intangible heritage list.',
    wiki: 'https://en.wikipedia.org/wiki/Culture_of_Lithuania',
  },
  {
    name: 'Song Festival costume',
    region: 'Vilnius',
    image: songFestival,
    imageCredit: 'Szczureq, CC BY-SA 4.0',
    imagePage: commons('Dainu_svente_2014-07-06.jpg'),
    detail: 'Every four years tens of thousands of singers and dancers in regional costume march through Vilnius to the Song Festival, a Baltic tradition on UNESCO’s intangible list since 2008. The march in 1990 helped build the independence movement.',
    wiki: 'https://en.wikipedia.org/wiki/Lithuanian_Song_and_Dance_Festival',
  },
];
