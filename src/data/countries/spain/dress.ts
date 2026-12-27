import type { Dress } from '../../types';
// Photos: Wikimedia Commons, credited on each card
import trajeDeLuces from './dress/traje-de-luces.jpg';
import flamenca from './dress/flamenca.jpg';
import mantilla from './dress/mantilla.jpg';

const commons = (file: string) => `https://commons.wikimedia.org/wiki/File:${file}`;

export const dress: Dress[] = [
  {
    name: 'Traje de luces',
    region: 'Bullring, across Spain',
    image: trajeDeLuces,
    imageCredit: 'Junio (Wikipedia), public domain',
    imagePage: commons('Antonio_Barrera.jpg'),
    detail: 'The “suit of lights” of the matador: a tight jacket and breeches heavily embroidered in silk and gold or silver thread, pink stockings, a montera hat and a cape. A single suit can weigh several kilos and cost thousands of euros.',
    wiki: 'https://en.wikipedia.org/wiki/Traje_de_luces',
  },
  {
    name: 'Traje de flamenca',
    region: 'Andalusia',
    image: flamenca,
    imageCredit: 'Sevilla Congress & Convention Bureau, CC BY-SA 4.0',
    imagePage: commons('19495423168_c324d53029_o_feria_abril_2013.jpg'),
    detail: 'A fitted dress with a flared, ruffled skirt in bright colours and polka dots, worn with a shawl, big earrings and a flower in the hair at the April Fair in Seville and at village romerías. It grew from the working dress of Andalusian Roma and farm women in the 19th century.',
    wiki: 'https://en.wikipedia.org/wiki/Flamenco_dress', imagePage: 'https://commons.wikimedia.org/wiki/File:Feria_abril_2011_0001.jpg'
  },
  {
    name: 'Mantilla and peineta',
    region: 'Andalusia and Castile',
    image: mantilla,
    imageCredit: 'Joaquín Sorolla, public domain (Hispanic Society of America)',
    imagePage: commons('Joaquín_Sorolla_y_Bastida_-_Señora_de_Sorolla_in_a_Spanish_Mantilla_-_A294_-_Hispanic_Society_of_America.jpg'),
    detail: 'A lace veil draped over a tall comb (peineta) in the hair, worn by women in black at Holy Week processions and bullfights, and in white at weddings. The painter Joaquín Sorolla shows his wife in one.',
    wiki: 'https://en.wikipedia.org/wiki/Mantilla',
  },
];
