import type { Culture } from '../../types';
// Photos: Wikimedia Commons, credited on each card
import suomenlinna from './heritage/suomenlinna.jpg';
import rauma from './heritage/rauma.jpg';
import petajavesi from './heritage/petajavesi.jpg';
import verla from './heritage/verla.jpg';
import sammallahti from './heritage/sammallahti.jpg';
import kvarken from './heritage/kvarken.jpg';

const commons = (file: string) => `https://commons.wikimedia.org/wiki/File:${file.replace(/ /g, '_')}`;

export const heritage: NonNullable<Culture['heritage']> = {
  total: 8,
  note: 'In order of inscription. Seven are cultural and one natural (the Kvarken Archipelago, shared with Sweden as the High Coast / Kvarken Archipelago). Two have no photo here: the Struve Geodetic Arc, a chain of survey points across ten countries, and the Aalto Works, added in 2026.',
  source: { name: 'UNESCO World Heritage Centre: Finland', url: 'https://whc.unesco.org/en/statesparties/fi' },
  sites: [
    {
      name: 'Fortress of Suomenlinna',
      place: 'Helsinki',
      inscribed: '1991',
      image: suomenlinna,
      imageCredit: 'Migro, public domain',
      imagePage: commons('Suomenlinna aerial.JPG'),
      detail: 'A sea fortress on islands off Helsinki, begun by Sweden in 1748 as Sveaborg and taken by Russia in 1808. It became Finnish in 1918 and is still lived in, a popular day trip for Helsinki residents.',
      wiki: 'https://en.wikipedia.org/wiki/Suomenlinna',
      visitors: { count: 991000, year: '2024', confidence: 'official', source: { name: 'Suomenlinna Trust, annual report 2024', url: 'https://suomenlinna.fi/wp-content/uploads/2025/03/Toimintakertomus-ja-tilinpaatos-2024-allekirj.pdf' } },
    },
    {
      name: 'Old Rauma',
      place: 'Rauma',
      inscribed: '1991',
      image: rauma,
      imageCredit: 'Mikkoau, CC BY-SA 4.0',
      imagePage: commons('Hauenguano.jpg'),
      detail: 'The best-preserved wooden town in the Nordic countries, with about 600 buildings in a medieval street plan from the 15th century and a Franciscan church. Rauma is also known for its bobbin lace and its own dialect.',
      wiki: 'https://en.wikipedia.org/wiki/Old_Rauma',
      visitors: { count: 500000, qualifier: 'about', year: '2022', confidence: 'official', source: { name: 'Finnish Heritage Agency', url: 'https://museovirasto-craft-assets-production.s3.eu-north-1.amazonaws.com/Meista/Julkaisut/Kestava-matkailu-maailmaperintokohteissa-2023-MV-tulostukseen.pdf' } },
    },
    {
      name: 'Petäjävesi Old Church',
      place: 'Petäjävesi',
      inscribed: '1994',
      image: petajavesi,
      imageCredit: 'Tiia Monto, CC BY-SA 4.0',
      imagePage: commons('Petäjävesi Old Church 2018.jpg'),
      detail: 'A log church built in 1763-1764 on the pattern of a Greek cross, mixing Lutheran plan with Karelian log-building craft and baroque decoration. It was built by the local peasant-carpenters Jaakko and Erkki Leppänen.',
      wiki: 'https://en.wikipedia.org/wiki/Pet%C3%A4j%C3%A4vesi_Old_Church',
      visitors: { count: 11000, qualifier: 'about', year: '2022', confidence: 'official', source: { name: 'Finnish Heritage Agency', url: 'https://museovirasto-craft-assets-production.s3.eu-north-1.amazonaws.com/Meista/Julkaisut/Kestava-matkailu-maailmaperintokohteissa-2023-MV-tulostukseen.pdf' } },
    },
    {
      name: 'Verla Groundwood and Board Mill',
      place: 'Kouvola',
      inscribed: '1996',
      image: verla,
      imageCredit: 'Michael XXLF, CC BY-SA 3.0',
      imagePage: commons('Verla.JPG'),
      detail: 'A rural mill village on the Verla river, founded in 1872 and closed in 1964. It is one of the best-preserved examples of the small-scale wood-pulp and board industry that made Finland rich.',
      wiki: 'https://en.wikipedia.org/wiki/Verla',
    },
    {
      name: 'Bronze Age Burial Site of Sammallahdenmäki',
      place: 'Lappi, Satakunta',
      inscribed: '1999',
      image: sammallahti,
      imageCredit: 'Rauma museum, CC0',
      imagePage: commons('Sammallahdenmäki Bronze age burial site Huilu Long ruin.jpg'),
      detail: 'Thirty-six granite burial cairns from about 1500 to 500 BC, the best surviving group of Bronze Age graves in Finland. The site stands on a former coastline that has since risen from the sea.',
      wiki: 'https://en.wikipedia.org/wiki/Sammallahdenm%C3%A4ki',
      visitors: { count: 11500, qualifier: 'about', year: '2023', confidence: 'official', source: { name: 'Finnish Heritage Agency', url: 'https://museovirasto-craft-assets-production.s3.eu-north-1.amazonaws.com/Meista/Julkaisut/Kestava-matkailu-maailmaperintokohteissa-2023-MV-tulostukseen.pdf' } },
    },
    {
      name: 'High Coast / Kvarken Archipelago',
      place: 'Gulf of Bothnia (Vaasa)',
      inscribed: '2006',
      image: kvarken,
      imageCredit: 'Erik Wannee, CC BY-SA 4.0',
      imagePage: commons('Svedjehamn panorama sett från utsiktstornet Saltkaret.jpg'),
      detail: 'A shallow archipelago of some 5,600 islands that is rising from the sea by about 8 mm a year, so new land appears as the ice-age load lifts. It is shared with Sweden\'s High Coast and is the best place to see glacial uplift.',
      wiki: 'https://en.wikipedia.org/wiki/Kvarken',
    },
  ],
};
