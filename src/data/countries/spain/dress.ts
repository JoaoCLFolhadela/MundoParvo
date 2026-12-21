import type { Dress } from '../../types';
// Photos: Wikimedia Commons, credited on each card
import trajeDeLuces from './dress/traje-de-luces.jpg';
import flamenca from './dress/flamenca.jpg';
import jota from './dress/jota.jpg';
import barretina from './dress/barretina.jpg';
import mantilla from './dress/mantilla.jpg';
import gaita from './dress/gaita.jpg';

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
    imageCredit: 'Sevilla Congress & Convention Bureau, CC BY-SA 2.0',
    imagePage: commons('19495423168_c324d53029_o_feria_abril_2013.jpg'),
    detail: 'A fitted dress with a flared, ruffled skirt in bright colours and polka dots, worn with a shawl, big earrings and a flower in the hair at the April Fair in Seville and at village romerías. It grew from the working dress of Andalusian Roma and farm women in the 19th century.',
    wiki: 'https://en.wikipedia.org/wiki/Flamenco_dress',
  },
  {
    name: 'Aragonese jota costume',
    region: 'Aragon',
    image: jota,
    imageCredit: 'LordFerguson, CC BY-SA 2.0',
    imagePage: commons('Jota_aragonesa.jpg'),
    detail: 'Men in black waistcoats, breeches, a red sash and a kerchief tied around the head; women in embroidered bodices, layered skirts and bright shawls. The Aragonese jota, a fast couple dance, is performed at the Pilar fiesta in Zaragoza each October.',
    wiki: 'https://en.wikipedia.org/wiki/Jota_(music)',
  },
  {
    name: 'Barretina',
    region: 'Catalonia',
    image: barretina,
    imageCredit: 'MyName (Joan sense nick), CC BY-SA 3.0',
    imagePage: commons('Barretina2.jpg'),
    detail: 'The red, sock-shaped wool cap of Catalan peasants, fishermen and sailors, worn with a faixa sash. It became a symbol of Catalan identity in the 19th century and is worn at sardana dances and folk festivals.',
    wiki: 'https://en.wikipedia.org/wiki/Barretina',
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
  {
    name: 'Galician gaiteiros',
    region: 'Galicia',
    image: gaita,
    imageCredit: 'Dario Alvarez, CC BY 2.0',
    imagePage: commons('Gaiteiros_em_romaria_galega.jpg'),
    detail: 'Pipers in traditional Galician dress, with black jackets, breeches and wide-brimmed hats, play the gaita (bagpipe) with drums at village romerías, the pilgrimage fairs held for patron saints. Galicia shares Celtic roots with Brittany and Ireland.',
    wiki: 'https://en.wikipedia.org/wiki/Galician_gaita',
  },
];
