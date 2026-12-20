import type { Dress } from '../../types';
// Photos and period illustrations: Wikimedia Commons, credited on each card
import lucia from './dress/lucia.jpg';
import sami from './dress/sami-gakti.jpg';
import nationalDress from './dress/national-dress.jpg';
import leksand from './dress/leksand.jpg';
import skane from './dress/skane.jpg';

const commons = (file: string) => `https://commons.wikimedia.org/wiki/File:${file}`;

export const dress: Dress[] = [
  {
    name: 'Lucia gown',
    region: 'Nationwide, 13 December',
    image: lucia,
    imageCredit: 'Claudia Gründer, CC BY-SA 3.0',
    imagePage: commons('Lucia-13.12.06.jpg'),
    detail: 'On St Lucy’s Day a girl in a white gown with a red sash and a crown of candles leads a procession of attendants carrying candles, singing the Lucia song in the dark of midwinter. Schools, churches and workplaces all hold one, and every year a national Lucia is chosen.',
    wiki: 'https://en.wikipedia.org/wiki/Saint_Lucy%27s_Day#Sweden',
  },
  {
    name: 'Sámi gákti',
    region: 'Sápmi, northern Sweden',
    image: sami,
    imageCredit: 'Norske Samers Riksforbund, CC BY 2.0',
    imagePage: commons('Kirsti_Guvsám_juni_2009.jpg'),
    detail: 'The Sámi tunic, in blue wool with red, yellow and green bands, shows by its colours, cut and trim the wearer’s home area and family. It is worn with a silver brooch, a belt and shoes stuffed with grass, and is still worn at festivals, weddings and on 6 February, Sámi national day.',
    wiki: 'https://en.wikipedia.org/wiki/G%C3%A1kti',
  },
  {
    name: 'Gustav III’s national dress',
    region: 'Royal court, 1778',
    image: nationalDress,
    imageCredit: 'Johan Snack, Public domain',
    imagePage: commons('Gustaf_IIIs_nationella_dräkt._Allmänna_drägten._Dam_i_svenska_dräkten_-_Nordiska_Museet_-_NMA.0054239.jpg'),
    detail: 'In 1778 King Gustav III decreed a "national costume" for the court, in a bid to break French fashion and support home industry: a short jacket and cloak for men, a red and white gown for women. The court wore it only briefly, but it left a lasting idea of Swedish national dress.',
    wiki: 'https://en.wikipedia.org/wiki/Swedish_national_costume',
  },
  {
    name: 'Leksand folk dress',
    region: 'Dalarna',
    image: leksand,
    imageCredit: 'Fritz von Dardel, Public domain',
    imagePage: commons('Man,_kvinna,_flicka_i_Leksand._Akvarell_av_Fritz_von_Dardel_-_Nordiska_museet_-_NMA.0037692.jpg'),
    detail: 'Dalarna’s parish dresses are the best known in Sweden: bright striped skirts, bodices, aprons and embroidered caps that differ by parish. Leksand’s, shown in an old watercolour, is still worn at midsummer, when villages raise the maypole and dance around it.',
    wiki: 'https://en.wikipedia.org/wiki/Leksand',
  },
  {
    name: 'Skåne festival dress',
    region: 'Skåne, Herrestad district',
    image: skane,
    imageCredit: 'Nordiska museet (via Wikimedia Commons), CC0',
    imagePage: commons('Ung_man_iklädd_folkdräkt,_festdräkt,_från_Herrestads_härad_i_Skåne._E._von_Walterstorff_-_Nordiska_Museet_-_NMA.0052802.jpg'),
    detail: 'In the southern plain each district had its own festive dress; this young man’s, from Herrestad, has a dark coat, knee breeches and a tall hat. Such local costumes faded in the 19th century and are now kept up by heritage societies and worn at national day and village events.',
    wiki: 'https://en.wikipedia.org/wiki/Swedish_national_costume',
  },
];
