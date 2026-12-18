import type { Dress } from '../../types';
// Photos: Wikimedia Commons, credited on each card
import aran from './dress/aran.jpg';
import danceDress from './dress/dance-dress.jpg';
import tweed from './dress/tweed.jpg';
import kilts from './dress/kilts.jpg';
import claddagh from './dress/claddagh.jpg';

const commons = (file: string) => `https://commons.wikimedia.org/wiki/File:${file}`;

export const dress: Dress[] = [
  {
    name: 'Aran sweater',
    region: 'Aran Islands, Galway',
    image: aran,
    imageCredit: 'JoachimKohler-HB, CC BY-SA 4.0',
    imagePage: commons('Aran_Sweater_Market_in_Kilronan,_Inishmore_(2014).jpg'),
    detail: 'A heavy cream wool jumper of cables, diamonds and honeycomb stitches, made for fishermen on the Aran Islands. Wives are said to have knitted each family a pattern, so a drowned man could be identified. A worldwide symbol of Irish knitwear today.',
    wiki: 'https://en.wikipedia.org/wiki/Aran_jumper',
  },
  {
    name: 'Irish dance dress',
    region: 'Nationwide',
    image: danceDress,
    imageCredit: 'ReelAngelGirl, CC BY-SA 3.0',
    imagePage: commons('Embroidery_on_Irish_dance_dress.jpg'),
    detail: 'Solo dresses worn at feiseanna and in Riverdance-style shows are covered in embroidery drawn from the Book of Kells and Celtic knotwork, with a stiff skirt and a short cape. Each is hand-made and can cost thousands.',
    wiki: 'https://en.wikipedia.org/wiki/Irish_dance',
  },
  {
    name: 'Donegal tweed',
    region: 'Donegal',
    image: tweed,
    imageCredit: 'Joseph Mischyshyn, CC BY-SA 2.0',
    imagePage: commons("Ardara_-_Donegal_Tweed_Centre_-_Triona_Design_-_Women's_Clothing_-_geograph.org.uk_-_3740075.jpg"),
    detail: 'Hand-woven wool in flecked colours that echo the bogs and heather, made into flat caps, jackets and skirts. The warm, weatherproof cloth of Ardara and Donegal is exported worldwide.',
    wiki: 'https://en.wikipedia.org/wiki/Donegal_tweed',
  },
  {
    name: 'Irish kilt',
    region: 'Nationwide',
    image: kilts,
    imageCredit: 'William Murphy, CC BY-SA 2.0',
    imagePage: commons('Bagpipers_In_Dublin_(Men_And_Women_In_Kilts).jpg'),
    detail: 'A revived tradition from the 1900s: kilts in saffron yellow or county tartans, worn by pipe bands, Gaelic Athletic Association members and at weddings, often with a brat cloak. Each county has its own tartan, though the Scottish kilt is older.',
    wiki: 'https://en.wikipedia.org/wiki/Irish_kilt',
  },
  {
    name: 'Claddagh ring',
    region: 'Claddagh, Galway',
    image: claddagh,
    imageCredit: 'Night of the Ed, CC0',
    imagePage: commons('Sterling_silver_Claddagh_ring.jpg'),
    detail: 'Two hands holding a crowned heart, for friendship, love and loyalty, made in the fishing village of Claddagh from the 17th century. Worn with the heart pointing in or out to signal whether the wearer is spoken for.',
    wiki: 'https://en.wikipedia.org/wiki/Claddagh_ring',
  },
];
