import type { Culture } from '../../types';
import photo0 from './dishes/dried-fish.jpg';
import photo1 from './dishes/saka-saka.jpg';
import photo2 from './dishes/pineapple.jpg';
import photo3 from '../dr-congo/drinks/palmwine.jpg';
import { dress } from './dress';
import { heritage } from './heritage';

export const culture: Culture = {
  customs: {
    title: 'Customs',
    stats: [
      {
        label: 'Languages',
        value: 'French, Lingala and Kituba',
        confidence: 'official',
        source: {
          name: 'CIA World Factbook · Republic of the Congo',
          url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/africa/cf.json',
        },
      },
      {
        label: 'National day',
        value: '15 August',
        confidence: 'official',
        source: {
          name: 'CIA World Factbook · Republic of the Congo',
          url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/africa/cf.json',
        },
      },
      {
        label: 'UNESCO World Heritage sites',
        value: '2',
        confidence: 'official',
        source: {
          name: 'UNESCO · Republic of the Congo',
          url: 'https://whc.unesco.org/en/statesparties/cg',
        },
      },
    ],
  },
  dress,
  heritage,
  gastronomy: {
    about: 'Cassava leaves, fish and plantain are prominent in the Republic of the Congo’s cooking.',
    dishes: [
      {
        course: 'starter',
        name: 'Dried fish',
        detail: 'River markets sell preserved fish for cooks to soak, flake and add to sauces and small dishes.',
        image: photo0,
        imageCredit: 'Bsm15, CC BY-SA 3.0',
      },
      {
        course: 'main',
        name: 'Saka-saka',
        detail: 'Pounded cassava leaves simmer with palm oil and sometimes smoked fish.',
        image: photo1,
        imageCredit: 'T.K. Naliaka, CC BY-SA 4.0',
      },
      {
        course: 'dessert',
        name: 'Pineapple',
        detail: 'Fresh ripe pineapple is served in slices as a sweet finish.',
        image: photo2,
        imageCredit: 'US Department of Health and Human Services, Public domain',
      },
    ],
    drinks: [
      {
        name: 'Palm wine',
        kind: 'Palm sap drink',
        detail: 'The sweet sap of palms can be served fresh or fermented.',
        image: photo3,
        imageCredit: 'Dhruvarahjs at ml.wikipedia, CC BY 3.0',
      },
    ],
    ranking: {
      hidden: true,
      reason: 'No verified edition and score.',
    },
  },
  music: [
    {
      name: 'Congolese rumba',
      detail: 'Guitars and layered vocals support a dance rhythm.',
    },
    {
      name: 'Soukous',
      detail: 'Fast electric guitar lines propel dance music.',
    },
    {
      name: 'Likembé',
      detail: 'Plucked metal tongues sound over a resonating body.',
    },
    {
      name: 'Ngoma',
      detail: 'Drums accompany dance and collective celebrations.',
    },
    {
      name: 'Congo gospel',
      detail: 'Church choirs combine harmony with rhythmic accompaniment.',
    },
  ],
  history: [
    {
      year: '1880',
      event: 'Pierre Savorgnan de Brazza signed a treaty with Makoko Iloo.',
    },
    {
      year: '1910',
      event: 'Middle Congo became part of French Equatorial Africa.',
    },
    {
      year: '1944',
      event: 'Brazzaville hosted the French African Conference.',
    },
    {
      year: '1960',
      event: 'The Republic of the Congo gained independence.',
    },
    {
      year: '1963',
      event: 'The Trois Glorieuses uprising removed President Fulbert Youlou.',
    },
    {
      year: '1992',
      event: 'Pascal Lissouba won the presidential election.',
    },
    {
      year: '1997',
      event: 'Civil war returned Denis Sassou Nguesso to power.',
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
        title: 'Languages',
        text: 'French is official, and Lingala and Kituba are widely used.',
      },
      {
        title: 'Greetings',
        text: 'A friendly greeting generally opens an encounter.',
      },
      {
        title: 'Sape',
        text: 'Some urban dress enthusiasts cultivate carefully coordinated formal outfits.',
      },
      {
        title: 'Nganda',
        text: 'Neighbourhood restaurants offer places to eat and meet.',
      },
      {
        title: 'Dance',
        text: 'Dance accompanies many public and family celebrations.',
      },
    ],
    source: {
      name: 'Cultural background · Republic of the Congo',
      url: 'https://en.wikipedia.org/wiki/Republic_of_the_Congo#Culture',
    },
  },
};
