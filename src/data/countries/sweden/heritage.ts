import type { Culture } from '../../types';
import drottningholm from './heritage/drottningholm.jpg';
import birka from './heritage/birka.jpg';
import tanum from './heritage/tanum.jpg';
import engelsberg from './heritage/engelsberg.jpg';
import falun from './heritage/falun.jpg';
import visby from './heritage/visby.jpg';
import karlskrona from './heritage/karlskrona.jpg';
import skogskyrkogarden from './heritage/skogskyrkogarden.jpg';
import gammelstad from './heritage/gammelstad.jpg';

const commons = (file: string) => `https://commons.wikimedia.org/wiki/File:${file}`;

export const heritage: NonNullable<Culture['heritage']> = {
  total: 15,
  note: 'Nine of the 15 sites are shown; the rest are Laponia, the Agricultural Landscape of Southern Öland, the Decorated Farmhouses of Hälsingland, the Grimeton Radio Station at Varberg, the Struve Geodetic Arc and the High Coast / Kvarken Archipelago.',
  source: { name: 'UNESCO World Heritage Centre', url: 'https://whc.unesco.org/en/statesparties/se' },
  sites: [
    { name: 'Royal Domain of Drottningholm', place: 'Lovön, Stockholm', inscribed: '1991', image: drottningholm, imageCredit: 'Holger.Ellgaard, CC BY-SA 3.0', imagePage: commons('Drottningholm_kollage_2011abc.jpg'), detail: 'The best-preserved royal residence in Sweden, begun in 1662 and modelled on Versailles, with a baroque park and a court theatre of 1766 that still has its original stage machinery. It is the private home of the royal family.', wiki: 'https://en.wikipedia.org/wiki/Drottningholm_Palace' },
    { name: 'Birka and Hovgården', place: 'Lake Mälaren', inscribed: '1993', image: birka, imageCredit: 'Holger.Ellgaard, CC BY-SA 3.0', imagePage: commons('Birka_Ansgar_2008.jpg'), detail: 'The Viking-age trading town on the island of Björkö, active from about 750 to 975, and the royal estate of Hovgården beside it. Over 3,000 graves have been found, and it is the best-known early town of Sweden.', wiki: 'https://en.wikipedia.org/wiki/Birka' },
    { name: 'Rock Carvings in Tanum', place: 'Bohuslän', inscribed: '1994', image: tanum, imageCredit: 'Wikimedia Commons, public domain', imagePage: commons('Tanumshede_2005_rock_carvings_5.jpg'), detail: 'Some 600 panels of Bronze Age carvings of ships, hunters, animals and sun symbols, made between about 1700 and 500 BC when the sea reached the rock.', wiki: 'https://en.wikipedia.org/wiki/Rock_Carvings_in_Tanum' },
    { name: 'Engelsberg Ironworks', place: 'Västmanland', inscribed: '1993', image: engelsberg, imageCredit: 'Jürgen Howaldt, CC BY-SA 2.0 de', imagePage: commons('Engelsberg-Huettenwerk-01.jpg'), detail: 'A well-preserved ironworks from the 17th to 19th centuries, a rare complete example of the Bergslagen iron industry that made Sweden a leading exporter of iron.', wiki: 'https://en.wikipedia.org/wiki/Engelsberg_Ironworks' },
    { name: 'Mining Area of the Great Copper Mountain', place: 'Falun', inscribed: '2001', image: falun, imageCredit: 'Arild Vågen, CC BY-SA 4.0', imagePage: commons('Falu_koppargruva_July_2017_01.jpg'), detail: 'A giant open pit, left by centuries of copper mining that peaked in the 17th century, when the mine supplied much of Europe’s copper and funded Sweden’s wars. It also gave the red paint (falu rödfärg) seen on Swedish cottages.', wiki: 'https://en.wikipedia.org/wiki/Falun_Mine', visitors: { count: 77604, year: '2025', confidence: 'official', covers: 'Falun Mine', source: { name: 'Sveriges Museer', url: 'https://sverigesmuseer.se/wp-content/uploads/2026/01/museibesoken-2025-fran-sveriges-museer.pdf' } } },
    { name: 'Hanseatic Town of Visby', place: 'Gotland', inscribed: '1995', image: visby, imageCredit: 'L.G.foto, CC BY-SA 4.0', imagePage: commons('0522Visby_domkyrka.jpg'), detail: 'The best-preserved medieval walled trading town in Scandinavia, with a 3.4 km ring wall of the 13th century, church ruins and merchant houses from its time as a Hanseatic hub.', wiki: 'https://en.wikipedia.org/wiki/Visby', visitors: { count: 384014, year: '2025', confidence: 'official', covers: 'Gotland Museum', source: { name: 'Sveriges Museer', url: 'https://sverigesmuseer.se/wp-content/uploads/2026/01/museibesoken-2025-fran-sveriges-museer.pdf' } } },
    { name: 'Naval Port of Karlskrona', place: 'Blekinge', inscribed: '1998', image: karlskrona, imageCredit: 'Udo Schröter, CC BY-SA 2.5', imagePage: commons('Admiralstorn_karlskrona_väst.jpg'), detail: 'A baroque naval base founded in 1680, planned on a grid to house the fleet, dockyards and fortifications, and still a working Swedish Navy base.', wiki: 'https://en.wikipedia.org/wiki/Karlskrona_Naval_Base', visitors: { count: 217851, year: '2025', confidence: 'official', covers: 'Naval Museum', source: { name: 'Sveriges Museer', url: 'https://sverigesmuseer.se/wp-content/uploads/2026/01/museibesoken-2025-fran-sveriges-museer.pdf' } } },
    { name: 'Skogskyrkogården', place: 'Stockholm', inscribed: '1994', image: skogskyrkogarden, imageCredit: 'Holger Ellgaard, CC BY-SA 3.0', imagePage: commons('Skogskyrk_Grav_2006.jpg'), detail: 'The Woodland Cemetery, designed 1917–1920 by Asplund and Lewerentz, a landmark of Nordic classicism that blends buildings and pine forest into one landscape.', wiki: 'https://en.wikipedia.org/wiki/Skogskyrkog%C3%A5rden' },
    { name: 'Church Town of Gammelstad', place: 'Luleå', inscribed: '1996', image: gammelstad, imageCredit: 'Bengt A. Lundberg, CC BY 2.5', imagePage: commons('Gammelstads_kyrkstad_-_KMB_-_16000300032038.jpg'), detail: 'A stone church from the 15th century ringed by 424 small wooden houses where farmers from the surrounding area stayed over weekends and holidays when they came to worship. It is the largest such church town in Sweden.', wiki: 'https://en.wikipedia.org/wiki/Gammelstad' },
  ],
};
