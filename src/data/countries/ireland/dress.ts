import type { Dress } from '../../types';
// Photos: Wikimedia Commons, credited on each card
import aran from './dress/aran.jpg';
import tweed from './dress/tweed.jpg';
import kilts from './dress/kilts.jpg';

const commons = (file: string) => `https://commons.wikimedia.org/wiki/File:${file}`;

export const dress: Dress[] = [
  {
    name: 'Aran sweater',
    region: 'Aran Islands, Galway',
    image: aran,
    imageCredit: 'Lisa Dusseault from USA, CC BY 2.0',
    imagePage: commons('Aran_Sweater_Market_in_Kilronan,_Inishmore_(2014).jpg'),
    detail: 'A heavy cream wool jumper of cables, diamonds and honeycomb stitches, made for fishermen on the Aran Islands. Wives are said to have knitted each family a pattern, so a drowned man could be identified. A worldwide symbol of Irish knitwear today.',
    wiki: 'https://en.wikipedia.org/wiki/Aran_jumper', imagePage: 'https://commons.wikimedia.org/wiki/File:Aran_cardigan.jpg'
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
];
