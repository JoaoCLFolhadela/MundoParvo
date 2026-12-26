import type { Culture } from '../../types';
import prague from './heritage/prague.jpg';
import krumlov from './heritage/krumlov.jpg';
import kutnaHora from './heritage/kutna-hora.jpg';
import telc from './heritage/telc.jpg';
import tugendhat from './heritage/tugendhat.jpg';
import litomysl from './heritage/litomysl.jpg';
import olomouc from './heritage/olomouc.jpg';
import zatec from './heritage/zatec.jpg';

const commons = (file: string) => `https://commons.wikimedia.org/wiki/File:${file}`;

export const heritage: NonNullable<Culture['heritage']> = {
  total: 17,
  note: 'Sites are listed by inscription year within each theme. Not shown: Holašovice, Kroměříž, Lednice-Valtice, Zelená Hora, Třebíč, Kladruby, the Erzgebirge mining region, the Great Spa Towns and the Beech Forests.',
  source: { name: 'UNESCO World Heritage Centre', url: 'https://whc.unesco.org/en/statesparties/cz' },
  sites: [
    { name: 'Historic Centre of Prague', place: 'Prague', inscribed: '1992', image: prague, imageCredit: 'Tilman2007, CC BY-SA 4.0', imagePage: commons('Karlův_most_Praha,_Staré_Město_20170810_007.jpg'), detail: 'The city of a hundred spires: Prague Castle, the Gothic Charles Bridge begun in 1357, the Old Town Square and the Jewish Quarter, all on the Vltava. The Old Town and the Lesser Town grew under Charles IV in the 14th century.', wiki: 'https://en.wikipedia.org/wiki/Prague', visitors: { count: 2590000, qualifier: 'about', year: '2024', confidence: 'official', covers: 'Prague Castle', source: { name: 'CzechTourism', url: 'https://tourdata.cz/wp-content/uploads/2025/06/Navstevnost-turistickych-cilu-2024.pdf' } } },
    { name: 'Historic Centre of Český Krumlov', place: 'Český Krumlov', inscribed: '1992', image: krumlov, imageCredit: 'DominikCK1999, CC BY 4.0', imagePage: commons('Blick_auf_das_Stadtzentrum_von_Krumau_(2026).jpg'), detail: 'A small medieval town wrapped in a bend of the Vltava, below a castle with a Baroque theatre and a tower of 54 m. It is one of the best-preserved towns in Central Europe.', wiki: 'https://en.wikipedia.org/wiki/%C4%8Cesk%C3%BD_Krumlov' },
    { name: 'Historic Centre of Telč', place: 'Telč, Vysočina', inscribed: '1992', image: telc, imageCredit: 'Mgr. Pavel Kotrla, CC0', imagePage: commons('Panorama_Telc_namesti_z_vysky.jpg'), detail: 'A Renaissance market square lined with arcaded gabled houses, rebuilt after a fire in 1530 and surrounded by ponds. It is often called a fairy-tale town.', wiki: 'https://en.wikipedia.org/wiki/Tel%C4%8D' },
    { name: 'Kutná Hora and the Church of St Barbara', place: 'Kutná Hora', inscribed: '1995', image: kutnaHora, imageCredit: 'al.trcka, CC BY-SA 3.0', imagePage: commons('Kutná_Hora_(003).jpg'), detail: 'A silver-mining town that rivalled Prague in the 14th century. The Gothic Church of St Barbara, begun in 1388, and the Sedlec cathedral stand beside the famous bone chapel.', wiki: 'https://en.wikipedia.org/wiki/Kutn%C3%A1_Hora' },
    { name: 'Litomyšl Castle', place: 'Litomyšl', inscribed: '1999', image: litomysl, imageCredit: 'Pudelek, CC BY-SA 4.0', imagePage: commons('Litomyšl_(Leitomischl)_chateau_-_by_Pudelek.jpg'), detail: 'A Renaissance arcaded castle of the 1560s, covered in sgraffito, where the composer Bedřich Smetana was born in 1824 in the castle brewery.', wiki: 'https://en.wikipedia.org/wiki/Litomy%C5%A1l_Castle' },
    { name: 'Holy Trinity Column', place: 'Olomouc', inscribed: '2000', image: olomouc, imageCredit: 'Ondraness, CC BY-SA 4.0', imagePage: commons('Sloup_Nejsvětější_Trojice,_Olomouc.jpg'), detail: 'A 35-metre Baroque plague column, built 1716–1754, the largest group of statues in a single mass in Central Europe, with a chapel inside its base.', wiki: 'https://en.wikipedia.org/wiki/Holy_Trinity_Column,_Olomouc' },
    { name: 'Tugendhat Villa', place: 'Brno', inscribed: '2001', image: tugendhat, imageCredit: 'Petr1987, CC BY-SA 4.0', imagePage: commons('Vila_Tugendhat_exterior_Dvorak2.JPG'), detail: 'A modernist villa of 1930 by Ludwig Mies van der Rohe, with open plan living areas, an onyx wall and a glass front. A landmark of functionalist architecture.', wiki: 'https://en.wikipedia.org/wiki/Villa_Tugendhat', visitors: { count: 57000, qualifier: 'over', year: '2025', confidence: 'estimate', source: { name: 'Archiweb', url: 'https://www.archiweb.cz/en/n/home/vilu-tugendhat-loni-navstivilo-57-000-lidi' } } },
    { name: 'Žatec and the Landscape of Saaz Hops', place: 'Žatec', inscribed: '2023', image: zatec, imageCredit: 'ŠJů, CC BY 4.0', imagePage: commons('Žatec,_náměstí_Svobody,_radnice_a_trojiční_sloup.jpg'), detail: 'A town and hop-growing landscape devoted to the Saaz hop for over 700 years, with hop-drying houses, warehouses and the town square. It is the newest Czech site.', wiki: 'https://en.wikipedia.org/wiki/%C5%BDatec' },
  ],
};
