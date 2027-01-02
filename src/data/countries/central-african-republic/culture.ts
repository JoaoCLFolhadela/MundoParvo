import type { Culture } from '../../types';
import photo0 from '../liberia/dishes/fried-plantains.jpg';
import photo1 from './dishes/fufu.jpg';
import photo2 from '../maldives/dishes/banana-fritters.jpg';
import photo3 from '../nigeria/drinks/palmwine.jpg';
import { dress } from './dress';
import { heritage } from './heritage';

export const culture: Culture = {
  customs: {
    title: 'Customs',
    stats: [
      {
        label: 'Languages',
        value: 'Sango and French',
        confidence: 'official',
        source: {
          name: 'World Factbook · Central African Republic',
          url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/africa/ct.json',
        },
      },
      {
        label: 'National day',
        value: '1 December',
        confidence: 'official',
        source: {
          name: 'World Factbook · Central African Republic',
          url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/africa/ct.json',
        },
      },
      {
        label: 'UNESCO World Heritage sites',
        value: '2',
        confidence: 'official',
        source: {
          name: 'UNESCO · Central African Republic',
          url: 'https://whc.unesco.org/en/statesparties/cf',
        },
      },
    ],
  },
  dress,
  heritage,
  gastronomy: {
    about: 'Cassava, groundnuts and leafy greens feature in local cooking.',
    dishes: [
      {
        course: 'starter',
        name: 'Fried plantains',
        detail: 'Ripe plantain slices are fried until golden.',
        image: photo0,
        imageCredit: 'blk24ga, CC BY 3.0',
      },
      {
        course: 'main',
        name: 'Fufu',
        detail: 'Cassava dough is served with sauces.',
        image: photo1,
        imageCredit: 'daSupremo, CC BY-SA 4.0',
      },
      {
        course: 'dessert',
        name: 'Beignets de bananes',
        detail: 'Ripe banana batter is fried into sweet fritters.',
        image: photo2,
        imageCredit: 'Iloveporotta, CC BY-SA 4.0',
      },
    ],
    drinks: [
      {
        name: 'Palm wine',
        kind: 'Fermented sap',
        detail: 'Fresh palm sap may be fermented into a lightly alcoholic drink.',
        image: photo3,
        imageCredit: 'Umasoyee, CC BY 4.0',
      },
    ],
    ranking: {
      hidden: true,
      reason: 'No verified edition and score.',
    },
  },
  music: [
    {
      name: 'Gbaya songs',
      detail: 'Gbaya singers perform complex songs accompanied by instruments and handclaps.',
    },
    {
      name: 'Sanza',
      detail: 'A plucked lamellophone provides a ringing melodic accompaniment.',
    },
    {
      name: 'Pygmy polyphony',
      detail: 'Forest communities sing interlocking vocal lines.',
    },
    {
      name: 'Drum ensembles',
      detail: 'Drummers accompany group dancing and celebrations.',
    },
    {
      name: 'Choir singing',
      detail: 'Church choirs perform hymns in local languages and French.',
    },
  ],
  history: [
    {
      year: '1903',
      event: 'France established the colony of Ubangi-Shari.',
    },
    {
      year: '1910',
      event: 'Ubangi-Shari became part of French Equatorial Africa.',
    },
    {
      year: '1960',
      event: 'The Central African Republic gained independence from France.',
    },
    {
      year: '1966',
      event: 'Jean-Bédel Bokassa seized power in a coup.',
    },
    {
      year: '1976',
      event: 'Bokassa proclaimed the Central African Empire.',
    },
    {
      year: '1979',
      event: 'A French-backed operation removed Bokassa from power.',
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
        title: 'Oral tradition',
        text: 'Storytellers pass on local histories in several languages.',
      },
      {
        title: 'Forest knowledge',
        text: 'Aka communities in the southwest have extensive knowledge of forest plants and animals.',
      },
      {
        title: 'Markets',
        text: 'Bangui’s markets connect farmers with traders along the Ubangi.',
      },
      {
        title: 'Shared language',
        text: 'Sango allows people with different first languages to trade and converse.',
      },
      {
        title: 'Craft',
        text: 'Carved wooden stools and woven baskets serve everyday household needs.',
      },
    ],
    source: {
      name: 'Cultural background · Central African Republic',
      url: 'https://en.wikipedia.org/wiki/Central_African_Republic#Culture',
    },
  },
};
