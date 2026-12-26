import type { Culture } from '../../types';
// Photos: Wikimedia Commons, credited on each card
import schoenbrunn from './heritage/schoenbrunn.jpg';
import vienna from './heritage/vienna.jpg';
import hallstatt from './heritage/hallstatt.jpg';
import salzburg from './heritage/salzburg.jpg';
import wachau from './heritage/wachau.jpg';
import semmering from './heritage/semmering.jpg';

const commons = (file: string) => `https://commons.wikimedia.org/wiki/File:${file}`;

export const heritage: NonNullable<Culture['heritage']> = {
  total: 12,
  source: { name: 'UNESCO World Heritage Centre', url: 'https://whc.unesco.org/en/statesparties/at' },
  sites: [
    {
      name: 'Palace and Gardens of Schönbrunn',
      place: 'Vienna',
      inscribed: '1996',
      image: schoenbrunn,
      imageCredit: 'C.Stadler/Bwag, CC BY-SA 4.0',
      imagePage: commons('Wien_-_Schloss_Schönbrunn.JPG'),
      detail: 'The Habsburgs\' baroque summer palace, with 1,441 rooms, a great garden and the oldest zoo in the world (1752). Maria Theresa shaped it into the form seen today.',
      wiki: 'https://en.wikipedia.org/wiki/Sch%C3%B6nbrunn_Palace',
      visitors: { count: 3963000, qualifier: 'about', year: '2025', confidence: 'official', source: { name: 'Schönbrunn Group', url: 'https://www.schoenbrunn-group.com/fileadmin/content_group/Presse/Presseaussendungen_DE/20250114_PA_Besucherzahlen_2025.pdf' } },
    },
    {
      name: 'Historic Centre of Vienna',
      place: 'Vienna',
      inscribed: '2001',
      image: vienna,
      imageCredit: 'C.Stadler/Bwag, CC BY-SA 4.0',
      imagePage: commons('Wien_-_Stephansdom_(1).JPG'),
      detail: 'Medieval, baroque and Ringstrasse Vienna around St Stephen\'s Cathedral, the Hofburg and the Opera. Placed on UNESCO\'s danger list in 2017 over a planned high-rise near the Ringstrasse.',
      wiki: 'https://en.wikipedia.org/wiki/Historic_Centre_of_Vienna',
      visitors: { count: 2129677, year: '2025', confidence: 'estimate', covers: 'Kunsthistorisches Museum', source: { name: 'Wien Kultur', url: 'https://wienkultur.info/wien-besucherzahlen/' } },
    },
    {
      name: 'Historic Centre of Salzburg',
      place: 'Salzburg',
      inscribed: '1996',
      image: salzburg,
      imageCredit: 'Thomas Pintaric, CC BY-SA 3.0',
      imagePage: commons('SalzburgerAltstadt02b.jpg'),
      detail: 'A baroque old town below the Hohensalzburg fortress, once ruled by prince-archbishops. Mozart was born here in 1756.',
      wiki: 'https://en.wikipedia.org/wiki/Salzburg',
      visitors: { count: 1400000, qualifier: 'over', year: '2025', confidence: 'official', covers: 'Hohensalzburg Fortress', source: { name: 'MeinBezirk', url: 'https://www.meinbezirk.at/salzburg/c-freizeit/2025-war-rekordjahr-fuer-salzburger-burgen_a8035522' } },
    },
    {
      name: 'Hallstatt–Dachstein / Salzkammergut Cultural Landscape',
      place: 'Hallstatt, Upper Austria',
      inscribed: '1997',
      image: hallstatt,
      imageCredit: 'C.Stadler/Bwag, CC BY-SA 4.0',
      imagePage: commons('Hallstatt_-_Zentrum_.JPG'),
      detail: 'A lakeside village on a mountain shelf, where salt has been mined for some 7,000 years. The Iron Age "Hallstatt culture" is named after it.',
      wiki: 'https://en.wikipedia.org/wiki/Hallstatt',
      visitors: { count: 1200000, qualifier: 'about', year: '2025', confidence: 'official', covers: 'day visitors to Hallstatt', source: { name: 'Mayor of Hallstatt, via ORF', url: 'https://ooe.orf.at/stories/3335064/' } },
    },
    {
      name: 'Wachau Cultural Landscape',
      place: 'Lower Austria',
      inscribed: '2000',
      image: wachau,
      imageCredit: 'C.Stadler/Bwag, CC BY-SA 4.0',
      imagePage: commons('Wachau_(2).JPG'),
      detail: 'A 36 km stretch of the Danube between Melk and Krems with terraced vineyards, apricot orchards, castle ruins and the baroque Melk Abbey.',
      wiki: 'https://en.wikipedia.org/wiki/Wachau',
    },
    {
      name: 'Semmering Railway',
      place: 'Lower Austria and Styria',
      inscribed: '1998',
      image: semmering,
      imageCredit: 'C.Stadler/Bwag, CC BY-SA 4.0',
      imagePage: commons('Semmering_-_Semmeringbahn,_20-Schilling-Blick.JPG'),
      detail: 'One of the first mountain railways in the world, opened in 1854 with 14 tunnels, 16 viaducts and over 100 stone bridges across the Alps. It still carries trains today.',
      wiki: 'https://en.wikipedia.org/wiki/Semmering_railway',
    },
  ],
};
