import type { Dress } from '../../types';
// Photos and paintings: Wikimedia Commons, credited on each card
import fustanella from './dress/fustanella.jpg';
import plis from './dress/plis.jpg';
import byron from './dress/byron.jpg';
import shkoder from './dress/shkoder.jpg';
import dancers from './dress/dancers.jpg';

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
    imageCredit: 'Arbenllapashtica, CC BY-SA 3.0',
    imagePage: commons('Mjeshtri_i_plisave.jpg'),
    detail: 'The white felt cap (plis or qeleshe) is the best-known Albanian headgear, made by hand by felt-makers. Its shape varies by region and it has been a symbol of identity since the Ottoman period.',
    wiki: 'https://en.wikipedia.org/wiki/Qeleshe',
  },
  {
    name: 'Byron in Albanian dress',
    region: 'Painted in London, 1813',
    image: byron,
    imageCredit: 'Thomas Phillips, public domain (painting)',
    imagePage: commons('Lord_Byron_in_Albanian_Dress_by_Phillips,_1813.jpg'),
    detail: 'Lord Byron had himself painted in a gold-embroidered velvet jacket, sash and cap he bought in Albania in 1809. The portrait helped make Albanian costume fashionable in Europe, and it shows what a rich man\'s outfit of the period looked like.',
    wiki: 'https://en.wikipedia.org/wiki/Lord_Byron',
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
  {
    name: 'Albanian dancers',
    region: 'Painted by Decamps, c. 1835',
    image: dancers,
    imageCredit: 'Alexandre-Gabriel Decamps, public domain (painting)',
    imagePage: commons('Les_Danseurs_Albanais_by_Alexandre-Gabriel_Decamps_(c._1835).jpg'),
    detail: 'A 19th-century French view of Albanian men dancing in embroidered jackets, kilts and caps. No modern photograph with a free licence was found, so paintings stand in for some of the costumes.',
    wiki: 'https://en.wikipedia.org/wiki/Albanian_dances',
  },
];
