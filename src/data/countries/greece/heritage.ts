import type { Culture } from '../../types';
import acropolis from './heritage/acropolis.jpg';
import meteora from './heritage/meteora.jpg';
import athos from './heritage/athos.jpg';
import knossos from './heritage/knossos.jpg';
import epidaurus from './heritage/epidaurus.jpg';
import mystras from './heritage/mystras.jpg';
import rhodes from './heritage/rhodes.jpg';

const commons = (file: string) => `https://commons.wikimedia.org/wiki/File:${file}`;

export const heritage: NonNullable<Culture['heritage']> = {
  total: 21,
  note: 'Sites are shown in no particular order.',
  source: { name: 'UNESCO World Heritage Centre', url: 'https://whc.unesco.org/en/statesparties/gr' },
  sites: [
    { name: 'Acropolis, Athens', place: 'Athens', inscribed: '1987', image: acropolis, imageCredit: 'Yair Haklai, CC BY-SA 3.0', imagePage: commons('Acropolis_of_Athens.jpg'), detail: 'The rock above Athens crowned by the Parthenon, the Erechtheion and the Propylaea, built in the 5th century BC under Pericles; the best-known symbol of Classical Greece.', wiki: 'https://en.wikipedia.org/wiki/Acropolis_of_Athens', visitors: { count: 4609113, year: '2025', confidence: 'official', source: { name: 'Hellenic Statistical Authority', url: 'https://www.statistics.gr/documents/20181/a49a7dd9-68ec-3596-4a83-efd8176b4a15' } } },
    { name: 'Meteora', place: 'Thessaly', inscribed: '1988', image: meteora, imageCredit: 'Nikolaos Dresos, CC BY-SA 4.0', imagePage: commons('Monastery_of_Rousanou_in_mist,_Meteora,_Greece.jpg'), detail: 'Orthodox monasteries perched on sandstone pillars up to 400 m high; monks first retreated here in the 11th century, and six monasteries are still inhabited.', wiki: 'https://en.wikipedia.org/wiki/Meteora', visitors: { count: 2500000, qualifier: 'about', year: '2024', confidence: 'estimate', source: { name: 'To Vima', url: 'https://www.tovima.com/travel/meteora/' } } },
    { name: 'Mount Athos', place: 'Chalkidiki', inscribed: '1988', image: athos, imageCredit: 'malenki, CC BY-SA 3.0', imagePage: commons('Mount_Athos,_pictured_from_west-northwest.jpg'), detail: 'A self-governing monastic republic of 20 monasteries, active for over a thousand years; women have not been allowed to enter since the 10th century.', wiki: 'https://en.wikipedia.org/wiki/Mount_Athos' },
    { name: 'Palace of Knossos (Minoan Palatial Centres)', place: 'Crete', inscribed: '2025', image: knossos, imageCredit: 'Cayambe, CC BY-SA 4.0', imagePage: commons('Knossos,_Sept._2019a.jpg'), detail: 'The largest Minoan palace, a maze of rooms and frescoes of about 1900–1400 BC, excavated and partly reconstructed by Arthur Evans from 1900.', wiki: 'https://en.wikipedia.org/wiki/Knossos', visitors: { count: 977299, year: '2025', confidence: 'official', covers: 'Palace of Knossos', source: { name: 'Hellenic Statistical Authority', url: 'https://www.statistics.gr/documents/20181/a49a7dd9-68ec-3596-4a83-efd8176b4a15' } } },
    { name: 'Sanctuary of Asklepios at Epidaurus', place: 'Peloponnese', inscribed: '1988', image: epidaurus, imageCredit: 'Carole Raddato, CC BY-SA 2.0', imagePage: commons('Epidaurus,_Greece.jpg'), detail: 'The healing sanctuary of the god Asklepios, with a 4th-century BC theatre for about 14,000 spectators whose acoustics still carry a whisper to the top row.', wiki: 'https://en.wikipedia.org/wiki/Epidaurus', visitors: { count: 525113, year: '2025', confidence: 'official', source: { name: 'Hellenic Statistical Authority', url: 'https://www.statistics.gr/documents/20181/a49a7dd9-68ec-3596-4a83-efd8176b4a15' } } },
    { name: 'Mystras', place: 'Peloponnese', inscribed: '1989', image: mystras, imageCredit: 'Bgabel, CC BY-SA 3.0', imagePage: commons('Mystras,_Greece.jpg'), detail: 'A Byzantine hill-town of churches, palaces and monasteries near Sparta, the cultural centre of the empire’s last decades before its fall in 1460.', wiki: 'https://en.wikipedia.org/wiki/Mystras', visitors: { count: 137611, year: '2025', confidence: 'official', source: { name: 'Hellenic Statistical Authority', url: 'https://www.statistics.gr/documents/20181/a49a7dd9-68ec-3596-4a83-efd8176b4a15' } }, imagePage: 'https://commons.wikimedia.org/wiki/File:GR-mystras-pantanassa-kirche-aussen.jpg' },
    { name: 'Medieval City of Rhodes', place: 'Rhodes', inscribed: '1988', image: rhodes, imageCredit: 'Go-2-nice-places, CC BY-SA 3.0', imagePage: commons('Rhodes_Old_Town_Fortifications.JPG'), detail: 'A walled city built by the Knights of St John between 1309 and 1522, with the Palace of the Grand Master and the Street of the Knights.', wiki: 'https://en.wikipedia.org/wiki/Medieval_City_of_Rhodes', visitors: { count: 311611, year: '2025', confidence: 'official', covers: 'Grand Master’s Palace', source: { name: 'Hellenic Statistical Authority', url: 'https://www.statistics.gr/documents/20181/a49a7dd9-68ec-3596-4a83-efd8176b4a15' } }, imagePage: 'https://commons.wikimedia.org/wiki/File:Rhodes,_Grand_Master_Palace_02.JPG' },
  ],
};
