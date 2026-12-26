import type { Culture } from '../../types';
// Photos: Wikimedia Commons, credited on each card
import wall from './heritage/wall.jpg';
import palace from './heritage/palace.jpg';
import terracotta from './heritage/terracotta.jpg';
import mogao from './heritage/mogao.jpg';
import huangshan from './heritage/huangshan.jpg';
import potala from './heritage/potala.jpg';
import jiuzhaigou from './heritage/jiuzhaigou.jpg';
import tulou from './heritage/tulou.jpg';

export const heritage: NonNullable<Culture['heritage']> = { total: 61, source: { name: 'Wikipedia: List of World Heritage Sites in China', url: 'https://en.wikipedia.org/wiki/List_of_World_Heritage_Sites_in_China' }, sites: [
{ name: 'The Great Wall', place: 'Northern China', inscribed: '1987', image: wall, imageCredit: 'Severin.stalder, CC BY-SA 3.0', imagePage: 'https://commons.wikimedia.org/wiki/File:The_Great_Wall_of_China_at_Jinshanling-edit.jpg', detail: 'Walls and watchtowers built and rebuilt over some two thousand years; much of what visitors see is from the Ming dynasty.', wiki: 'https://en.wikipedia.org/wiki/Great_Wall_of_China' },
{ name: 'Forbidden City', place: 'Beijing', inscribed: '1987', image: palace, imageCredit: 'Pixelflake, CC BY-SA 3.0', imagePage: 'https://commons.wikimedia.org/wiki/File:The_Forbidden_City_-_View_from_Coal_Hill.jpg', detail: 'The palace of the Ming and Qing emperors, a vast walled complex of timber halls and courtyards.', wiki: 'https://en.wikipedia.org/wiki/Forbidden_City', visitors: { count: 19000000, year: '2025', confidence: 'estimate', source: { name: 'Global Experience Index, via Deep Arrival', url: 'https://deeparrival.com/news/palace-museum-19-million-visitors-louvre-fourth-met-17th-2025/' } } },
{ name: 'Terracotta Army', place: 'Xi’an, Shaanxi', inscribed: '1987', image: terracotta, imageCredit: 'xiquinhosilva, CC BY 2.0', imagePage: 'https://commons.wikimedia.org/wiki/File:51714-Terracota-Army.jpg', detail: 'Thousands of life-size clay soldiers buried to guard the tomb of the first Qin emperor.', wiki: 'https://en.wikipedia.org/wiki/Terracotta_Army', visitors: { count: 11200000, qualifier: 'over', year: '2023', confidence: 'official', covers: 'site museum', source: { name: 'Shaanxi Provincial Government', url: 'https://en.shaanxi.gov.cn/news/sn/202401/t20240103_2312730_wap.html' } } },
{ name: 'Mogao Caves', place: 'Dunhuang, Gansu', inscribed: '1987', image: mogao, imageCredit: '慕尼黑啤酒, CC BY-SA 3.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Jiucenglou_of_Mogao_Caves.jpg', detail: 'Hundreds of Buddhist cave temples with murals and statues, painted and carved over about a thousand years.', wiki: 'https://en.wikipedia.org/wiki/Mogao_Caves' },
{ name: 'Mount Huangshan', place: 'Anhui', inscribed: '1990', image: huangshan, imageCredit: 'Chi King, CC BY 2.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Huangshan_pic_4.jpg', detail: 'Granite peaks, twisted pines and seas of cloud that inspired generations of painters.', wiki: 'https://en.wikipedia.org/wiki/Huangshan' },
{ name: 'Potala Palace', place: 'Lhasa, Tibet', inscribed: '1994', image: potala, imageCredit: 'Ondřej Žváček, CC BY 2.5', imagePage: 'https://commons.wikimedia.org/wiki/File:Potala.jpg', detail: 'The former winter palace of the Dalai Lamas, rising above the Lhasa valley.', wiki: 'https://en.wikipedia.org/wiki/Potala_Palace' },
{ name: 'Jiuzhaigou Valley', place: 'Sichuan', inscribed: '1992', image: jiuzhaigou, imageCredit: 'Chensiyuan, CC BY-SA 4.0', imagePage: 'https://commons.wikimedia.org/wiki/File:1_jiuzhaigou_valley_wu_hua_hai_2011b.jpg', detail: 'Clear blue and green lakes, waterfalls and forested mountains.', wiki: 'https://en.wikipedia.org/wiki/Jiuzhaigou' },
{ name: 'Fujian Tulou', place: 'Fujian', inscribed: '2008', image: tulou, imageCredit: 'Scott Edmunds, CC BY 2.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Three_round,_one_oval,_one_square_(16831811084).jpg', detail: 'Large round and square earthen buildings, each home to a whole clan.', wiki: 'https://en.wikipedia.org/wiki/Fujian_tulou' },
] };
