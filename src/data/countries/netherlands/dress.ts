import type { Dress } from '../../types';
// Photos: Wikimedia Commons, credited on each card
import klompen from './dress/klompen.jpg';
import drentse from './dress/drentse-muts.jpg';
import marken from './dress/marken.jpg';
import volendam from './dress/volendam.jpg';
import hindeloopen from './dress/hindeloopen.jpg';

const commons = (file: string) => `https://commons.wikimedia.org/wiki/File:${file}`;

export const dress: Dress[] = [
  {
    name: 'Klompen (clogs)',
    region: 'Nationwide',
    image: klompen,
    imageCredit: 'OXLAEY.com, CC BY 2.0',
    imagePage: commons('Klompen_(Dutch_Clogs),_Wooden_Shoes_Museum_in_Drenthe.jpg'),
    detail: 'Wooden shoes carved from willow or poplar, worn for centuries by farmers, fishers and peat diggers on wet ground. Today they are a souvenir, but still safety wear for some gardeners and growers.',
    wiki: 'https://en.wikipedia.org/wiki/Clog',
  },
  {
    name: 'Volendam costume',
    region: 'Volendam, North Holland',
    image: volendam,
    imageCredit: 'Unknown author, public domain (Amsterdam City Archives)',
    imagePage: commons('Klederdracht_Groep_vrouwen_in_Volendamse_klederdracht_bijeen,_SFA022816739.jpg'),
    detail: 'The best-known Dutch costume, with a tall pointed lace cap, striped apron and a coral necklace with a gold clasp. Fishing-village families still wear it for festivals and for tourists on the harbour.',
    wiki: 'https://en.wikipedia.org/wiki/Volendam',
  },
  {
    name: 'Marken costume',
    region: 'Marken, North Holland',
    image: marken,
    imageCredit: 'Willem van de Poll, CC0 (National Archives)',
    imagePage: commons('Twee_vrouwen_in_Marker_klederdracht,_Bestanddeelnr_252-0696.jpg'),
    detail: 'Bright striped bodice, floral chest cloth and a cap with the hair in two curls, worn on the former island of Marken in the old Zuiderzee. Boys and girls were dressed alike in skirts until they were about six.',
    wiki: 'https://en.wikipedia.org/wiki/Marken,_Netherlands',
  },
  {
    name: 'Hindeloopen costume',
    region: 'Hindeloopen, Friesland',
    image: hindeloopen,
    imageCredit: 'Rijksmuseum, CC0',
    imagePage: commons('Vrouw_in_de_klederdracht_van_Hindeloopen_Hindelopen_Prov_Friesland_(titel_op_object),_RP-F-F01127-BR.jpg'),
    detail: 'Printed Indian cotton and silk brought home by Zuiderzee traders in the 1600s, cut into the dress of this Frisian town. A matching style of painted furniture and chests grew up alongside it.',
    wiki: 'https://en.wikipedia.org/wiki/Hindeloopen',
  },
  {
    name: 'Drenthe cap',
    region: 'Drenthe',
    image: drentse,
    imageCredit: 'Theo, CC BY-SA 3.0',
    imagePage: commons('Drentse_muts_met_zilveren_oorijzers.JPG'),
    detail: 'A lace cap over silver or gold ear irons (oorijzers) that held it to the head, a style found in many northern and eastern regions. Worn for weddings and folk events in Drenthe.',
    wiki: 'https://en.wikipedia.org/wiki/Dutch_regional_costume',
  },
];
