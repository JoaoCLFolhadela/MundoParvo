import type { Culture } from '../../types';
// Photos: Wikimedia Commons, credited on each card
import nimba from './heritage/nimba.jpg';
import foutaDjallonHighlands from './heritage/fouta-djallon-highlands.jpg';
import niani from './heritage/niani.jpg';
import grandMosqueOfConakry from './heritage/grand-mosque-of-conakry.jpg';
import ilesDeLos from './heritage/iles-de-los.jpg';
import bridesVeilFalls from './heritage/brides-veil-falls.jpg';

export const heritage: NonNullable<Culture['heritage']> = {
  total: 1,
  note: 'Guinea has one World Heritage site, Mount Nimba. The other cards are well-known places that are not inscribed.',
  source: { name: 'Wikipedia: List of World Heritage Sites in Guinea', url: 'https://en.wikipedia.org/wiki/List_of_World_Heritage_Sites_in_Guinea' },
  sites: [
    { name: 'Mount Nimba Strict Nature Reserve', place: 'Nzérékoré region', inscribed: '1981', image: nimba, imageCredit: 'Yakoo1986, CC BY-SA 4.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Nimba_Range.jpg', detail: 'A steep mountain ridge of forest and grassland, home to rare species such as a toad that bears live young. Shared with Ivory Coast.', wiki: 'https://en.wikipedia.org/wiki/Mount_Nimba_Strict_Nature_Reserve' },
    { name: 'Fouta Djallon highlands', place: 'Central Guinea', inscribed: 'Not inscribed', image: foutaDjallonHighlands, imageCredit: '', detail: 'Sandstone plateaus, gorges and villages where great West African rivers begin.', wiki: 'https://en.wikipedia.org/wiki/Fouta_Djallon' },
    { name: 'Niani', place: 'Kankan region', inscribed: 'Not inscribed', image: niani, imageCredit: '', detail: 'A village and archaeological site long linked with the capital of the Mali Empire. It is on the tentative list.', wiki: 'https://en.wikipedia.org/wiki/Niani,_Guinea' },
    { name: 'Grand Mosque of Conakry', place: 'Conakry', inscribed: 'Not inscribed', image: grandMosqueOfConakry, frame: 'top', imageCredit: 'Mohamed Finando, CC BY 4.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Grande_Mosqu%C3%A9e_Fay%C3%A7al_de_Conakry_1.jpg', detail: 'One of the largest mosques in West Africa, opened in the early 1980s. Sékou Touré is buried in its grounds.', wiki: 'https://en.wikipedia.org/wiki/Grand_Mosque_of_Conakry' },
    { name: 'Îles de Los', place: 'Off Conakry', inscribed: 'Not inscribed', image: ilesDeLos, imageCredit: '', detail: 'A cluster of green islands with beaches and old traces of the Atlantic trade.', wiki: 'https://en.wikipedia.org/wiki/%C3%8Eles_de_Los' },
    { name: 'Bride’s Veil Falls', place: 'Near Kindia', inscribed: 'Not inscribed', image: bridesVeilFalls, imageCredit: 'Fatoumata D, CC BY-SA 4.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Le_%22Voile%22_de_la_mari%C3%A9e_%C3%A0_Kindia.png', detail: 'A thin, high waterfall, a favourite outing from the capital in and after the rains.', wiki: 'https://en.wikipedia.org/wiki/Kindia' },
  ],
};
