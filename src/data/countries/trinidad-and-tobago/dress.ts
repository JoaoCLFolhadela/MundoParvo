import type { Dress } from '../../types';
import photo0 from './dress/carnival-mas.jpg';
import photo1 from './dress/indo-trinidadian-wraps.jpg';
import photo2 from './dress/moko-jumbie-costume.jpg';

export const dress: Dress[] = [
  {
    name: 'Carnival mas',
    region: 'Port of Spain',
    detail: 'Bands coordinate colour, feathered backpieces and headpieces for the road parade.',
    image: photo0,
    imageCredit: 'Jean-Marc /Jo BeLo/Jhon-John from Caracas, Venezuela, CC BY 2.0',
    imagePage: 'https://commons.wikimedia.org/wiki/File:Orange_Carnival_Masqueraders_in_Trinidad.jpg',
  },
  {
    name: 'Indo-Trinidadian wraps',
    region: 'Historical plantation communities',
    detail: 'The archival view shows draped clothing brought to Trinidad by migrants from India.',
    image: photo1,
    imageCredit: 'Unknown author, Public domain',
    imagePage: 'https://commons.wikimedia.org/wiki/File:East_Indian_Coolies_in_Trinidad_-_Project_Gutenberg_eText_16035.jpg',
  },
  {
    name: 'Moko jumbie costume',
    region: 'Carnival',
    detail:
      'Long trousers conceal the stilts of towering masqueraders. The photograph shows a performer holding an early picture of his costume.',
    image: photo2,
    imageCredit: 'Archedmandible, CC BY-SA 4.0',
    imagePage: 'https://commons.wikimedia.org/wiki/File:2020-03-12_dexter-stewart_103726-1_shaun-rambaran_2500.jpg',
  },
];
