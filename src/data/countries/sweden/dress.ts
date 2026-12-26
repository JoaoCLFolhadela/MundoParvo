import type { Dress } from '../../types';
// Photos and period illustrations: Wikimedia Commons, credited on each card
import lucia from './dress/lucia.jpg';
import sami from './dress/sami-gakti.jpg';
import leksand from './dress/leksand.jpg';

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
    name: 'Leksand folk dress',
    region: 'Dalarna',
    image: leksand,
    imageCredit: 'Fritz von Dardel, Public domain',
    imagePage: commons('Man,_kvinna,_flicka_i_Leksand._Akvarell_av_Fritz_von_Dardel_-_Nordiska_museet_-_NMA.0037692.jpg'),
    detail: 'Dalarna’s parish dresses are the best known in Sweden: bright striped skirts, bodices, aprons and embroidered caps that differ by parish. Leksand’s, shown in an old watercolour, is still worn at midsummer, when villages raise the maypole and dance around it.',
    wiki: 'https://en.wikipedia.org/wiki/Leksand',
  },
];
