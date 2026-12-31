import type { Culture } from '../../types';
import photo0 from './heritage/ancient-ksour-of-ouadane-chinguetti-tichitt-and-oualata.jpg';
import photo1 from './heritage/banc-darguin-national-park.jpg';
import photo2 from './heritage/chinguetti.jpg';
import photo3 from './heritage/richat-structure.jpg';
import photo4 from './heritage/nouakchott.jpg';
import photo5 from './heritage/terjit.jpg';

export const heritage: NonNullable<Culture['heritage']> = {
  total: 2,
  source: {
    name: 'UNESCO · Mauritania',
    url: 'https://whc.unesco.org/en/statesparties/mr',
  },
  sites: [
    {
      name: 'Ancient Ksour of Ouadane, Chinguetti, Tichitt and Oualata',
      place: 'Mauritanian Sahara',
      inscribed: '1996',
      detail: 'Four caravan towns grew around trade and Islamic scholarship. The ruins shown here are at Ouadane.',
      image: photo0,
      imageCredit: 'Clemens Schmillen, CC BY-SA 4.0',
      imagePage: 'https://commons.wikimedia.org/wiki/File:OuadaneOldTown1.jpg',
    },
    {
      name: 'Banc d’Arguin National Park',
      place: 'Atlantic coast',
      inscribed: '1989',
      detail: 'Shallow waters and tidal flats support large populations of migratory birds.',
      image: photo1,
      imageCredit: 'PNBA, CC BY-SA 4.0',
      imagePage: 'https://commons.wikimedia.org/wiki/File:Vue_a%C3%A9rienne_du_Parc_National_du_Banc_d%27Arguin_(PNBA).jpg',
    },
    {
      name: 'Chinguetti',
      place: 'Adrar',
      inscribed: 'Part of the 1996 listing',
      detail: 'Stone houses and manuscript libraries line the old town, part of the wider listed caravan settlements.',
      image: photo2,
      imageCredit: 'François COLIN, CC BY-SA 2.5',
      imagePage: 'https://commons.wikimedia.org/wiki/File:Chinguetti-Vue_Goblale_Vieille_ville.jpg',
    },
    {
      name: 'Richat Structure',
      place: 'Adrar region',
      inscribed: 'Not inscribed',
      detail: 'Concentric rock formations form a vast geological feature.',
      image: photo3,
      imageCredit: 'NASA, Public domain',
      imagePage: 'https://commons.wikimedia.org/wiki/File:Richat_Structure_ISS030-E-12516.jpg',
    },
    {
      name: 'Nouakchott',
      place: 'Atlantic coast',
      inscribed: 'Not inscribed',
      detail: 'The capital grew from a small settlement into a coastal city.',
      image: photo4,
      imageCredit: 'Laminesall96, CC BY-SA 4.0',
      imagePage: 'https://commons.wikimedia.org/wiki/File:Nouakchott.jpg',
    },
    {
      name: 'Terjit',
      place: 'Adrar region',
      inscribed: 'Not inscribed',
      detail: 'A spring feeds a palm oasis between steep cliffs.',
      image: photo5,
      imageCredit: 'Ji-Elle, CC BY-SA 3.0',
      imagePage: 'https://commons.wikimedia.org/wiki/File:Oasis_de_Tergit_(02).jpg',
    },
  ],
};
