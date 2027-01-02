import type { Culture } from '../../types';
import photo0 from './heritage/ilulissat-icefjord.jpg';
import photo1 from './heritage/kujataa-greenland.jpg';
import photo2 from './heritage/aasivissuit-nipisat.jpg';
import photo3 from './heritage/nuuk-cathedral.jpg';
import photo4 from './heritage/nuuk-harbour.jpg';
import photo5 from './heritage/hvalsey.jpg';

export const heritage: NonNullable<Culture['heritage']> = {
  total: 3,
  source: {
    name: 'UNESCO · Greenland',
    url: 'https://whc.unesco.org/en/statesparties/dk',
  },
  sites: [
    {
      name: 'Ilulissat Icefjord',
      place: 'Avannaata',
      inscribed: '2004',
      detail: 'Icebergs drift from the glacier through the fjord near Ilulissat.',
      image: photo0,
      imageCredit: 'Quintin Soloviev, CC BY 4.0',
      imagePage: 'https://commons.wikimedia.org/wiki/File:Ilulissat_Icefjord.jpg',
    },
    {
      name: 'Kujataa Greenland',
      place: 'Kujalleq',
      inscribed: '2017',
      detail: 'Farms and archaeological remains record Norse and Inuit land use.',
      image: photo1,
      imageCredit: 'Algkalv ( talk ), CC BY 3.0',
      imagePage: 'https://commons.wikimedia.org/wiki/File:Tunulliarfik-qassiarsuk.jpg',
    },
    {
      name: 'Aasivissuit – Nipisat',
      place: 'Qeqqata',
      inscribed: '2018',
      detail: 'The inland-to-coast landscape preserves evidence of Inuit hunting.',
      image: photo2,
      imageCredit: 'Algkalv ( talk ), CC BY-SA 3.0',
      imagePage: 'https://commons.wikimedia.org/wiki/File:Ikertooq-fjord-mouth.jpg',
    },
    {
      name: 'Nuuk Cathedral',
      place: 'Sermersooq',
      inscribed: 'Not inscribed',
      detail: "The red wooden church stands near Nuuk's old harbour.",
      image: photo3,
      imageCredit: 'Algkalv ( talk ), CC BY-SA 3.0',
      imagePage: 'https://commons.wikimedia.org/wiki/File:Annaassisitta-Oqaluffia-nuuk-cathedral.jpg',
    },
    {
      name: 'Nuuk harbour',
      place: 'Nuuk',
      inscribed: 'Not inscribed',
      detail: 'Container ships deliver supplies to the capital’s port beside the fjord.',
      image: photo4,
      imageCredit: 'Quintin Soloviev, CC BY 4.0',
      imagePage: 'https://commons.wikimedia.org/wiki/File:Royal_Arctic_Line_container_ship_in_Nuuk,_Greenland.jpg',
    },
    {
      name: 'Hvalsey',
      place: 'Kujalleq',
      inscribed: '2017',
      detail: 'Stone church ruins stand on a grassy hillside above the fjord.',
      image: photo5,
      imageCredit: 'Number 57 at English Wikipedia, CC0',
      imagePage: 'https://commons.wikimedia.org/wiki/File:Hvalsey_Church.jpg',
    },
  ],
};
