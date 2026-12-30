import type { Culture } from '../../types';
import photo0 from './dishes/biltong.jpg';
import photo1 from './dishes/potjiekos.jpg';
import photo2 from './dishes/koeksisters.jpg';
import photo3 from './drinks/windhoek-beer.jpg';
import { dress } from './dress';
import { heritage } from './heritage';

export const culture: Culture = {
  customs: {
    title: 'Customs',
    stats: [
      {
        label: 'Languages',
        value: 'English, Oshiwambo languages, Afrikaans and others',
        confidence: 'official',
        source: {
          name: 'CIA World Factbook · Namibia',
          url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/africa/wa.json',
        },
      },
      {
        label: 'National day',
        value: '21 March',
        confidence: 'official',
        source: {
          name: 'CIA World Factbook · Namibia',
          url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/africa/wa.json',
        },
      },
      {
        label: 'UNESCO World Heritage sites',
        value: '2',
        confidence: 'official',
        source: {
          name: 'UNESCO · Namibia',
          url: 'https://whc.unesco.org/en/statesparties/na',
        },
      },
    ],
  },
  dress,
  heritage,
  gastronomy: {
    about: 'Millet porridge in the north and grilled meat at open-air markets are two staples of Namibian cooking.',
    dishes: [
      {
        course: 'starter',
        name: 'Biltong',
        detail: 'Strips of seasoned meat are air-dried and sliced thinly.',
        image: photo0,
        imageCredit: 'Delia du Plessis, CC BY-SA 3.0',
      },
      {
        course: 'main',
        name: 'Potjiekos',
        detail: 'Meat and vegetables cook slowly in layers in a cast-iron pot over coals.',
        image: photo1,
        imageCredit: 'EKK Events, CC BY-SA 4.0',
      },
      {
        course: 'dessert',
        name: 'Koeksisters',
        detail: 'Plaited dough is fried and plunged into cold syrup.',
        image: photo2,
        imageCredit: 'Arnold Goodway, CC BY-SA 2.0',
      },
    ],
    drinks: [
      {
        name: 'Windhoek beer',
        kind: 'Lager',
        detail: 'A pale lager brewed in the capital and served cold.',
        image: photo3,
        imageCredit: 'Bernard DUPONT, CC BY-SA 2.0',
      },
    ],
    ranking: {
      hidden: true,
      reason: 'No verified edition and score.',
    },
  },
  music: [
    {
      name: 'Oviritje',
      detail: 'Herero dance music with a strong keyboard rhythm.',
    },
    {
      name: 'Shambo',
      detail: 'Oshiwambo songs meet amplified dance rhythms.',
    },
    {
      name: 'Damara punch',
      detail: 'Fast dance music sung in Khoekhoegowab.',
    },
    {
      name: 'Kwaito',
      detail: 'Local artists adapted the South African club sound.',
    },
    {
      name: 'Jackson Kaujeua',
      detail: 'His songs became associated with the independence struggle.',
    },
  ],
  history: [
    {
      year: '1884',
      event: 'Germany declares a protectorate in South West Africa.',
    },
    {
      year: '1904',
      event: 'German colonial forces begin the genocide of the Herero and Nama.',
    },
    {
      year: '1915',
      event: 'South African forces take control during the First World War.',
    },
    {
      year: '1966',
      event: 'Armed struggle against South African rule begins.',
    },
    {
      year: '1989',
      event: 'A UN-supervised election chooses a constituent assembly.',
    },
    {
      year: '1990',
      event: 'Sam Nujoma becomes the first president of independent Namibia.',
    },
    {
      year: '1994',
      event: 'South Africa transfers Walvis Bay to Namibia.',
    },
    {
      year: '2025',
      event: 'Netumbo Nandi-Ndaitwah becomes the first woman president.',
    },
  ],
  behaviour: {
    dimensions: [
      {
        id: 'powerDistance',
        name: 'Power distance',
        score: null,
        low: 'Flat',
        high: 'Hierarchical',
        example: 'How readily a junior employee might question a supervisor.',
      },
      {
        id: 'individualism',
        name: 'Individualism',
        score: null,
        low: 'Group',
        high: 'Individual',
        example: 'Whether personal or family goals take priority when choosing work.',
      },
      {
        id: 'achievement',
        name: 'Achievement drive',
        score: null,
        low: 'Cooperation',
        high: 'Competition',
        example: 'How much public recognition matters in a workplace.',
      },
      {
        id: 'uncertainty',
        name: 'Uncertainty avoidance',
        score: null,
        low: 'Flexible',
        high: 'Structured',
        example: 'The preference for written procedures when facing a new task.',
      },
      {
        id: 'longTerm',
        name: 'Long-term orientation',
        score: null,
        low: 'Tradition',
        high: 'Future',
        example: 'The weight given to future returns when making a purchase.',
      },
      {
        id: 'indulgence',
        name: 'Indulgence',
        score: null,
        low: 'Restraint',
        high: 'Indulgence',
        example: 'The importance attached to time off and leisure.',
      },
      {
        id: 'trust',
        name: 'Trust in strangers',
        score: null,
        low: 'Cautious',
        high: 'Trusting',
        example: 'How readily people extend trust beyond their circle.',
      },
    ],
    traits: [
      {
        title: 'Kapana',
        text: 'Vendors slice grilled meat into portions at open market stalls.',
      },
      {
        title: 'Oshanas',
        text: 'Seasonal waterways influence where people travel and graze cattle in the north.',
      },
      {
        title: 'Red Flag Day',
        text: 'Herero families gather in Okahandja to commemorate leaders.',
      },
      {
        title: 'Communal conservancies',
        text: 'Residents in registered conservancies help manage wildlife and tourism.',
      },
      {
        title: 'Language switching',
        text: 'A conversation may move between a home language, Afrikaans and English.',
      },
    ],
    source: {
      name: 'Cultural background · Namibia',
      url: 'https://en.wikipedia.org/wiki/Namibia#Culture',
    },
  },
};
