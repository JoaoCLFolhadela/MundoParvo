import type { Dress } from '../../types';
// Photos: Wikimedia Commons, credited on each card
import kukeri from './dress/kukeri.jpg';
import nestinari from './dress/nestinari.jpg';
import folkCostume from './dress/folk-costume.jpg';
import lazarki from './dress/lazarki.jpg';
import shopi from './dress/shopi.jpg';

const commons = (file: string) => `https://commons.wikimedia.org/wiki/File:${file}`;

export const dress: Dress[] = [
  {
    name: 'Kukeri',
    region: 'Razlog and across Bulgaria',
    image: kukeri,
    imageCredit: 'Ivaneskoto (bg.wikipedia), public domain',
    imagePage: commons('Kukeri_razlog.JPG'),
    detail: 'Masked men in shaggy fur or wool, huge bells at the waist and towering horned masks of animals and monsters dance and jump through villages in winter to drive away evil spirits and wake the land. The Surova festival in Pernik region, with kukeri at its heart, is on UNESCO’s intangible heritage list.',
    wiki: 'https://en.wikipedia.org/wiki/Kukeri',
  },
  {
    name: 'Nestinari',
    region: 'Strandzha, Black Sea hinterland',
    image: nestinari,
    imageCredit: 'Apokalipto, CC BY-SA 4.0',
    imagePage: commons('Nestinar.bulgari.jpg'),
    detail: 'On 3–4 June, the feast of Saints Constantine and Helena, the Nestinari dance barefoot on glowing embers in white shirts and red kerchiefs, holding an icon of the saints and entering a trance. The fire-dancing ritual survives in the villages of Strandzha, and the practice is on UNESCO’s intangible heritage list.',
    wiki: 'https://en.wikipedia.org/wiki/Anastenaria',
  },
  {
    name: 'Women’s folk costume',
    region: 'Across the Bulgarian lands',
    image: folkCostume,
    imageCredit: 'Marinayvl, CC BY-SA 4.0',
    imagePage: commons('Bulgarian_folk_costume.jpg'),
    detail: 'The classic woman’s outfit is a long linen shirt, an embroidered apron and a sleeveless coat or dress (sukman or saya) in red, black or white, with a woven belt and a coin or silver necklace. Embroidery colours and patterns tell the region, and the festive set was kept for weddings and Easter.',
  },
  {
    name: 'Lazarki',
    region: 'Gabra, Pirin region',
    image: lazarki,
    imageCredit: 'Пакко, CC BY-SA 3.0',
    imagePage: commons('Lazarki_from_Gabra.jpg'),
    detail: 'On Lazarus Saturday, a week before Easter, groups of unmarried girls in bright festive dress and flower wreaths go through the village singing lazarski songs and dancing at each house. The custom marked a girl’s coming of age and her readiness to marry.',
  },
  {
    name: 'Shopi costume',
    region: 'Tran, Sofia region (Shopluk)',
    image: shopi,
    imageCredit: 'Unknown author, public domain',
    imagePage: commons('A_young_man_from_Tran_heading_out_on_work,_1921.jpg'),
    detail: 'The Shopi of western Bulgaria wore white wool trousers and a dark felted jacket with black braid, a fur cap, leather opinci shoes and a woven belt. A 1921 photograph of a young man from Tran shows the working version of the dress, which survives at festivals in the Shopluk region around Sofia.',
    wiki: 'https://en.wikipedia.org/wiki/Shopi',
  },
];
