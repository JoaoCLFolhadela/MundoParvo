import type { Culture } from '../../types';
import photo0 from '../liberia/dishes/fried-plantains.jpg';
import photo1 from './dishes/feijoada.jpg';
import photo2 from './dishes/kue.jpg';
import photo3 from '../greenland/drinks/coffee.jpg';
import { dress } from './dress';
import { heritage } from './heritage';

export const culture: Culture = {
  customs: {
    title: 'Customs',
    stats: [
      {
        label: 'Languages',
        value: 'Tetum and Portuguese',
        confidence: 'official',
        source: {
          name: 'World Factbook · Timor-Leste',
          url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/east-n-southeast-asia/tt.json',
        },
      },
      {
        label: 'National day',
        value: '20 May',
        confidence: 'official',
        source: {
          name: 'World Factbook · Timor-Leste',
          url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/east-n-southeast-asia/tt.json',
        },
      },
      {
        label: 'UNESCO World Heritage sites',
        value: '0',
        confidence: 'official',
        source: {
          name: 'UNESCO · Timor-Leste',
          url: 'https://whc.unesco.org/en/statesparties/tl',
        },
      },
    ],
  },
  dress,
  heritage,
  gastronomy: {
    about: 'Timor-Leste’s cooking draws on rice, maize, beans and locally grown produce.',
    dishes: [
      {
        course: 'starter',
        name: 'Fried bananas',
        detail: 'Bananas are cut into pieces and fried as a snack.',
        image: photo0,
        imageCredit: 'blk24ga, CC BY 3.0',
      },
      {
        course: 'main',
        name: 'Feijoada',
        detail: 'A local version of the Portuguese bean stew combines beans with meat.',
        image: photo1,
        imageCredit: 'Diamantino Soares, CC BY-SA 4.0',
      },
      {
        course: 'dessert',
        name: 'Kue',
        detail: 'Sweet cakes are prepared from rice flour or coconut.',
        image: photo2,
        imageCredit: 'Gunawan Kartapranata, CC BY-SA 3.0',
      },
    ],
    drinks: [
      {
        name: 'Coffee',
        kind: 'Coffee',
        detail: 'Locally grown coffee is brewed as a daily drink.',
        image: photo3,
        imageCredit: 'Bex Walton, CC BY 2.0',
      },
    ],
    ranking: {
      hidden: true,
      reason: 'No verified edition and score.',
    },
  },
  music: [
    {
      name: 'Tebe',
      detail: 'Groups dance in a circle while singing and stepping rhythmically.',
    },
    {
      name: 'Gong ensembles',
      detail: 'Metal gongs accompany ceremonial dances in Timor-Leste.',
    },
    {
      name: 'Likurai',
      detail: 'Dancers often carry small drums and perform coordinated rhythms.',
    },
    {
      name: 'Babadok',
      detail: 'A small drum accompanies singing and dance.',
    },
    {
      name: 'Loudor',
      detail: 'A traditional dance brings groups together in a rhythmic line.',
    },
  ],
  history: [
    {
      year: '1702',
      event: 'Portugal established formal colonial administration in Timor.',
    },
    {
      year: '1859',
      event: 'Portugal and the Netherlands signed a treaty dividing the island.',
    },
    {
      year: '1975',
      event: "Timor-Leste proclaimed independence before Indonesia's invasion.",
    },
    {
      year: '1999',
      event: 'A UN-organised referendum voted against autonomy within Indonesia.',
    },
    {
      year: '2002',
      event: 'Timor-Leste restored independence.',
    },
    {
      year: '2006',
      event: 'A military and political crisis displaced tens of thousands of people.',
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
        title: 'Uma lulik',
        text: 'Sacred houses connect families with ancestors and customary land.',
      },
      {
        title: 'Tara bandu',
        text: 'Community agreements regulate the use of land and natural resources.',
      },
      {
        title: 'Weaving',
        text: 'Weavers create patterns associated with particular districts and families.',
      },
      {
        title: 'Coffee',
        text: 'Families in the highlands harvest coffee cherries by hand.',
      },
      {
        title: 'Language',
        text: 'Tetum connects communities with different first languages.',
      },
    ],
    source: {
      name: 'Cultural background · Timor-Leste',
      url: 'https://en.wikipedia.org/wiki/Timor-Leste#Culture',
    },
  },
};
