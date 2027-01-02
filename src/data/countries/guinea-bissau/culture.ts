import type { Culture } from '../../types';
import photo0 from '../liberia/dishes/fried-plantains.jpg';
import photo1 from './dishes/caldo-de-mancarra.jpg';
import photo2 from '../micronesia/dishes/coconut-pudding.jpg';
import photo3 from '../cameroon/drinks/palmwine.jpg';
import { dress } from './dress';
import { heritage } from './heritage';

export const culture: Culture = {
  customs: {
    title: 'Customs',
    stats: [
      {
        label: 'Languages',
        value: 'Portuguese, Kriol and Balanta',
        confidence: 'official',
        source: {
          name: 'World Factbook · Guinea-Bissau',
          url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/africa/pu.json',
        },
      },
      {
        label: 'National day',
        value: '24 September',
        confidence: 'official',
        source: {
          name: 'World Factbook · Guinea-Bissau',
          url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/africa/pu.json',
        },
      },
      {
        label: 'UNESCO World Heritage sites',
        value: '1',
        confidence: 'official',
        source: {
          name: 'UNESCO · Guinea-Bissau',
          url: 'https://whc.unesco.org/en/statesparties/gw',
        },
      },
    ],
  },
  dress,
  heritage,
  gastronomy: {
    about: 'Rice and groundnuts are staples, with fish from the coast.',
    dishes: [
      {
        course: 'starter',
        name: 'Fried plantains',
        detail: 'Ripe plantains are sliced and fried.',
        image: photo0,
        imageCredit: 'blk24ga, CC BY 3.0',
      },
      {
        course: 'main',
        name: 'Caldo de mancarra',
        detail: 'Groundnut sauce is served with meat and rice.',
        image: photo1,
        imageCredit: 'Laércia Valeriana Insali, CC BY-SA 4.0',
      },
      {
        course: 'dessert',
        name: 'Coconut pudding',
        detail:
          'Coconut milk can be cooked into a sweet pudding. The photograph shows Puerto Rican tembleque, a related coconut pudding.',
        image: photo2,
        imageCredit: 'Arnold Gatilao from Oakland, CA, USA, CC BY 2.0',
      },
    ],
    drinks: [
      {
        name: 'Palm wine',
        kind: 'Fermented sap',
        detail: 'Palm sap is collected fresh or fermented.',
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
      name: 'Gumbe',
      detail: 'A dance style uses the distinctive pulse of a square drum.',
    },
    {
      name: 'Tina',
      detail: 'A water drum supplies a rhythmic beat in gumbe performances.',
    },
    {
      name: 'Tina music',
      detail: 'Community performances combine group singing and percussion.',
    },
    {
      name: 'Mandinka music',
      detail: 'Jali musicians sing histories with string accompaniment.',
    },
    {
      name: 'Kora',
      detail: 'A bridge harp accompanies songs and storytelling.',
    },
  ],
  history: [
    {
      year: '1588',
      event: 'The Portuguese settlement of Cacheu was founded.',
    },
    {
      year: '1973',
      event: 'Guinea-Bissau declared independence from Portugal.',
    },
    {
      year: '1974',
      event: "Portugal recognised Guinea-Bissau's independence.",
    },
    {
      year: '1980',
      event: 'João Bernardo Vieira took power in a coup.',
    },
    {
      year: '1998',
      event: 'A military revolt began a civil war.',
    },
    {
      year: '2014',
      event: 'José Mário Vaz won the presidential election.',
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
        title: 'Carnival',
        text: 'Masked groups parade in Bissau in the days before Lent.',
      },
      {
        title: 'Rice farming',
        text: 'Seasonal work on tidal rice fields requires cooperation to maintain dikes.',
      },
      {
        title: 'Bijagós',
        text: 'On several islands, initiation ceremonies mark stages of community life.',
      },
      {
        title: 'Weaving',
        text: 'Artisans join narrow woven strips into larger patterned cloths.',
      },
      {
        title: 'Kriol',
        text: 'Guinea-Bissau Creole provides a shared language across ethnic groups.',
      },
    ],
    source: {
      name: 'Cultural background · Guinea-Bissau',
      url: 'https://en.wikipedia.org/wiki/Guinea-Bissau#Culture',
    },
  },
};
