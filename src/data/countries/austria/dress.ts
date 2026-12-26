import type { Dress } from '../../types';
// Photos: Wikimedia Commons, credited on each card
import ausseerDirndl from './dress/ausseer-dirndl.jpg';
import ausseerLederhose from './dress/ausseer-lederhose.jpg';
import goldhaube from './dress/goldhaube.jpg';

const commons = (file: string) => `https://commons.wikimedia.org/wiki/File:${file}`;

export const dress: Dress[] = [
  {
    name: 'Ausseer Dirndl',
    region: 'Ausseerland, Styria',
    image: ausseerDirndl,
    imageCredit: 'Taranis-iuppiter, CC BY-SA 3.0',
    imagePage: commons('Ausseer_Dirndl.JPG'),
    detail: 'The dirndl of the Salzkammergut: a fitted bodice and full skirt with a silk apron and a neck scarf. In Austria it is worn well beyond festivals, at weddings, village feasts and often in the office.',
    wiki: 'https://en.wikipedia.org/wiki/Dirndl',
  },
  {
    name: 'Ausseer Lederhose',
    region: 'Ausseerland, Styria',
    image: ausseerLederhose,
    imageCredit: 'Taranis-iuppiter, CC BY-SA 3.0',
    imagePage: commons('Ausseer_Lederhose.JPG'),
    detail: 'Leather breeches in the Styrian Salzkammergut style, worn with a Steirer jacket and a felt hat. The Ausseerland is known as one of the places where everyday traditional dress is still worn.',
    wiki: 'https://en.wikipedia.org/wiki/Lederhosen',
  },
  {
    name: 'Goldhaube',
    region: 'Upper Austria and Carinthia',
    image: goldhaube,
    imageCredit: 'Naturpuur, CC BY-SA 4.0',
    imagePage: commons('Bürgerfrauen_mit_Goldhaube_in_Tracht,_Fronleichnamsprozession_2023_in_Millstatt_15.jpg'),
    detail: 'A cap embroidered with gold thread, once worn by the wives of wealthy burghers, especially in Upper Austria and the Salzkammergut. Today Goldhauben societies wear it at Corpus Christi processions and other feasts.',
    wiki: 'https://en.wikipedia.org/wiki/Goldhaube',
  },
];
