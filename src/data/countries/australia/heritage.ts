import type { Culture } from '../../types';
import reef from './heritage/reef.jpg';
import kakadu from './heritage/kakadu.jpg';
import tasmania from './heritage/tasmania.jpg';
import uluru from './heritage/uluru.jpg';
import bluemountains from './heritage/bluemountains.jpg';
import exhibition from './heritage/exhibition.jpg';
import opera from './heritage/opera.jpg';
import portarthur from './heritage/portarthur.jpg';

const commons = (file: string) => `https://commons.wikimedia.org/wiki/File:${file}`;

export const heritage: NonNullable<Culture['heritage']> = {
  total: 21,
  note: 'Sites are listed by inscription year.',
  source: { name: 'UNESCO World Heritage Centre: Australia', url: 'https://whc.unesco.org/en/statesparties/au' },
  sites: [
    { name: "Great Barrier Reef", place: "Queensland coast", inscribed: "1981", image: reef, imageCredit: "NASA/Kjell Lindgren, public domain", imagePage: commons("ISS-45_StoryOfWater,_Great_Barrier_Reef,_Australia.jpg"), detail: "The largest coral reef system on Earth, running about 2,300 km along the north-east coast, with hundreds of kinds of coral and about 1,500 species of fish. Pictured from the International Space Station.", wiki: "https://en.wikipedia.org/wiki/Great_Barrier_Reef", visitors: { count: 2380000, qualifier: 'about', year: '2025', confidence: 'official', source: { name: 'Reef Authority, via Camper Champ', url: 'https://camperchamp.com.au/statistics/australia/great-barrier-reef/' } } },
    { name: "Kakadu National Park", place: "Northern Territory", inscribed: "1981", image: kakadu, imageCredit: "Tourism NT, Attribution", imagePage: commons("Kakadu_2431.jpg"), detail: "Wetlands, escarpments and rock art made over many thousands of years, on land its Aboriginal owners manage together with the parks service.", wiki: "https://en.wikipedia.org/wiki/Kakadu_National_Park", visitors: { count: 176230, year: '2024-25', confidence: 'official', source: { name: 'Parks Australia, via Camper Champ', url: 'https://camperchamp.com.au/national-parks-statistics/kakadu/' } } },
    { name: "Tasmanian Wilderness", place: "South-west and central Tasmania", inscribed: "1982", image: tasmania, imageCredit: "JJ Harrison, CC BY-SA 3.0", imagePage: commons("Lake_Judd_from_Mt_Eliza.jpg"), detail: "One of the last large temperate wildernesses, with old rainforest, glacial lakes and caves that hold traces of people from the last ice age. Pictured: Lake Judd.", wiki: "https://en.wikipedia.org/wiki/Tasmanian_Wilderness_World_Heritage_Area" },
    { name: "Uluṟu-Kata Tjuṯa National Park", place: "Northern Territory", inscribed: "1987", image: uluru, imageCredit: "Ek2030372672, CC BY-SA 4.0", imagePage: commons("ULURU.jpg"), detail: "The great sandstone rock of Uluṟu and the domes of Kata Tjuṯa, sacred to the Anangu people. Climbing Uluṟu has been banned since 2019.", wiki: "https://en.wikipedia.org/wiki/Ulu%E1%B9%9Fu-Kata_Tju%E1%B9%AFa_National_Park", visitors: { count: 245238, year: '2023-24', confidence: 'official', source: { name: 'Parks Australia', url: 'https://parksaustralia.gov.au/news/uluru-kata-tjuta-national-park-wins-prestigious-award-major-tourist-attraction/' } } },
    { name: "Greater Blue Mountains Area", place: "New South Wales", inscribed: "2000", image: bluemountains, imageCredit: "JJ Harrison, CC BY-SA 3.0", imagePage: commons("Three_Sisters_Sunset.jpg"), detail: "Sandstone cliffs, gorges and eucalypt forest west of Sydney, where the oil from the leaves gives the blue haze. Pictured: the Three Sisters.", wiki: "https://en.wikipedia.org/wiki/Blue_Mountains_(New_South_Wales)" },
    { name: "Royal Exhibition Building and Carlton Gardens", place: "Melbourne", inscribed: "2004", image: exhibition, imageCredit: "Diliff and Ian Fieggen, CC BY 2.5", imagePage: commons("Royal_exhibition_building_tulips_straight.jpg"), detail: "A great domed hall built for the international exhibition of 1880, where the first federal Parliament was opened in 1901.", wiki: "https://en.wikipedia.org/wiki/Royal_Exhibition_Building" },
    { name: "Sydney Opera House", place: "Sydney", inscribed: "2007", image: opera, imageCredit: "Matthew Field, CC BY-SA 3.0", imagePage: commons("Sydney_opera_house_side_view.jpg"), detail: "Jørn Utzon’s shell-roofed performing arts centre on the harbour, opened in 1973 and one of the best-known buildings of the 20th century.", wiki: "https://en.wikipedia.org/wiki/Sydney_Opera_House" },
    { name: "Australian Convict Sites", place: "Port Arthur, Tasmania, and ten other places", inscribed: "2010", image: portarthur, imageCredit: "Martybugs at en.wikipedia, CC BY-SA 3.0", imagePage: commons("PortArthurPenitentiary.jpg"), detail: "Eleven sites that show how Britain transported convicts and used their labour to settle the continent. Pictured: the penitentiary at Port Arthur.", wiki: "https://en.wikipedia.org/wiki/Australian_Convict_Sites" },
  ],
};
