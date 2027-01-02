import type { Culture } from '../../types';
import photo0 from './heritage/cristo-rei-of-dili.jpg';
import photo1 from './heritage/mount-ramelau.jpg';
import photo2 from './heritage/jaco-island.jpg';
import photo3 from './heritage/lake-iralalaro.jpg';
import photo4 from './heritage/tasi-tolu.jpg';
import photo5 from './heritage/dare-timor-leste.jpg';

export const heritage: NonNullable<Culture['heritage']> = {
  total: 0,
  source: {
    name: 'UNESCO · Timor-Leste',
    url: 'https://whc.unesco.org/en/statesparties/tl',
  },
  sites: [
    {
      name: 'Cristo Rei of Dili',
      place: 'Dili',
      inscribed: 'Not inscribed',
      detail: 'The hilltop statue overlooks the sea from a narrow peninsula.',
      image: photo0,
      imageCredit: 'Kok Leng, Yeo from Singapore, Singapore, CC BY 2.0',
      imagePage: 'https://commons.wikimedia.org/wiki/File:Christ_Dili.jpg',
    },
    {
      name: 'Mount Ramelau',
      place: 'Ainaro',
      inscribed: 'Not inscribed',
      detail: "The country's highest mountain rises above the central highlands.",
      image: photo1,
      imageCredit: 'Colin Trainor, CC BY-SA 3.0',
      imagePage: 'https://commons.wikimedia.org/wiki/File:View_to_Mt_Tatamailau,_Ainaro_on_a_clear_day.jpg',
    },
    {
      name: 'Jaco Island',
      place: 'Lautém',
      inscribed: 'Not inscribed',
      detail: 'White beaches fringe the uninhabited island off the eastern tip.',
      image: photo2,
      imageCredit: 'Colin Trainor, CC BY-SA 3.0',
      imagePage:
        'https://commons.wikimedia.org/wiki/File:View_over_tropical_dry_forest_to_coastal_strand_vegetation_on_Jaco_Island,_Tutuala,_Lautem,_Timor-Leste.jpg',
    },
    {
      name: 'Lake Iralalaro',
      place: 'Lautém',
      inscribed: 'Not inscribed',
      detail: 'A seasonal lake occupies a broad limestone basin.',
      image: photo3,
      imageCredit: 'Colin Trainor, CC BY-SA 3.0',
      imagePage: 'https://commons.wikimedia.org/wiki/File:Flooded_Lake_Iralalaro_view_4.jpg',
    },
    {
      name: 'Tasi Tolu',
      place: 'Dili',
      inscribed: 'Not inscribed',
      detail: 'Three salt lakes lie near the coast west of the capital.',
      image: photo4,
      imageCredit: 'yeowatzup, CC BY 2.0',
      imagePage: 'https://commons.wikimedia.org/wiki/File:Tasitolu,_Dili,_East_Timor_(310333712).jpg',
    },
    {
      name: 'Dare, Timor-Leste',
      place: 'Dili',
      inscribed: 'Not inscribed',
      detail: 'The hill settlement overlooks Dili and the bay.',
      image: photo5,
      imageCredit: 'Canonreflex, CC BY 3.0',
      imagePage: 'https://commons.wikimedia.org/wiki/File:Dare_Church.JPG',
    },
  ],
};
