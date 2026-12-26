import type { Dress } from '../../types';
// Photos: Wikimedia Commons, credited on each card
import barretina from './dress/barretina.jpg';
import espadrilles from './dress/espadrilles.jpg';
import farmer from './dress/farmer.jpg';
import woman from './dress/woman.jpg';
import hunters from './dress/hunters.jpg';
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
    name: 'Farm working clothes',
    region: 'The valleys',
    image: farmer,
    imageCredit: 'Unknown photographer, public domain',
    imagePage: commons('Home_dirigint_dos_bous_que_porten_un_carro_amb_palla.jpeg'),
    detail: 'An old glass-plate view of a man leading oxen with a cartload of straw, in the plain working clothes of a mountain farm.',
  },
  {
    name: 'Women’s village dress',
    region: 'The valleys',
    image: woman,
    imageCredit: 'Unknown photographer, public domain',
    imagePage: commons('Dona_portant_aigua_a_un_carrer_d%27un_poble_d%27Andorra.jpeg'),
    detail: 'An old glass-plate view of a woman carrying water in a village street, in a long dark skirt.',
  },
  {
    name: 'Hunting dress',
    region: 'Segudet, Ordino',
    image: hunters,
    imageCredit: 'Guillem de Plandolit, public domain',
    imagePage: commons('Hunters_with_killed_Sus_scrofa_in_Segudet,_Andorra_1916.png'),
    detail: 'Hunters with a wild boar in 1916, in flat caps, waistcoats and sturdy jackets.',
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
