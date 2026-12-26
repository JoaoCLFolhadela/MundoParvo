import type { Culture } from '../../types';
// Photos: Wikimedia Commons, credited on each card
import newgrange from './heritage/newgrange.jpg';
import skellig from './heritage/skellig.jpg';
import moher from './heritage/moher.jpg';
import cashel from './heritage/cashel.jpg';
import glendalough from './heritage/glendalough.jpg';
import tara from './heritage/tara.jpg';

const commons = (file: string) => `https://commons.wikimedia.org/wiki/File:${file}`;

export const heritage: NonNullable<Culture['heritage']> = {
  total: 2,
  note: 'Only two sites are inscribed, so the cards also show four famous sites that are not on the UNESCO list (marked "Tentative list" or "Geopark"): two are on the national tentative list, the Burren and Cliffs of Moher is a UNESCO Global Geopark. Counts are shown only where a published figure was found.',
  source: { name: 'Wikipedia: World Heritage Sites in Ireland (UNESCO data)', url: 'https://en.wikipedia.org/wiki/List_of_World_Heritage_Sites_in_Ireland' },
  sites: [
    {
      name: 'Cliffs of Moher',
      place: 'County Clare',
      inscribed: 'Geopark, not inscribed',
      image: moher,
      imageCredit: 'Laurent Bélanger, CC BY-SA 4.0',
      imagePage: commons('Cliffs of Moher,_Burren,_Ireland.jpg'),
      detail: 'Sea cliffs running 8 km along the Atlantic and rising to 214 m, part of the Burren and Cliffs of Moher UNESCO Global Geopark. Ireland’s most visited natural attraction.',
      wiki: 'https://en.wikipedia.org/wiki/Cliffs_of_Moher',
      visitors: { count: 1490000, qualifier: 'about', year: '2024', confidence: 'official', source: { name: 'Fáilte Ireland visitor attractions survey 2024, via Travel Extra', url: 'https://www.travelextra.ie/failte-ireland-visitor-attractions-survey-reveals-phoenix-park-visitor-centre-top/' }, covers: 'Cliffs of Moher Visitor Experience', note: 'Published rounded figure.' },
    },
    {
      name: 'Brú na Bóinne',
      place: 'County Meath',
      inscribed: '1993',
      image: newgrange,
      imageCredit: 'Shira, CC BY 2.5 PL',
      imagePage: commons('Newgrange.JPG'),
      detail: 'Archaeological ensemble of three great passage tombs, Newgrange, Knowth and Dowth, built about 5,000 years ago. Newgrange’s passage fills with light at the winter solstice sunrise.',
      wiki: 'https://en.wikipedia.org/wiki/Br%C3%BA_na_B%C3%B3inne',
      visitors: { count: 133991, year: '2024', confidence: 'official', source: { name: 'Office of Public Works, via Ireland Family Vacations', url: 'https://irelandfamilyvacations.com/irelands-most-visited-heritage-sites-2024/attractions/' } },
    },
    {
      name: 'Sceilg Mhichíl (Skellig Michael)',
      place: 'County Kerry',
      inscribed: '1996',
      image: skellig,
      imageCredit: 'Jerzy Strzelecki, CC BY-SA 3.0',
      imagePage: commons('Skellig_Michael03(js).jpg'),
      detail: 'A rocky island 12 km off the Kerry coast with a monastery of beehive stone huts built from the 7th century. Landings are capped each season to protect it.',
      wiki: 'https://en.wikipedia.org/wiki/Skellig_Michael',
      visitors: { count: 15762, year: '2024', confidence: 'official', source: { name: 'Office of Public Works, via Radio Kerry', url: 'https://www.radiokerry.ie/news/over-600000-visited-opw-sites-in-kerry-in-2024-465486' } },
    },
    {
      name: 'Rock of Cashel',
      place: 'County Tipperary',
      inscribed: 'Tentative list',
      image: cashel,
      imageCredit: 'Mike Searle, CC BY-SA 2.0',
      imagePage: commons('Rock_of_Cashel,_Tipperary.jpg'),
      detail: 'A limestone outcrop crowned by a round tower, a Romanesque chapel and a Gothic cathedral; the seat of the kings of Munster. Part of the tentative "Royal Sites of Ireland".',
      wiki: 'https://en.wikipedia.org/wiki/Rock_of_Cashel',
      visitors: { count: 365505, year: '2024', confidence: 'official', source: { name: 'Office of Public Works, via Ireland Family Vacations', url: 'https://irelandfamilyvacations.com/irelands-most-visited-heritage-sites-2024/attractions/' } },
    },
    {
      name: 'Glendalough',
      place: 'County Wicklow',
      inscribed: 'Tentative list',
      image: glendalough,
      imageCredit: 'Wikimedia Commons contributor, CC BY-SA 3.0',
      imagePage: commons('Glendalough,_Ireland.jpg'),
      detail: 'A glacial valley of two lakes with a monastery founded by St Kevin in the 6th century; its 30 m round tower is a landmark. Part of the tentative "Early Medieval Monastic Sites".',
      wiki: 'https://en.wikipedia.org/wiki/Glendalough',
      visitors: { count: 1000000, qualifier: 'about', year: '2023', confidence: 'estimate', source: { name: 'Fáilte Ireland, Glendalough visitor masterplan', url: 'https://www.failteireland.ie/FailteIreland/media/WebsiteStructure/Documents/Irelands%20Ancient%20East/glendalough-wicklow-mountains-national-park-visitor-experience-management-masterplan_1023_summary-document.pdf' } },
    },
    {
      name: 'Hill of Tara',
      place: 'County Meath',
      inscribed: 'Tentative list',
      image: tara,
      imageCredit: 'Philipp Reichmuth, CC BY-SA 4.0',
      imagePage: commons('Hill_of_Tara_panoramic_view.jpg'),
      detail: 'The ancient ritual seat of the High Kings of Ireland, with earthworks, the Lia Fáil stone and passage tombs. Part of the tentative "Royal Sites of Ireland".',
      wiki: 'https://en.wikipedia.org/wiki/Hill_of_Tara',
      visitors: { count: 170000, qualifier: 'about', year: '2025', confidence: 'computed', covers: 'average of two years', source: { name: 'Office of Public Works, via Drogheda Life', url: 'https://droghedalife.com/more-than-1-7-million-visitors-flocked-to-meath-heritage-sites-over-two-years/' } },
    },
  ],
};
