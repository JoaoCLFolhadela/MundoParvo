import type { Dress } from '../../types';
// Photos: Wikimedia Commons, credited on each card
import barretina from './dress/barretina.jpg';
import espadrilles from './dress/espadrilles.jpg';
import castellers from './dress/castellers.jpg';

const commons = (file: string) => `https://commons.wikimedia.org/wiki/File:${file}`;

// Andorra's old dress is that of the Catalan Pyrenees; few pictures of a distinct national costume exist.
export const dress: Dress[] = [
  {
    name: 'Barretina',
    region: 'Shared with Catalonia',
    image: barretina,
    imageCredit: 'Joan sense nick, CC BY-SA 3.0',
    imagePage: commons('Barretina2.jpg'),
    detail: 'The floppy red wool cap of Catalan countrymen, worn today for feasts and Easter singing. The singers here are in Catalonia.',
    wiki: 'https://en.wikipedia.org/wiki/Barretina',
  },
  {
    name: 'Espadrilles',
    region: 'The Pyrenees',
    image: espadrilles,
    imageCredit: 'Cantabrucu, CC0',
    imagePage: commons('Alpargatas_oliva.jpg'),
    detail: 'Canvas shoes on a sole of plaited fibre, the everyday footwear of the Pyrenees and still tied on for folk dances.',
    wiki: 'https://en.wikipedia.org/wiki/Espadrille',
  },
  {
    name: 'Castellers’ outfit',
    region: 'Andorra la Vella',
    image: castellers,
    imageCredit: 'Cadetill, CC BY-SA 4.0',
    imagePage: commons('Millor_1.jpg'),
    detail: 'The human-tower builders of Andorra wear a team shirt, white trousers and a tight black sash that supports the back and gives climbers a foothold.',
  },
];
