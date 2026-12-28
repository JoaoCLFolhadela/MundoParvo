import type { Culture } from '../../types';
// Photos: Wikimedia Commons, credited on each card
import shibam from './heritage/shibam.jpg';
import sanaa from './heritage/sanaa.jpg';
import zabid from './heritage/zabid.jpg';
import socotra from './heritage/socotra.jpg';
import saba from './heritage/saba.jpg';
import daralhajar from './heritage/daralhajar.jpg';

export const heritage: NonNullable<Culture['heritage']> = { total: 5, note: 'The country has five World Heritage sites. Dar al-Hajar is a well-known place that is not inscribed.', source: { name: 'Wikipedia: List of World Heritage Sites in Yemen', url: 'https://en.wikipedia.org/wiki/List_of_World_Heritage_Sites_in_Yemen' }, sites: [
{ name: 'Old Walled City of Shibam', place: 'Hadramawt', inscribed: '1982', image: shibam, imageCredit: 'CREDIT_shibam', imagePage: 'PAGE_shibam', detail: 'Tall mud-brick houses packed inside walls in a desert valley.', wiki: 'https://en.wikipedia.org/wiki/Shibam' },
{ name: 'Old City of Sana’a', place: 'Sanaa', inscribed: '1986', image: sanaa, imageCredit: 'CREDIT_sanaa', imagePage: 'PAGE_sanaa', detail: 'Tower houses of brick and stone with white patterns, mosques and markets.', wiki: 'https://en.wikipedia.org/wiki/Old_City_of_Sanaa' },
{ name: 'Historic Town of Zabid', place: 'Al Hudaydah', inscribed: '1993', image: zabid, imageCredit: 'CREDIT_zabid', imagePage: 'PAGE_zabid', detail: 'A former capital and seat of Islamic learning, listed as in danger.', wiki: 'https://en.wikipedia.org/wiki/Zabid' },
{ name: 'Socotra Archipelago', place: 'Arabian Sea', inscribed: '2008', image: socotra, imageCredit: 'CREDIT_socotra', imagePage: 'PAGE_socotra', detail: 'Islands with plants and animals found nowhere else.', wiki: 'https://en.wikipedia.org/wiki/Socotra' },
{ name: 'Landmarks of the Ancient Kingdom of Saba', place: 'Marib', inscribed: '2023', image: saba, imageCredit: 'CREDIT_saba', imagePage: 'PAGE_saba', detail: 'Temples, walls and irrigation works of the incense-trade kingdom.', wiki: 'https://en.wikipedia.org/wiki/Landmarks_of_the_Ancient_Kingdom_of_Saba,_Marib' },
{ name: 'Dar al-Hajar', place: 'Wadi Dhahr, near Sanaa', inscribed: 'Not inscribed', image: daralhajar, imageCredit: 'CREDIT_daralhajar', imagePage: 'PAGE_daralhajar', detail: 'A palace built on top of a great rock.', wiki: 'https://en.wikipedia.org/wiki/Dar_al-Hajar' },
] };
