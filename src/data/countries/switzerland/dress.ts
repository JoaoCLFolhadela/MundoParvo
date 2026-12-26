import type { Dress } from '../../types';
// Photos: Wikimedia Commons, credited on each card
import freiamt from './dress/tracht.jpg';
import schwinger from './dress/schwinger.jpg';
import fasnacht from './dress/fasnacht.jpg';

const commons = (file: string) => `https://commons.wikimedia.org/wiki/File:${file}`;

export const dress: Dress[] = [
  {
    name: 'Freiämter Festtagstracht',
    region: 'Aargau (Freiamt)',
    image: freiamt,
    imageCredit: 'Pakeha, CC BY-SA 3.0',
    imagePage: commons('Doris_leuthard_in_tracht.jpg'),
    detail: 'The festive costume of the Freiamt in Aargau: a dark bodice and skirt, a white blouse, an apron and the famous straw-braid hat (Strohhut), worn here by a Federal Councillor at the 2010 Swiss costume festival. Each canton and often each valley has its own Tracht; the Swiss Costume Association (Schweizer Trachtenvereinigung) guards them.',
    wiki: 'https://en.wikipedia.org/wiki/Folk_costume',
  },
  {
    name: 'Schwinger',
    region: 'Central & German-speaking Switzerland',
    image: schwinger,
    imageCredit: 'Quejaytee, CC BY-SA 4.0',
    imagePage: commons('Swiss_Wrestlers_Rigi_Schwinget_2025_05.jpg'),
    detail: 'Swiss wrestlers fight in sawdust rings wearing rough jute trousers over their clothes, which the opponent grips to throw them. The national sport is crowned at the three-yearly Federal Wrestling and Alpine Festival, where the champion wins a bull.',
    wiki: 'https://en.wikipedia.org/wiki/Schwingen',
  },
  {
    name: 'Basel Fasnacht (Gugge)',
    region: 'Basel',
    image: fasnacht,
    imageCredit: 'Sparrow (2019), CC0',
    imagePage: commons('Five_Gugge_at_Fasnacht_Basel_2024_on_Mittlere_Brücke_03.jpg'),
    detail: 'Carnival bands (Guggemusik) in outsize papier-mâché heads and bright costumes play deliberately off-key. Basel\'s Fasnacht, which begins at 4 a.m. on the Monday after Ash Wednesday (the "Morgestraich"), is on the UNESCO intangible heritage list (2017).',
    wiki: 'https://en.wikipedia.org/wiki/Basel_Carnival',
  },
];
