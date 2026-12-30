import type { Culture } from '../../types';
import photo0 from './heritage/amphitheatre-of-el-jem.jpg';
import photo1 from './heritage/dougga.jpg';
import photo2 from './heritage/kairouan.jpg';
import photo3 from './heritage/medina-of-tunis.jpg';
import photo4 from './heritage/carthage.jpg';
import photo5 from './heritage/ichkeul-national-park.jpg';

export const heritage: NonNullable<Culture['heritage']> = {
  total: 9,
  source: {
    name: 'UNESCO · Tunisia',
    url: 'https://whc.unesco.org/en/statesparties/tn',
  },
  sites: [
    {
      name: 'Amphitheatre of El Jem',
      place: 'Mahdia',
      inscribed: '1979',
      detail: 'The vaulted passages beneath the Roman arena survive alongside tiers of seats.',
      image: photo0,
      imageCredit: 'Carole Raddato, CC BY-SA 2.0',
      imagePage:
        'https://commons.wikimedia.org/wiki/File:The_Amphitheatre_of_El_Jem,_built_around_AD_238_in_Thysdrus_in_Africa_Proconsularis,_the_estimated_capacity_is_35,000,_Tunisia_-_52717762494.jpg',
    },
    {
      name: 'Dougga',
      place: 'Béja',
      inscribed: '1997',
      detail: 'A Roman theatre and temples overlook rolling farmland.',
      image: photo1,
      imageCredit: 'Emna Trabelsi, CC BY-SA 3.0',
      imagePage: 'https://commons.wikimedia.org/wiki/File:Dougga,_Beja.jpg',
    },
    {
      name: 'Kairouan',
      place: 'Central Tunisia',
      inscribed: '1988',
      detail: 'Courtyards, reservoirs and the Great Mosque reflect the city’s early Islamic history.',
      image: photo2,
      imageCredit: 'Marek Szarejko, CC BY-SA 2.0',
      imagePage: 'https://commons.wikimedia.org/wiki/File:Great_Mosque_of_Kairouan_Panorama_-_Grande_Mosqu%C3%A9e_de_Kairouan_Panorama.jpg',
    },
    {
      name: 'Medina of Tunis',
      place: 'Tunis',
      inscribed: '1979',
      detail: 'Covered market streets radiate from the Zitouna Mosque.',
      image: photo3,
      imageCredit: 'IssamBarhoumi, CC BY-SA 3.0',
      imagePage: 'https://commons.wikimedia.org/wiki/File:Medina_old_Town_of_Tunis.jpeg',
    },
    {
      name: 'Carthage',
      place: 'Gulf of Tunis',
      inscribed: '1979',
      detail: 'Punic ports and Roman baths occupy different parts of the ancient city.',
      image: photo4,
      imageCredit: 'nonanet, CC BY-SA 2.0',
      imagePage: 'https://commons.wikimedia.org/wiki/File:Facade_Musee_Carthage.jpg',
    },
    {
      name: 'Ichkeul National Park',
      place: 'Bizerte',
      inscribed: '1980',
      detail: 'Migrating waterbirds rest on a lake whose salinity changes with the seasons.',
      image: photo5,
      imageCredit: 'Dhfaouzi (attributed), CC BY-SA 3.0',
      imagePage: 'https://commons.wikimedia.org/wiki/File:Vue_matinale_de_la_montagne_dominant_le_parc_Ichkeul.jpg',
    },
  ],
};
