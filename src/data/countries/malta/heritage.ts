import type { Culture } from '../../types';
import valletta from './heritage/valletta.jpg';
import stJohn from './heritage/stjohn.jpg';
import ggantija from './heritage/ggantija.jpg';
import hagarQim from './heritage/hagarqim.jpg';
import mnajdra from './heritage/mnajdra.jpg';
import tarxien from './heritage/tarxien.jpg';
import hypogeum from './heritage/hypogeum.jpg';

const commons = (file: string) => `https://commons.wikimedia.org/wiki/File:${file}`;

export const heritage: NonNullable<Culture['heritage']> = {
  total: 3,
  note: 'Malta has three inscriptions: Valletta, the Hypogeum and the Megalithic Temples (seven temples at five sites). The cards below show the main places within them. No yearly visitor counts were checked.',
  source: { name: 'UNESCO World Heritage Centre', url: 'https://whc.unesco.org/en/statesparties/mt' },
  sites: [
    { name: 'City of Valletta', place: 'Valletta', inscribed: '1980', image: valletta, imageCredit: 'Trajcinema, CC BY 4.0', imagePage: commons('Valletta_Grand_Harbour_from_Upper_Barrakka_Gardens.jpg'), detail: 'The capital founded in 1566 by the Knights of St John after the Great Siege, laid out on a grid on a peninsula between two harbours. Its bastions, palaces, churches and auberges make it one of the densest historic areas in the world.', wiki: 'https://en.wikipedia.org/wiki/Valletta' },
    { name: 'St John’s Co-Cathedral', place: 'Valletta', inscribed: '1980', image: stJohn, imageCredit: 'Diego Delso, CC BY-SA 4.0', imagePage: commons('Concatedral_de_San_Juan,_La_Valeta,_isla_de_Malta,_Malta,_2021-08-25,_DD_246-248_HDR.jpg'), detail: 'The conventual church of the Knights of St John, built 1573–1577. Its plain exterior hides a lavishly baroque interior, with Caravaggio’s Beheading of St John the Baptist in the oratory.', wiki: 'https://en.wikipedia.org/wiki/St._John%27s_Co-Cathedral,_Valletta' },
    { name: 'Ġgantija Temples', place: 'Xagħra, Gozo', inscribed: '1980', image: ggantija, imageCredit: 'Diego Delso, CC BY-SA 4.0', imagePage: commons('Templo_de_%C4%A0gantija,_isla_de_Gozo,_Malta,_2021-08-23,_DD_37.jpg'), detail: 'Two temples built around 3600–3200 BC from huge limestone blocks, the name means “giant’s tower”. They are among the oldest free-standing stone structures in the world, older than Stonehenge and the pyramids.', wiki: 'https://en.wikipedia.org/wiki/%C4%A0gantija' },
    { name: 'Ħaġar Qim', place: 'Qrendi', inscribed: '1980', image: hagarQim, imageCredit: 'Diego Delso, CC BY-SA 4.0', imagePage: commons('Complejo_de_%C4%A6a%C4%A1ar_Qim,_isla_de_Malta,_Malta,_2021-08-25,_DD_63.jpg'), detail: 'A temple complex on a hilltop above the sea, built around 3600–3200 BC, with some of the largest stones used in the Maltese temples; one slab is over 5 m long. Its entrance may be aligned with the sunrise at the equinoxes.', wiki: 'https://en.wikipedia.org/wiki/%C4%A6a%C4%A1ar_Qim' },
    { name: 'Mnajdra', place: 'Qrendi', inscribed: '1980', image: mnajdra, imageCredit: 'Docrgd, CC BY 4.0', imagePage: commons('Mnajdra_Temples,_Malta._01.jpg'), detail: 'Three temples on the cliff below Ħaġar Qim, built between about 3600 and 2500 BC. At the equinoxes and solstices the rising sun lights up the main doorway and inner altars in the south temple.', wiki: 'https://en.wikipedia.org/wiki/Mnajdra' },
    { name: 'Tarxien Temples', place: 'Tarxien', inscribed: '1992', image: tarxien, imageCredit: 'Diego Delso, CC BY-SA 4.0', imagePage: commons('Templos_de_Tarxien,_isla_de_Malta,_Malta,_2021-08-25,_DD_43.jpg'), detail: 'Four temple buildings from about 3150 to 2500 BC, famous for carved spirals, animal friezes and a fragment of a colossal statue of a seated figure. The site was found by farmers in 1913.', wiki: 'https://en.wikipedia.org/wiki/Tarxien_Temples' },
    { name: 'Ħal Saflieni Hypogeum', place: 'Paola', inscribed: '1980', image: hypogeum, imageCredit: 'xiquinhosilva, CC BY 2.0', imagePage: commons('Hal_Saflieni_Hypogeum_%E2%80%93_Middle_Level_%E2%80%93_The_Decorated_Chamber.jpg'), detail: 'An underground complex of chambers on three levels, hewn from the rock around 3300–2500 BC as a sanctuary and burial place for thousands of people. The Middle Level has painted red-ochre spirals and a carved “oracle room” with strange acoustics. It is the only known prehistoric underground temple in the world, according to UNESCO.', wiki: 'https://en.wikipedia.org/wiki/%C4%A6al_Saflieni_Hypogeum' },
  ],
};
