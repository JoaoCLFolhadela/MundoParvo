import type { Dress } from '../../types';
// Photos: Wikimedia Commons, credited on each card
import vianesa from './dress/vianesa.jpg';
import campino from './dress/campino.jpg';
import caretos from './dress/caretos.jpg';

const commons = (file: string) => `https://commons.wikimedia.org/wiki/File:${file}`;

export const dress: Dress[] = [
  {
    name: 'Traje à vianesa',
    region: 'Minho',
    image: vianesa,
    imageCredit: 'Rosino, CC BY-SA 2.0',
    imagePage: commons("Romaria_da_Senhora_d'Agonia_-_Viana_do_Castelo.jpg"),
    detail: 'The Sunday best of the Minho farm girl (lavradeira): a red wool skirt, an apron and bodice embroidered with flowers, a bright headscarf and gold filigree. Paraded each August at the Romaria d\'Agonia in Viana do Castelo.',
  },
  {
    name: 'Campino',
    region: 'Ribatejo',
    image: campino,
    imageCredit: 'F nando, CC BY-SA 3.0',
    imagePage: commons('Campino_e_cavaleiro.jpg'),
    detail: 'The mounted herdsman of the Tagus plains, who drives fighting bulls with a long pole. Green-and-red stocking cap, red waistcoat, white shirt, blue knee breeches and white stockings. Honoured each July at the Colete Encarnado ("red waistcoat") festival in Vila Franca de Xira.',
  },
  {
    name: 'Caretos',
    region: 'Trás-os-Montes',
    image: caretos,
    imageCredit: 'JustMeFromPorto, CC BY-SA 4.0',
    imagePage: commons('Trio_de_Caretos.jpg'),
    detail: 'Carnival masqueraders in suits of red, green and yellow wool fringes, with tin masks and cowbells at the waist. They run through the village at Carnival chasing the girls. UNESCO intangible heritage since 2019.',
    wiki: 'https://en.wikipedia.org/wiki/Carnival_of_Podence',
  },
];
