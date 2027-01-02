import type { Culture } from '../../types';
import photo0 from './heritage/haamonga-a-maui.jpg';
import photo1 from './heritage/royal-palace-tonga.jpg';
import photo2 from './heritage/mapu-a-vaea-blowholes.jpg';
import photo3 from './heritage/tofua.jpg';
import photo4 from './heritage/vavau.jpg';
import photo5 from './heritage/captain-cook-s-landing-place.jpg';

export const heritage: NonNullable<Culture['heritage']> = {
  total: 0,
  source: {
    name: 'UNESCO · Tonga',
    url: 'https://whc.unesco.org/en/statesparties/to',
  },
  sites: [
    {
      name: 'Haʻamonga ʻa Maui',
      place: 'Tongatapu',
      inscribed: 'Not inscribed',
      detail: 'Three large stones form a trilithon in the northeast of the island.',
      image: photo0,
      imageCredit: 'Tauʻolunga, CC BY-SA 3.0',
      imagePage: 'https://commons.wikimedia.org/wiki/File:Ha%CA%BBamonga.jpg',
    },
    {
      name: 'Royal Palace, Tonga',
      place: 'Nukuʻalofa',
      inscribed: 'Not inscribed',
      detail: "The white wooden palace stands beside the capital's waterfront.",
      image: photo1,
      imageCredit: 'Uhooep, CC BY-SA 4.0',
      imagePage: 'https://commons.wikimedia.org/wiki/File:Royal_Palace,_Nuku%27alofa,_Nov_18.jpg',
    },
    {
      name: 'Mapu ʻa Vaea Blowholes',
      place: 'Tongatapu',
      inscribed: 'Not inscribed',
      detail: 'Waves force jets of water through openings in the coastal reef.',
      image: photo2,
      imageCredit: 'Fleizach, CC BY-SA 3.0',
      imagePage: 'https://commons.wikimedia.org/wiki/File:Mapu_a_Vaea.jpg',
    },
    {
      name: 'Tofua',
      place: 'Haʻapai',
      inscribed: 'Not inscribed',
      detail: 'The volcanic island contains a large crater lake.',
      image: photo3,
      imageCredit: 'ESA / Copernicus Sentinel-2 L2A, CC BY-SA 3.0 igo',
      imagePage:
        'https://commons.wikimedia.org/wiki/File:Tofua_Island_and_Kao_Island_Sentinel-2_L2A_image_on_28_December_2021_(cropped).jpg',
    },
    {
      name: 'Vavaʻu',
      place: 'Vavaʻu',
      inscribed: 'Not inscribed',
      detail: 'Sheltered channels wind between steep forested islands.',
      image: photo4,
      imageCredit: 'David Broad, CC BY 3.0',
      imagePage: 'https://commons.wikimedia.org/wiki/File:Ofu_island,_Vava%27u,_Kingdom_of_Tonga_-_panoramio.jpg',
    },
    {
      name: "Captain Cook's Landing Place",
      place: 'Tongatapu',
      inscribed: 'Not inscribed',
      detail: "The coastal site at Kolovai marks Cook's landing in 1777.",
      image: photo5,
      imageCredit: 'Maksym Kozlenko, CC BY-SA 3.0',
      imagePage: 'https://commons.wikimedia.org/wiki/File:Captain_Cooks_Landing_Place_Park_-_panoramio_(2).jpg',
    },
  ],
};
