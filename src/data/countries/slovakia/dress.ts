import type { Dress } from '../../types';
// Photos: Wikimedia Commons, credited on each card
import detva from './dress/detva.jpg';
import myjava from './dress/myjava.jpg';
import tekov from './dress/tekov.jpg';
import spissky from './dress/spissky-stvrtok.jpg';
import terchova from './dress/terchova.jpg';

const commons = (file: string) => `https://commons.wikimedia.org/wiki/File:${file}`;

export const dress: Dress[] = [
  {
    name: 'Detva kroj',
    region: 'Podpoľanie, central Slovakia',
    image: detva,
    imageCredit: 'Miroslav Blaho, CC BY-SA 3.0',
    imagePage: commons('Detviansky_kroj_-_mladí_-_panoramio.jpg'),
    detail: 'One of the best-known Slovak costumes: women wear white embroidered blouses with a bright, gathered skirt and ribbons, men a short embroidered jacket and a wide leather belt. Detva’s costume is worn at the folk festival every July.',
    wiki: 'https://en.wikipedia.org/wiki/Detva',
  },
  {
    name: 'Myjava kroj',
    region: 'Myjava and Brezová pod Bradlom, west',
    image: myjava,
    imageCredit: 'Krzysiu, CC BY 4.0',
    imagePage: commons('Folk_costume_from_Brezova_pod_Bradlom,_Myjava_area,_Slovakia_in_detail.jpg'),
    detail: 'A close view of the bodice from the Myjava hills in the west: lace collar, blue vest, metal buttons and plaques. The area is famous for bobbin lace and rich embroidery.',
    wiki: 'https://en.wikipedia.org/wiki/Myjava',
  },
  {
    name: 'Tekov kroj',
    region: 'Tekov, Hron valley',
    image: tekov,
    imageCredit: 'Jan Bruncak, CC BY-SA 4.0',
    imagePage: commons('Slovak_traditional_costume_from_Tekov_region.jpg'),
    detail: 'Dancers in the Tekov costume spin on a meadow: full pleated skirts, white blouses and short bodices. Dancing is how the costume is mainly kept alive, in folklore ensembles and village festivals.',
    wiki: 'https://en.wikipedia.org/wiki/Tekov',
  },
  {
    name: 'Spišský Štvrtok kroj',
    region: 'Spiš, north-east',
    image: spissky,
    imageCredit: 'Alekme, CC BY-SA 3.0',
    imagePage: commons('Spišský_Štvrtok_traditional_costume.jpg'),
    detail: 'A historic photograph of a girl in the costume of Spišský Štvrtok: a wreath-like headdress, puffed-sleeve blouse and layered skirt with a long apron. The photograph is old and of modest quality.',
    wiki: 'https://en.wikipedia.org/wiki/Spi%C5%A1sk%C3%BD_%C5%A0tvrtok',
  },
  {
    name: 'Terchová festival dress',
    region: 'Terchová, Malá Fatra',
    image: terchova,
    imageCredit: 'Andre Bulber, CC BY 2.0',
    imagePage: commons('2009_Janosikove_Terchova_DSC_0327.jpg'),
    detail: 'Festival-goers in white folk dress rest on a hillside during the Jánošík Days in Terchová, held each July in memory of the folk-hero outlaw Juraj Jánošík. The village is known for its music and dance. The photo shows the festival rather than a studio costume.',
    wiki: 'https://en.wikipedia.org/wiki/Terchov%C3%A1',
  },
];
