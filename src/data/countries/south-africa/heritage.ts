import type { Culture } from '../../types';
// Photos: Wikimedia Commons, credited on each card
import robben from './heritage/robben.jpg';
import sterkfontein from './heritage/sterkfontein.jpg';
import isimangaliso from './heritage/isimangaliso.jpg';
import drakensberg from './heritage/drakensberg.jpg';
import mapungubwe from './heritage/mapungubwe.jpg';
import capefloral from './heritage/capefloral.jpg';
import richtersveld from './heritage/richtersveld.jpg';

export const heritage: NonNullable<Culture['heritage']> = { total: 12, source: { name: 'Wikipedia: List of World Heritage Sites in South Africa', url: 'https://en.wikipedia.org/wiki/List_of_World_Heritage_Sites_in_South_Africa' }, sites: [
{ name: 'Robben Island', place: 'Western Cape', inscribed: '1999', image: robben, imageCredit: 'South African Tourism from South Africa, CC BY 2.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Robben_Island_-_Cape_Town,_South_Africa_(3883849594).jpg', detail: 'The prison island where Nelson Mandela spent 18 years.', wiki: 'https://en.wikipedia.org/wiki/Robben_Island' },
{ name: 'Fossil Hominid Sites of South Africa', place: 'Gauteng and beyond', inscribed: '1999', image: sterkfontein, imageCredit: 'english Wikipedia user, CC BY-SA 3.0', imagePage: 'https://commons.wikimedia.org/wiki/File:SterkfonteinCave.jpg', detail: 'Caves that have yielded some of the most important early human fossils.', wiki: 'https://en.wikipedia.org/wiki/Sterkfontein' },
{ name: 'iSimangaliso Wetland Park', place: 'KwaZulu-Natal', inscribed: '1999', image: isimangaliso, imageCredit: 'inkie1010, CC BY-SA 3.0', imagePage: 'https://commons.wikimedia.org/wiki/File:GreaterStLucia.jpg', detail: 'Lakes, dunes and reefs with hippos, crocodiles and turtles.', wiki: 'https://en.wikipedia.org/wiki/ISimangaliso_Wetland_Park', visitors: { count: 301331, year: '2025', confidence: 'official', covers: 'paying entries', source: { name: 'iSimangaliso annual report 2025-26', url: 'https://static.pmg.org.za/iSimangaliso_Annual_Report_2025-2026.pdf' } } },
{ name: 'Maloti-Drakensberg Park', place: 'KwaZulu-Natal and Lesotho', inscribed: '2000', image: drakensberg, imageCredit: 'Diriye Amey from Locarno, Switzerland, CC BY 2.0', imagePage: 'https://commons.wikimedia.org/wiki/File:South_Africa_-_Drakensberg_(16261357780).jpg', detail: 'Dramatic mountains holding thousands of San rock paintings.', wiki: 'https://en.wikipedia.org/wiki/Drakensberg' },
{ name: 'Mapungubwe Cultural Landscape', place: 'Limpopo', inscribed: '2003', image: mapungubwe, imageCredit: 'South African Tourism from South Africa, CC BY 2.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Mapungubwe,_Limpopo,_South_Africa_(20535429052).jpg', detail: 'Remains of a trading kingdom that flourished about 800 years ago.', wiki: 'https://en.wikipedia.org/wiki/Mapungubwe_National_Park' },
{ name: 'Cape Floral Region', place: 'Western and Eastern Cape', inscribed: '2004', image: capefloral, imageCredit: 'Danie van der Merwe from Cape Town, South Africa, CC BY 2.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Table_Mountain_DanieVDM.jpg', detail: 'One of the richest areas for plants in the world.', wiki: 'https://en.wikipedia.org/wiki/Table_Mountain' },
{ name: 'Richtersveld Cultural and Botanical Landscape', place: 'Northern Cape', inscribed: '2007', image: richtersveld, imageCredit: 'Andrew Hall, CC BY-SA 3.0', imagePage: 'https://commons.wikimedia.org/wiki/File:Richtersveld_World_Heritage_Site,_Matjieshuts_at_Glybank_near_Kuboes.JPG', detail: 'Mountain desert where Nama herders still move with their flocks.', wiki: 'https://en.wikipedia.org/wiki/Richtersveld' },
] };
