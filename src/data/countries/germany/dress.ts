import type { Dress } from '../../types';
// Photos: Wikimedia Commons, credited on each card
import dirndl from './dress/dirndl.jpg';
import lederhosen from './dress/lederhosen.jpg';
import bollenhut from './dress/bollenhut.jpg';
import sorbian from './dress/sorbian.jpg';
import foehr from './dress/foehr.jpg';
import walz from './dress/walz.jpg';

const commons = (file: string) => `https://commons.wikimedia.org/wiki/File:${file}`;

export const dress: Dress[] = [
  {
    name: 'Dirndl',
    region: 'Bavaria',
    image: dirndl,
    imageCredit: 'Bayreuth2009, CC BY 3.0',
    imagePage: commons('München,_Oktoberfest_2012_(01).jpg'),
    detail: 'Bodice, white blouse, wide skirt and apron, once the workday dress of Alpine maids and made fashionable by 19th-century city tourists. Today it fills the Oktoberfest. By custom, an apron bow tied on the left means single, on the right taken.',
    wiki: 'https://en.wikipedia.org/wiki/Dirndl',
  },
  {
    name: 'Lederhosen',
    region: 'Bavaria',
    image: lederhosen,
    imageCredit: 'Florian Schott, CC BY-SA 2.0 DE',
    imagePage: commons('BurschenEllbach.jpg'),
    detail: 'Hard-wearing leather breeches of Alpine hunters and farmers, short or knee-length, with braces joined by an embroidered bar across the chest. Worn with a white or checked shirt, woollen calf socks and heavy shoes.',
    wiki: 'https://en.wikipedia.org/wiki/Lederhosen',
  },
  {
    name: 'Bollenhut',
    region: 'Black Forest',
    image: bollenhut,
    imageCredit: 'Ahmet Düz, CC BY-SA 4.0',
    imagePage: commons('2023-07-30_Vogtsbauernhof_Bollenhuttraeger_007.jpg'),
    detail: 'A straw hat topped with 14 wool pompoms, from three Protestant villages around Gutach. Red pompoms for unmarried women, black once married. It has become the emblem of the whole Black Forest.',
    wiki: 'https://en.wikipedia.org/wiki/Bollenhut',
  },
  {
    name: 'Sorbian dress',
    region: 'Lusatia',
    image: sorbian,
    imageCredit: 'Justyna Michniuk, CC BY-SA 4.0',
    imagePage: commons('Das_Christkind_von_Slěpe,_deutsch_Schleife_2025,_1.jpg'),
    detail: 'Germany\'s Slavic minority keeps several village costumes, with starched lace headdresses and ribbons. In Schleife (Slěpe) a girl dressed as the Christ Child, veiled in lace, visits homes during Advent.',
    wiki: 'https://en.wikipedia.org/wiki/Sorbs',
  },
  {
    name: 'Frisian dress',
    region: 'Föhr, North Sea',
    image: foehr,
    imageCredit: 'Amras, public domain',
    imagePage: commons('Friesentracht.JPG'),
    detail: 'Black dress, white apron and a breastplate of silver filigree buttons and chains, handed down in families. Worn on the island of Föhr for confirmations, weddings and the bonfires of Biikebrennen in February.',
  },
  {
    name: 'Journeyman\'s Kluft',
    region: 'On the road',
    image: walz,
    imageCredit: 'A.stemmer, CC BY-SA 3.0',
    imagePage: commons('Zwei_wandernde_Gesellen,_2006.jpg'),
    detail: 'Black corduroy suit, wide hat and a twisted staff, worn by craftsmen on the Walz: three years and a day of travelling for work, never coming within 50 km of home. On Germany\'s national list of intangible heritage since 2014.',
    wiki: 'https://en.wikipedia.org/wiki/Journeyman_years',
  },
];
