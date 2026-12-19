import type { Dress } from '../../types';
// Photos: Wikimedia Commons, credited on each card
import highland from './dress/highland.jpg';
import welsh from './dress/welsh.jpg';
import beefeater from './dress/beefeater.jpg';
import pearly from './dress/pearly.jpg';
import morris from './dress/morris.jpg';

const commons = (file: string) => `https://commons.wikimedia.org/wiki/File:${file}`;

export const dress: Dress[] = [
  {
    name: 'Highland dress',
    region: 'Scotland',
    image: highland,
    imageCredit: 'Iolaire McKinnon, CC BY-SA 2.0',
    imagePage: commons('Scotland_Wedding.jpg'),
    detail: 'The kilt, a pleated tartan wrap worn with a sporran, jacket and tie (shown here at a Scottish wedding). Each clan or family has its own tartan. It was banned after the 1745 Jacobite rising and revived in the 19th century, and is now worn at weddings, ceilidhs and by pipers and soldiers.',
    wiki: 'https://en.wikipedia.org/wiki/Highland_dress',
  },
  {
    name: 'Welsh national costume',
    region: 'Wales',
    image: welsh,
    imageCredit: 'Detroit Publishing Co., public domain',
    imagePage: commons('Welsh_spinners.jpeg'),
    detail: 'A long skirt, shawl, apron and the tall black beaver hat, made fashionable in the 19th century and now a symbol of Wales. Schoolchildren wear it on St David’s Day, 1 March.',
    wiki: 'https://en.wikipedia.org/wiki/Traditional_Welsh_costume',
  },
  {
    name: 'Yeoman Warder uniform',
    region: 'London',
    image: beefeater,
    imageCredit: 'roger4336, CC BY-SA 2.0',
    imagePage: commons('Tower_of_London_-_"Beefeater".jpg'),
    detail: 'The Tudor-style scarlet and gold state dress worn by the "Beefeaters", guards of the Tower of London since the 15th century. The everyday blue uniform is worn on most days; the red one on state occasions.',
    wiki: 'https://en.wikipedia.org/wiki/Yeoman_Warders',
  },
  {
    name: 'Pearly Kings and Queens',
    region: 'London',
    image: pearly,
    imageCredit: 'Unknown photographer, public domain',
    imagePage: commons('Henry_Croft_Pearly_King.jpg'),
    detail: 'Cockney costermongers cover suits and dresses with thousands of mother-of-pearl buttons. The tradition began in the 1880s with Henry Croft, a street sweeper, to raise money for charity; pearly families still collect for good causes.',
    wiki: 'https://en.wikipedia.org/wiki/Pearly_Kings_and_Queens',
  },
  {
    name: 'Morris dancers’ kit',
    region: 'England',
    image: morris,
    imageCredit: 'Tim Green from Bradford, CC BY 2.0',
    imagePage: commons('Morris_Dancers,_York_(26579460201).jpg'),
    detail: 'White shirts and trousers with coloured ribbons, bells at the shins, and flowered hats or sticks, worn for folk dances recorded since the 15th century. Teams (called sides) dance on village greens and in pubs, notably on May Day.',
    wiki: 'https://en.wikipedia.org/wiki/Morris_dance',
  },
];
