import type { Culture } from '../../types';
// Photos: Wikimedia Commons, credited on each card
import ayutthaya from './heritage/ayutthaya.jpg';
import sukhothai from './heritage/sukhothai.jpg';
import thungyai from './heritage/thungyai.jpg';
import banchiang from './heritage/banchiang.jpg';
import khaoyai from './heritage/khaoyai.jpg';
import sithep from './heritage/sithep.jpg';

export const heritage: NonNullable<Culture['heritage']> = { total: 9, source: { name: 'Wikipedia: List of World Heritage Sites in Thailand', url: 'https://en.wikipedia.org/wiki/List_of_World_Heritage_Sites_in_Thailand' }, sites: [
{ name: 'Historic City of Ayutthaya', place: 'Phra Nakhon Si Ayutthaya', inscribed: '1991', image: ayutthaya, imageCredit: 'CREDIT_ayutthaya', imagePage: 'PAGE_ayutthaya', detail: 'Ruined temples and towers of the old royal capital on its river island.', wiki: 'https://en.wikipedia.org/wiki/Ayutthaya_Historical_Park' },
{ name: 'Historic Town of Sukhothai', place: 'Sukhothai and Kamphaeng Phet', inscribed: '1991', image: sukhothai, imageCredit: 'CREDIT_sukhothai', imagePage: 'PAGE_sukhothai', detail: 'Temples, ponds and great Buddha statues of a 13th century kingdom.', wiki: 'https://en.wikipedia.org/wiki/Sukhothai_Historical_Park' },
{ name: 'Thungyai–Huai Kha Khaeng Wildlife Sanctuaries', place: 'Western border', inscribed: '1991', image: thungyai, imageCredit: 'CREDIT_thungyai', imagePage: 'PAGE_thungyai', detail: 'A vast stretch of wild forest and rivers beside Myanmar.', wiki: 'https://en.wikipedia.org/wiki/Thungyai_Naresuan_Wildlife_Sanctuary' },
{ name: 'Ban Chiang', place: 'Udon Thani', inscribed: '1992', image: banchiang, imageCredit: 'CREDIT_banchiang', imagePage: 'PAGE_banchiang', detail: 'A prehistoric village mound known for its red painted pottery.', wiki: 'https://en.wikipedia.org/wiki/Ban_Chiang' },
{ name: 'Dong Phayayen–Khao Yai Forest Complex', place: 'Northeast of Bangkok', inscribed: '2005', image: khaoyai, imageCredit: 'CREDIT_khaoyai', imagePage: 'PAGE_khaoyai', detail: 'Mountain forests with elephants, gibbons and waterfalls.', wiki: 'https://en.wikipedia.org/wiki/Dong_Phayayen%E2%80%93Khao_Yai_Forest_Complex' },
{ name: 'Ancient Town of Si Thep', place: 'Phetchabun', inscribed: '2023', image: sithep, imageCredit: 'CREDIT_sithep', imagePage: 'PAGE_sithep', detail: 'A moated town of the Dvaravati period, a thousand years old and more.', wiki: 'https://en.wikipedia.org/wiki/Si_Thep_Historical_Park' },
] };
