import type { Culture } from '../../types';
import photo0 from './heritage/old-friday-mosque.jpg';
import photo1 from './heritage/islamic-centre.jpg';
import photo2 from './heritage/male.jpg';
import photo3 from './heritage/addu-atoll.jpg';
import photo4 from './heritage/muliaage.jpg';
import photo5 from './heritage/hulhumale.jpg';

export const heritage: NonNullable<Culture['heritage']> = {
  total: 0,
  source: {
    name: 'UNESCO · Maldives',
    url: 'https://whc.unesco.org/en/statesparties/mv',
  },
  sites: [
    {
      name: 'Old Friday Mosque',
      place: 'Malé',
      inscribed: 'Not inscribed',
      detail: 'Carvers worked Quranic inscriptions into blocks of coral stone.',
      image: photo0,
      imageCredit: 'Zairon, CC BY-SA 4.0',
      imagePage: 'https://commons.wikimedia.org/wiki/File:Male%27_Hukuru_Miskiy_1.jpg',
    },
    {
      name: 'Islamic Centre',
      place: 'Malé',
      inscribed: 'Not inscribed',
      detail: 'A large golden dome marks the Grand Friday Mosque.',
      image: photo1,
      imageCredit: 'Rhalu7, CC0',
      imagePage: 'https://commons.wikimedia.org/wiki/File:Masjid-al_Sultan_Muhammad_Thakurufaanu_Al_Auzam.jpg',
    },
    {
      name: 'Malé',
      place: 'Kaafu Atoll',
      inscribed: 'Not inscribed',
      detail: 'Seawalls ring the densely built capital island.',
      image: photo2,
      imageCredit: 'Shahee Ilyas, CC BY-SA 3.0',
      imagePage: 'https://commons.wikimedia.org/wiki/File:Mal%C3%A9.jpg',
    },
    {
      name: 'Addu Atoll',
      place: 'Southern Maldives',
      inscribed: 'Not inscribed',
      detail: 'Gan preserves traces of a British air base south of the equator.',
      image: photo3,
      imageCredit: 'NASA, Public domain',
      imagePage: 'https://commons.wikimedia.org/wiki/File:Addu_Atoll_(Landsat).JPG',
    },
    {
      name: 'Muliaage',
      place: 'Malé',
      inscribed: 'Not inscribed',
      detail: 'The presidential residence faces the Old Friday Mosque.',
      image: photo4,
      imageCredit: 'Hassan R., CC BY 2.0',
      imagePage: 'https://commons.wikimedia.org/wiki/File:Muliaage_palace.jpg',
    },
    {
      name: 'Hulhumalé',
      place: 'Kaafu Atoll',
      inscribed: 'Not inscribed',
      detail: 'An artificial island provides space for housing near the capital.',
      image: photo5,
      imageCredit: 'Zairon, CC BY-SA 4.0',
      imagePage: 'https://commons.wikimedia.org/wiki/File:Malediven_R%C3%BCckflug_Hulhumale_6.jpg',
    },
  ],
};
