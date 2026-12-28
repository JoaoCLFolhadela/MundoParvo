import type { Culture } from '../../types';
// Photos: Wikimedia Commons, credited on each card
import shibam from './heritage/shibam.jpg';
import sanaa from './heritage/sanaa.jpg';
import zabid from './heritage/zabid.jpg';
import socotra from './heritage/socotra.jpg';
import saba from './heritage/saba.jpg';
import daralhajar from './heritage/daralhajar.jpg';

export const heritage: NonNullable<Culture['heritage']> = { total: 5, note: 'The country has five World Heritage sites. Dar al-Hajar is a well-known place that is not inscribed.', source: { name: 'Wikipedia: List of World Heritage Sites in Yemen', url: 'https://en.wikipedia.org/wiki/List_of_World_Heritage_Sites_in_Yemen' }, sites: [
{ name: 'Old Walled City of Shibam', place: 'Hadramawt', inscribed: '1982', image: shibam, imageCredit: 'Bkar6190, CC BY-SA 4.0', imagePage: 'https://commons.wikimedia.org/wiki/File:%D9%85%D8%AF%D9%8A%D9%86%D8%A9_%D8%B4%D8%A8%D8%A7%D9%85_%D8%AD%D8%B6%D8%B1%D9%85%D9%88%D8%AA.jpg', detail: 'Tall mud-brick houses packed inside walls in a desert valley.', wiki: 'https://en.wikipedia.org/wiki/Shibam' },
{ name: 'Old City of Sana’a', place: 'Sanaa', inscribed: '1986', image: sanaa, imageCredit: 'ai@ce, CC BY 2.0', imagePage: 'https://commons.wikimedia.org/wiki/File:San%27a03_flickr.jpg', detail: 'Tower houses of brick and stone with white patterns, mosques and markets.', wiki: 'https://en.wikipedia.org/wiki/Old_City_of_Sanaa' },
{ name: 'Historic Town of Zabid', place: 'Al Hudaydah', inscribed: '1993', image: zabid, imageCredit: 'Julien Harneis from Sana\'a, Yemen, CC BY-SA 2.0', imagePage: 'https://commons.wikimedia.org/wiki/File:From_the_Imam%27s_guesthouse_(8682268943).jpg', detail: 'A former capital and seat of Islamic learning, listed as in danger.', wiki: 'https://en.wikipedia.org/wiki/Zabid' },
{ name: 'Socotra Archipelago', place: 'Arabian Sea', inscribed: '2008', image: socotra, imageCredit: 'Hardscarf, CC BY-SA 4.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Socotra_-_dracaena_cinnabari_trees_with_goats.jpg', detail: 'Islands with plants and animals found nowhere else.', wiki: 'https://en.wikipedia.org/wiki/Socotra' },
{ name: 'Landmarks of the Ancient Kingdom of Saba', place: 'Marib', inscribed: '2023', image: saba, imageCredit: 'Ali Mohamed, CC BY-SA 2.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Barran_Temple.jpg', detail: 'Temples, walls and irrigation works of the incense-trade kingdom.', wiki: 'https://en.wikipedia.org/wiki/Landmarks_of_the_Ancient_Kingdom_of_Saba,_Marib' },
{ name: 'Dar al-Hajar', place: 'Wadi Dhahr, near Sanaa', inscribed: 'Not inscribed', image: daralhajar, imageCredit: 'Dar_al_hajar.jpg : Antti Salonen derivative work: MrPanyGoff, CC BY-SA 3.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Dar_al_hajar_edit.jpg', detail: 'A palace built on top of a great rock.', wiki: 'https://en.wikipedia.org/wiki/Dar_al-Hajar' },
] };
