import type { Culture } from '../../types';
import photo0 from './heritage/manovo-gounda-st-floris-national-park.jpg';
import photo1 from '../cameroon/heritage/sangha.jpg';
import photo2 from './heritage/dzanga-sangha-special-reserve.jpg';
import photo3 from './heritage/bangui-market-district.jpg';
import photo4 from './heritage/bangui-cathedral.jpg';
import photo5 from './heritage/ubangi-river.jpg';

export const heritage: NonNullable<Culture['heritage']> = {
  total: 2,
  source: {
    name: 'UNESCO · Central African Republic',
    url: 'https://whc.unesco.org/en/statesparties/cf',
  },
  sites: [
    {
      name: 'Manovo-Gounda St Floris National Park',
      place: 'Bamingui-Bangoran and Vakaga',
      inscribed: '1988',
      detail: 'Savanna and floodplains support large mammals and migrating birds.',
      image: photo0,
      imageCredit: 'Garoa larrañeta, CC BY-SA 4.0',
      imagePage: 'https://commons.wikimedia.org/wiki/File:Manovo.jpg',
    },
    {
      name: 'Sangha Trinational',
      place: 'Southwestern Central African Republic',
      inscribed: '2012',
      detail: 'The transboundary forest reserve includes Dzanga-Sangha.',
      image: photo1,
      imageCredit: 'Thomas Breuer, CC BY 2.5',
      imagePage: 'https://commons.wikimedia.org/wiki/File:Loxodontacyclotis.jpg',
    },
    {
      name: 'Dzanga-Sangha Special Reserve',
      place: 'Sangha-Mbaéré',
      inscribed: '2012',
      detail: 'Forest clearings attract elephants to mineral-rich soil.',
      image: photo2,
      imageCredit: 'JosepMGracia, CC BY-SA 4.0',
      imagePage: 'https://commons.wikimedia.org/wiki/File:Dzanga_Sangha_Entry_Point,_Central_African_Republic.jpg',
    },
    {
      name: 'Bangui market district',
      place: 'Bangui',
      inscribed: 'Not inscribed',
      detail: 'Stalls and shops line the streets of the capital’s commercial district.',
      image: photo3,
      imageCredit: 'Afrika Force from South Africa, CC BY 2.0',
      imagePage: 'https://commons.wikimedia.org/wiki/File:Bangui_Shopping_District.jpg',
    },
    {
      name: 'Bangui Cathedral',
      place: 'Bangui',
      inscribed: 'Not inscribed',
      detail: "The cathedral stands among the city's colonial buildings.",
      image: photo4,
      imageCredit: 'Freeman Sipila (VOA), Public domain',
      imagePage:
        'https://commons.wikimedia.org/wiki/File:Une_foule_devant_la_Cath%C3%A9drale_de_Bangui,_le_7_mai_2018.jpg',
    },
    {
      name: 'Ubangi River',
      place: 'Bangui',
      inscribed: 'Not inscribed',
      detail: "The broad river runs along the capital's southern edge.",
      image: photo5,
      imageCredit: 'Pete Chirico, USGS, CC BY-SA 1.0',
      imagePage: 'https://commons.wikimedia.org/wiki/File:Ubangi_river_near_Bangui.jpg',
    },
  ],
};
