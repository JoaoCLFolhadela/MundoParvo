import type { Dress } from '../../types';
// Photos: Wikimedia Commons, credited on each card
import has from './dress/has.jpg';
import rugova from './dress/rugova.jpg';
import gorani from './dress/gorani.jpg';

const commons = (file: string) => `https://commons.wikimedia.org/wiki/File:${encodeURIComponent(file)}`;

export const dress: Dress[] = [
  { name: 'Plis and waistcoat', region: 'Has, near Prizren', image: has, imageCredit: 'Arbenllapashtica, CC BY-SA 3.0', imagePage: commons('Old_man_of_Has_of_Prizren.jpg'), detail: 'The plis, a domed white felt cap, with a white shirt and a dark waistcoat. Older Albanian men still wear it day to day.', wiki: 'https://en.wikipedia.org/wiki/Plis_(hat)' },
  { name: 'Rugova bride', region: 'Rugova, above Peja', image: rugova, imageCredit: 'Albane.B, CC BY-SA 3.0', imagePage: commons('Bride_Wearings_in_20th_century_in_Rugova_province.JPG'), detail: 'A 20th-century bridal costume from the mountain valley of Rugova, seen front and back: a red scarf, an embroidered top and a full striped skirt.' },
  { name: 'Gorani bride', region: 'Gora, far south', image: gorani, imageCredit: 'Aljabakphoto, CC BY-SA 4.0', imagePage: commons('Young_Gorani_bride_in_traditional_costume.jpg'), detail: 'The Gorani, Slavic-speaking Muslims of the Sharr highlands, dress brides in gold coins, flowers and heavy cords. The costume is still used.', wiki: 'https://en.wikipedia.org/wiki/Gorani_people' },
];
