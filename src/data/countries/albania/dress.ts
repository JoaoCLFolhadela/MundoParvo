import type { Dress } from '../../types';
// Photos and paintings: Wikimedia Commons, credited on each card
import fustanella from './dress/fustanella.jpg';
import plis from './dress/plis.jpg';
import shkoder from './dress/shkoder.jpg';

const commons = (file: string) => `https://commons.wikimedia.org/wiki/File:${file}`;

export const dress: Dress[] = [
  {
    name: 'Fustanella',
    region: 'Skrapar and southern Albania',
    image: fustanella,
    imageCredit: 'Gerd 72, public domain (as listed on Commons)',
    imagePage: commons('Fustanela_001.jpg'),
    detail: 'A pleated white kilt worn by men with a waistcoat and sash, here by a folk group from Skrapar. In the 19th century it was the dress of Albanian soldiers and was adopted by the Greek royal guard. Today it is a festival and folk-dance costume.',
    wiki: 'https://en.wikipedia.org/wiki/Fustanella',
  },
  {
    name: 'Plis and qeleshe',
    region: 'North and Kosovo highlands',
    image: plis,
    imageCredit: 'Unknown author, Public domain',
    imagePage: commons('Mjeshtri_i_plisave.jpg'),
    detail: 'The white felt cap (plis or qeleshe) is the best-known Albanian headgear, made by hand by felt-makers. Its shape varies by region and it has been a symbol of identity since the Ottoman period.',
    wiki: 'https://en.wikipedia.org/wiki/Qeleshe', imagePage: 'https://commons.wikimedia.org/wiki/File:Ethnographic_museum_kruja1.JPG'
  },
  {
    name: 'Shkodër wedding dress',
    region: 'Shkodër (north)',
    image: shkoder,
    imageCredit: 'Kolë Idromeno, public domain (painting)',
    imagePage: commons('Kole_Idromeno,_Dasma_Shkodrane.jpg'),
    detail: 'The painter Kolë Idromeno (1860–1939) recorded a Shkodër wedding with the city\'s town costume of embroidered jackets, silk and gold braid. Shkodër women\'s dress was among the most elaborate in the country.',
    wiki: 'https://en.wikipedia.org/wiki/Kol%C3%AB_Idromeno',
  },
];
