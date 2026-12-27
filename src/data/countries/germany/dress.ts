import type { Dress } from '../../types';
// Photos: Wikimedia Commons, credited on each card
import dirndl from './dress/dirndl.jpg';
import lederhosen from './dress/lederhosen.jpg';
import bollenhut from './dress/bollenhut.jpg';

const commons = (file: string) => `https://commons.wikimedia.org/wiki/File:${file}`;

export const dress: Dress[] = [
  {
    name: 'Dirndl',
    region: 'Bavaria',
    image: dirndl,
    imageCredit: 'Bayreuth2009, CC BY 3.0',
    imagePage: commons('München,_Oktoberfest_2012_(01).jpg'),
    detail: 'Bodice, white blouse, wide skirt and apron, once the workday dress of Alpine maids and made fashionable by 19th-century city tourists. Today it fills the Oktoberfest. By custom, an apron bow tied on the left means single, on the right taken.',
    wiki: 'https://en.wikipedia.org/wiki/Dirndl',
  },
  {
    name: 'Lederhosen',
    region: 'Bavaria',
    image: lederhosen,
    imageCredit: 'Florian Schott, CC BY-SA 2.0 DE',
    imagePage: commons('BurschenEllbach.jpg'),
    detail: 'Hard-wearing leather breeches of Alpine hunters and farmers, short or knee-length, with braces joined by an embroidered bar across the chest. Worn with a white or checked shirt, woollen calf socks and heavy shoes.',
    wiki: 'https://en.wikipedia.org/wiki/Lederhosen',
  },
  {
    name: 'Bollenhut',
    region: 'Black Forest',
    image: bollenhut,
    imageCredit: 'Ahmet Düz, CC BY-SA 4.0',
    imagePage: commons('2023-07-30_Vogtsbauernhof_Bollenhuttraeger_007.jpg'),
    detail: 'A straw hat topped with 14 wool pompoms, from three Protestant villages around Gutach. Red pompoms for unmarried women, black once married. It has become the emblem of the whole Black Forest.',
    wiki: 'https://en.wikipedia.org/wiki/Bollenhut',
  },
];
