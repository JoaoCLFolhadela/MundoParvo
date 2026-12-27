import type { Culture } from '../../types';
// Photos: Wikimedia Commons, credited on each card
import ayutthaya from './heritage/ayutthaya.jpg';
import sukhothai from './heritage/sukhothai.jpg';
import thungyai from './heritage/thungyai.jpg';
import banchiang from './heritage/banchiang.jpg';
import khaoyai from './heritage/khaoyai.jpg';
import sithep from './heritage/sithep.jpg';

export const heritage: NonNullable<Culture['heritage']> = { total: 9, source: { name: 'Wikipedia: List of World Heritage Sites in Thailand', url: 'https://en.wikipedia.org/wiki/List_of_World_Heritage_Sites_in_Thailand' }, sites: [
{ name: 'Historic City of Ayutthaya', place: 'Phra Nakhon Si Ayutthaya', inscribed: '1991', image: ayutthaya, imageCredit: 'Mr.Peerapong Prasutr, CC BY-SA 4.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Ayutthaya_Wat_Chaiwatthanaram_2.jpg', detail: 'Ruined temples and towers of the old royal capital on its river island.', wiki: 'https://en.wikipedia.org/wiki/Ayutthaya_Historical_Park' },
{ name: 'Historic Town of Sukhothai', place: 'Sukhothai and Kamphaeng Phet', inscribed: '1991', image: sukhothai, imageCredit: 'Chaiyathat, CC BY-SA 4.0', imagePage: 'https://commons.wikimedia.org/wiki/File:%E0%B8%A7%E0%B8%B1%E0%B8%94%E0%B8%A1%E0%B8%AB%E0%B8%B2%E0%B8%98%E0%B8%B2%E0%B8%95%E0%B8%B8_003.jpg', detail: 'Temples, ponds and great Buddha statues of a 13th century kingdom.', wiki: 'https://en.wikipedia.org/wiki/Sukhothai_Historical_Park' },
{ name: 'Thungyai–Huai Kha Khaeng Wildlife Sanctuaries', place: 'Western border', inscribed: '1991', image: thungyai, imageCredit: 'Altaileopard, CC0', imagePage: 'https://commons.wikimedia.org/wiki/File:Thung_Yai_Ramit-River.JPG', detail: 'A vast stretch of wild forest and rivers beside Myanmar.', wiki: 'https://en.wikipedia.org/wiki/Thungyai_Naresuan_Wildlife_Sanctuary' },
{ name: 'Ban Chiang', place: 'Udon Thani', inscribed: '1992', image: banchiang, imageCredit: 'Kiwiodysee, CC BY-SA 3.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Ban_Chiang_Museum_Excavation.JPG', detail: 'A prehistoric village mound known for its red painted pottery.', wiki: 'https://en.wikipedia.org/wiki/Ban_Chiang' },
{ name: 'Dong Phayayen–Khao Yai Forest Complex', place: 'Northeast of Bangkok', inscribed: '2005', image: khaoyai, imageCredit: 'Chris huh, CC BY-SA 3.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Haeo_Suwat_waterfall.JPG', detail: 'Mountain forests with elephants, gibbons and waterfalls.', wiki: 'https://en.wikipedia.org/wiki/Dong_Phayayen%E2%80%93Khao_Yai_Forest_Complex' },
{ name: 'Ancient Town of Si Thep', place: 'Phetchabun', inscribed: '2023', image: sithep, imageCredit: 'Paul_012, CC BY-SA 4.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Khao_Khlang_Nok_(southwest_view)_July_2025.jpg', detail: 'A moated town of the Dvaravati period, a thousand years old and more.', wiki: 'https://en.wikipedia.org/wiki/Si_Thep_Historical_Park' },
] };
