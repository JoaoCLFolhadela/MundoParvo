import type { Dress } from '../../types';
// Photos: Wikimedia Commons, credited on each card
import hardanger from './dress/hardanger.jpg';
import setesdal from './dress/setesdal.jpg';
import telemark from './dress/telemark.jpg';
import trondheim from './dress/trondheim.jpg';
import sami from './dress/sami.jpg';

export const dress: Dress[] = [
  {
    name: 'Hardanger bunad',
    region: 'Hardanger, Vestland',
    image: hardanger,
    imageCredit: 'Wikimedia Commons, Copyrighted free use',
    imagePage: 'https://commons.wikimedia.org/wiki/File:KinsarvikBunad.jpg',
    detail: 'A woman’s bunad from the Hardanger fjord district, in the style of the Hardanger fjord district (the photo shows the Kinsarvik bunad); the bunad ("everyday costume") movement of the early 20th century gave each valley its own national dress.',
    wiki: 'https://en.wikipedia.org/wiki/Bunad',
  },
  {
    name: 'Setesdal bunad',
    region: 'Setesdal, Agder',
    image: setesdal,
    imageCredit: 'Camilla Ove, Public domain',
    imagePage: 'https://commons.wikimedia.org/wiki/File:Setesdalsbunaden1.jpg',
    detail: 'One of the oldest bunad traditions in the country, with rich silver jewellery, a heavy embroidered bodice and, for women, a tall pleated skirt; worn on 17 May, at weddings and at confirmations.',
    wiki: 'https://en.wikipedia.org/wiki/Setesdalsbunad',
  },
  {
    name: 'Telemark bunad',
    region: 'Telemark',
    image: telemark,
    imageCredit: 'Axel Lindahl, Public domain',
    imagePage: 'https://commons.wikimedia.org/wiki/File:Bunad_Telemark.jpeg',
    detail: 'Telemark’s bunad has local variants for each district; the bright embroidery, wool bodice and silver brooches reflect centuries of rural costume that was revived as a national symbol.',
    wiki: 'https://en.wikipedia.org/wiki/Bunad',
  },
  {
    name: 'Trondheim bunad',
    region: 'Trøndelag',
    image: trondheim,
    imageCredit: 'Sigmund, CC BY 2.0',
    imagePage: 'https://commons.wikimedia.org/wiki/File:Trondheim_bunad_May_17.jpg',
    detail: 'Worn on 17 May, a bunad such as this one shows how a regional dress became a national symbol; it takes many hours to embroider and often passes from mother to daughter.',
    wiki: 'https://en.wikipedia.org/wiki/Bunad',
  },
  {
    name: 'Sámi gákti',
    region: 'Sápmi: Finnmark and the north',
    image: sami,
    imageCredit: 'Norske Samers Riksforbund, CC BY 2.0',
    imagePage: 'https://commons.wikimedia.org/wiki/File:Kirsti_Guvs%C3%A1m_juni_2009.jpg',
    detail: 'The gákti is the traditional tunic of the Indigenous Sámi, in bright wool or cotton with coloured bands; its colours, patterns and cap show the wearer’s family and region, and it is worn at weddings, confirmations and national day on 6 February.',
    wiki: 'https://en.wikipedia.org/wiki/G%C3%A1kti',
  },
];
