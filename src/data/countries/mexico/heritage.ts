import type { Culture } from '../../types';
import historic from './heritage/historic.jpg';
import teotihuacan from './heritage/teotihuacan.jpg';
import chichen from './heritage/chichen.jpg';
import palenque from './heritage/palenque.jpg';
import montealban from './heritage/montealban.jpg';
import guanajuato from './heritage/guanajuato.jpg';
import siankaan from './heritage/siankaan.jpg';
import tajin from './heritage/tajin.jpg';

export const heritage: NonNullable<Culture['heritage']> = { total: 36, source: { name: 'Wikipedia: List of World Heritage Sites in Mexico', url: 'https://en.wikipedia.org/wiki/List_of_World_Heritage_Sites_in_Mexico' }, sites: [
{ name: 'Historic Centre of Mexico City and Xochimilco', place: 'Mexico City', inscribed: '1987', image: historic, imageCredit: 'DenyDenisse, CC BY-SA 4.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Z%C3%B3calo_cdmx.jpg', detail: 'Aztec ruins, colonial palaces and the canals with floating gardens.', wiki: 'https://en.wikipedia.org/wiki/Historic_center_of_Mexico_City' },
{ name: 'Pre-Hispanic City of Teotihuacan', place: 'State of Mexico', inscribed: '1987', image: teotihuacan, imageCredit: 'Hdlrosa, CC BY-SA 4.0', imagePage: 'https://commons.wikimedia.org/wiki/File:ZA77_Teotihuac%C3%A1n_edo_de_mex_Herberto_de_la_rosa.jpg', detail: 'An ancient city with the great Pyramids of the Sun and Moon.', wiki: 'https://en.wikipedia.org/wiki/Teotihuacan' },
{ name: 'Chichén Itzá', place: 'Yucatán', inscribed: '1988', image: chichen, imageCredit: 'Daniel Schwen, CC BY-SA 4.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Chichen_Itza_3.jpg', detail: 'A great Maya city crowned by the pyramid of Kukulcán.', wiki: 'https://en.wikipedia.org/wiki/Chichen_Itza', visitors: { count: 2182034, year: '2025', confidence: 'estimate', source: { name: 'POSTA México', url: 'https://www.posta.com.mx/yucatan/con-cuantos-visitantes-cerro-chichen-itza-el-2025/vl2145464' } } },
{ name: 'Palenque', place: 'Chiapas', inscribed: '1987', image: palenque, imageCredit: 'Ricraider, CC BY-SA 3.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Palace_at_Palenque.jpg', detail: 'Elegant Maya temples in the rainforest.', wiki: 'https://en.wikipedia.org/wiki/Palenque' },
{ name: 'Oaxaca and Monte Albán', place: 'Oaxaca', inscribed: '1987', image: montealban, imageCredit: 'nsaum75 !Dígame¡‎, CC BY-SA 3.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Monte_Alban_West_Side_Platform.jpg', detail: 'A Zapotec hilltop city above a colonial town.', wiki: 'https://en.wikipedia.org/wiki/Monte_Albán' },
{ name: 'Guanajuato and its mines', place: 'Guanajuato', inscribed: '1988', image: guanajuato, imageCredit: 'Carlos ZGZ, CC0', imagePage: 'https://commons.wikimedia.org/wiki/File:Vista_a%C3%A9rea_de_Guanajuato.jpg', detail: 'A colourful silver-mining town in a narrow valley.', wiki: 'https://en.wikipedia.org/wiki/Guanajuato_City' },
{ name: 'Sian Ka’an', place: 'Quintana Roo', inscribed: '1987', image: siankaan, imageCredit: 'Martha xucunostli, CC BY-SA 3.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Bi%C3%B3sfera_de_Sian_Kaan_Quintana_Roo.JPG', detail: 'Coastal wetlands, forest and reef on the Caribbean.', wiki: 'https://en.wikipedia.org/wiki/Sian_Ka\'an' },
{ name: 'El Tajín', place: 'Veracruz', inscribed: '1992', image: tajin, imageCredit: 'Wikimedia Commons, CC BY-SA 2.0', imagePage: 'https://commons.wikimedia.org/wiki/File:El_Taj%C3%ADn_1.jpg', detail: 'A city known for the Pyramid of the Niches.', wiki: 'https://en.wikipedia.org/wiki/El_Tajín' }
] };
