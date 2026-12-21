import type { Culture } from '../../types';
import tallinn from './heritage/tallinn.jpg';
import townHall from './heritage/town-hall.jpg';
import toompea from './heritage/toompea.jpg';
import nevsky from './heritage/nevsky.jpg';
import kuressaare from './heritage/kuressaare.jpg';
import tartuUniversity from './heritage/tartu-university.jpg';
import songFestival from './heritage/song-festival.jpg';
import lahemaa from './heritage/lahemaa.jpg';
import observatory from './heritage/tartu-observatory.jpg';

const commons = (file: string) => `https://commons.wikimedia.org/wiki/File:${file}`;

export const heritage: NonNullable<Culture['heritage']> = {
  total: 2,
  note: 'Estonia has two World Heritage sites: the Historic Centre (Old Town) of Tallinn (1997) and the Struve Geodetic Arc (2005, shared with nine countries). The other cards are the next best-known places; no yearly visitor counts were checked.',
  source: { name: 'UNESCO World Heritage Centre', url: 'https://whc.unesco.org/en/statesparties/ee' },
  sites: [
    { name: 'Historic Centre (Old Town) of Tallinn', place: 'Tallinn', inscribed: '1997', image: tallinn, imageCredit: 'Ben Bender, CC BY-SA 3.0', imagePage: commons('Old_Town_of_Tallinn,_Tallinn,_Estonia_-_panoramio_(58).jpg'), detail: 'A Hanseatic trading town whose medieval street plan, red-roofed merchants’ houses, 13th-century walls and towers and Gothic churches survive in unusual completeness. It was a member of the Hanseatic League from the 14th century.', wiki: 'https://en.wikipedia.org/wiki/Tallinn_Old_Town' },
    { name: 'Tallinn Town Hall', place: 'Tallinn, Town Hall Square', inscribed: 'Inside the 1997 zone', image: townHall, imageCredit: 'Ivar Leidus, CC BY-SA 3.0 ee', imagePage: commons('Tallinna_Raekoda_11-06-2013.jpg'), detail: 'The only surviving Gothic town hall in northern Europe, finished in 1404, on a square that has been the town’s market place for 800 years. Old Thomas, the weathervane of 1530, tops its spire.', wiki: 'https://en.wikipedia.org/wiki/Tallinn_Town_Hall' },
    { name: 'Toompea Castle', place: 'Tallinn, Toompea hill', inscribed: 'Inside the 1997 zone', image: toompea, imageCredit: 'Abrget47j, CC BY-SA 3.0', imagePage: commons('Toompea_loss_2014.jpg'), detail: 'The medieval order castle on Toompea hill with the 46-metre Tall Hermann tower, rebuilt in the 18th century with a pink baroque front. It is now the seat of the Riigikogu.', wiki: 'https://en.wikipedia.org/wiki/Toompea_Castle' },
    { name: 'Alexander Nevsky Cathedral', place: 'Tallinn, Toompea', inscribed: 'Inside the 1997 zone', image: nevsky, imageCredit: 'Diego Delso, CC BY-SA 3.0', imagePage: commons('Catedral_de_Alejandro_Nevsky,_Tallin,_Estonia,_2012-08-11,_DD_46.JPG'), detail: 'An onion-domed Russian Orthodox cathedral built in 1900, when Estonia was part of the Russian Empire. Estonians once saw it as a symbol of Russification, and it has been debated since 2022.', wiki: 'https://en.wikipedia.org/wiki/Alexander_Nevsky_Cathedral,_Tallinn' },
    { name: 'Kuressaare Castle', place: 'Kuressaare, Saaremaa', inscribed: 'Not inscribed', image: kuressaare, imageCredit: 'Stefan Hiienurm, CC BY-SA 4.0', imagePage: commons('Kuressaare_Castle.jpg'), detail: 'A well-preserved 14th-century fortress of the bishops of Ösel–Wiek, built of local dolomite and ringed by a moat and star-shaped bastions. It is among the best-preserved medieval castles in the Baltic region.', wiki: 'https://en.wikipedia.org/wiki/Kuressaare_Castle' },
    { name: 'University of Tartu', place: 'Tartu', inscribed: 'Not inscribed', image: tartuUniversity, imageCredit: 'BigFlyingSaucer, CC BY-SA 3.0', imagePage: commons('University_of_Tartu,_Main_Building,_April_2012.JPG'), detail: 'Founded in 1632 by Swedish king Gustavus Adolphus, Estonia’s oldest and best-known university. The neoclassical main building dates from 1809.', wiki: 'https://en.wikipedia.org/wiki/University_of_Tartu' },
    { name: 'Tartu Observatory', place: 'Tõravere, near Tartu', inscribed: 'Not inscribed', image: observatory, imageCredit: 'Oth, CC BY-SA 3.0', imagePage: commons('Tartu_obs_main_b.jpg'), detail: 'The modern Estonian observatory, a descendant of the Tartu University observatory where Friedrich Struve measured the Struve Geodetic Arc, a 2,820 km chain of survey points from Norway to the Black Sea (World Heritage, 2005). Estonia has several marked points.', wiki: 'https://en.wikipedia.org/wiki/Tartu_Observatory' },
    { name: 'Estonian Song Festival Grounds', place: 'Tallinn, Lauluväljak', inscribed: '2008 (intangible)', image: songFestival, imageCredit: 'ToBreatheAsOne, CC BY-SA 2.0', imagePage: commons('XXV_laulupidu_(3).jpg'), detail: 'The arch-shaped stage built in 1960 hosts the five-yearly Song Festival, where tens of thousands sing together before crowds of 100,000. The Baltic song and dance celebrations are on UNESCO’s intangible heritage list.', wiki: 'https://en.wikipedia.org/wiki/Estonian_Song_Festival' },
    { name: 'Lahemaa National Park', place: 'North coast', inscribed: 'Not inscribed', image: lahemaa, imageCredit: 'Abrget47j, CC BY-SA 3.0', imagePage: commons('Viru_Bog_at_winter.jpg'), detail: 'The first national park of the former Soviet Union (1971): raised bogs such as Viru, boulder-strewn coast, fishing villages and the manor houses of the Baltic German nobility.', wiki: 'https://en.wikipedia.org/wiki/Lahemaa_National_Park' },
  ],
};
