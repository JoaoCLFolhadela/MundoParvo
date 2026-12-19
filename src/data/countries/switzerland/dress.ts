import type { Dress } from '../../types';
// Photos: Wikimedia Commons, credited on each card
import freiamt from './dress/tracht.jpg';
import chalandamarz from './dress/chalandamarz.jpg';
import schwinger from './dress/schwinger.jpg';
import tschaeggaetae from './dress/tschaeggaetae.jpg';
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
    name: 'Chalandamarz costume',
    region: 'Engadine (Graubünden)',
    image: chalandamarz,
    imageCredit: 'Claudio Schneider, CC BY-SA 4.0',
    imagePage: commons('Chalandamarz_Guarda_2017_3.jpeg'),
    detail: 'On 1 March boys in blue smocks walk through Romansh villages ringing cowbells and cracking whips to drive out winter. The farmers\' blue smock (Bluse) is the old working dress of the Alpine herdsman.',
    wiki: 'https://en.wikipedia.org/wiki/Chalandamarz',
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
    name: 'Tschäggättä',
    region: 'Lötschental (Valais)',
    image: tschaeggaetae,
    imageCredit: 'Yan Schweizer, CC BY-SA 3.0',
    imagePage: commons('Tschaggatta_(37).jpg'),
    detail: 'Carnival figures in sheepskins and hand-carved wooden masks with bared teeth, who race through the village streets between Candlemas and Shrove Tuesday. The masks are a famous craft and the custom is thought to be pre-Christian.',
    wiki: 'https://en.wikipedia.org/wiki/Tsch%C3%A4gg%C3%A4tt%C3%A4',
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
