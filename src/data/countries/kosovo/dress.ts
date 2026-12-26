import type { Dress } from '../../types';
// Photos: Wikimedia Commons, credited on each card
import has from './dress/has.jpg';
import rugova from './dress/rugova.jpg';
import gorani from './dress/gorani.jpg';
import prizrenSerbian from './dress/prizren-serbian.jpg';
import pristina from './dress/pristina.jpg';
import prizrenStudio from './dress/prizren-studio.jpg';

const commons = (file: string) => `https://commons.wikimedia.org/wiki/File:${encodeURIComponent(file)}`;

export const dress: Dress[] = [
  { name: 'Plis and waistcoat', region: 'Has, near Prizren', image: has, imageCredit: 'Arbenllapashtica, CC BY-SA 3.0', imagePage: commons('Old_man_of_Has_of_Prizren.jpg'), detail: 'The plis, a domed white felt cap, with a white shirt and a dark waistcoat. Older Albanian men still wear it day to day.', wiki: 'https://en.wikipedia.org/wiki/Plis_(hat)' },
  { name: 'Rugova bride', region: 'Rugova, above Peja', image: rugova, imageCredit: 'Albane.B, CC BY-SA 3.0', imagePage: commons('Bride_Wearings_in_20th_century_in_Rugova_province.JPG'), detail: 'A 20th-century bridal costume from the mountain valley of Rugova, seen front and back: a red scarf, an embroidered top and a full striped skirt.' },
  { name: 'Gorani bride', region: 'Gora, far south', image: gorani, imageCredit: 'Aljabakphoto, CC BY-SA 4.0', imagePage: commons('Young_Gorani_bride_in_traditional_costume.jpg'), detail: 'The Gorani, Slavic-speaking Muslims of the Sharr highlands, dress brides in gold coins, flowers and heavy cords. The costume is still used.', wiki: 'https://en.wikipedia.org/wiki/Gorani_people' },
  { name: 'Serbian costume of Prizren', region: 'Prizren (1910 photo)', image: prizrenSerbian, imageCredit: 'Unknown author, public domain', imagePage: commons('Prizrenka.jpg'), detail: 'A young Serbian woman in the town dress of Prizren: a long open coat over a rich bodice, with strings of jewellery.' },
  { name: 'Pristina costume', region: 'Pristina (1912 photo)', image: pristina, imageCredit: 'Unknown author, public domain', imagePage: commons('Stanovnice_Prištine.jpg'), detail: 'A mother and daughter in the dress of the town just before Ottoman rule ended: white blouses, striped aprons and necklaces.' },
  { name: 'Prizren studio dress', region: 'Prizren (1918–1941)', image: prizrenStudio, imageCredit: 'Manaki brothers, public domain', imagePage: commons('Devojka_vo_prizrenska_nosija.jpg'), detail: 'A young woman in Prizren costume, with a headscarf and wide trousers, photographed by the pioneering Manaki brothers in Bitola.' },
];
