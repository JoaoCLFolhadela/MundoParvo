import type { Culture } from '../../types';
import photo0 from '../uzbekistan/dishes/samsa.jpg';
import photo1 from './dishes/palaw.jpg';
import photo2 from './dishes/pishme.jpg';
import photo3 from '../kazakhstan/drinks/shubat.jpg';
import { dress } from './dress';
import { heritage } from './heritage';

export const culture: Culture = {
  customs: {
    title: 'Customs',
    stats: [
      {
        label: 'Languages',
        value: 'Turkmen, Russian and Uzbek',
        confidence: 'official',
        source: {
          name: 'World Factbook · Turkmenistan',
          url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/central-asia/tx.json',
        },
      },
      {
        label: 'National day',
        value: '27 September',
        confidence: 'official',
        source: {
          name: 'World Factbook · Turkmenistan',
          url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/central-asia/tx.json',
        },
      },
      {
        label: 'UNESCO World Heritage sites',
        value: '5',
        confidence: 'official',
        source: {
          name: 'UNESCO · Turkmenistan',
          url: 'https://whc.unesco.org/en/statesparties/tm',
        },
      },
    ],
  },
  dress,
  heritage,
  gastronomy: {
    about: 'Turkmen cooking features rice, wheat and meat, often prepared with warming spices.',
    dishes: [
      {
        course: 'starter',
        name: 'Gutek',
        detail:
          'Small meat-filled pastries are served as a savoury snack. The image shows a related Central Asian pastry.',
        image: photo0,
        imageCredit: 'Shuhrataxmedov, CC BY-SA 3.0',
      },
      {
        course: 'main',
        name: 'Palaw',
        detail: 'Rice is cooked with carrots, meat and oil.',
        image: photo1,
        imageCredit: 'Ovadan Permanova, CC BY-SA 4.0',
      },
      {
        course: 'dessert',
        name: 'Pishme',
        detail: 'Small pieces of dough are fried and served with tea.',
        image: photo2,
        imageCredit: 'Rastapopulous, CC BY-SA 3.0',
      },
    ],
    drinks: [
      {
        name: 'Chal',
        kind: 'Fermented camel milk',
        detail: 'Fermented camel milk makes a sour traditional drink.',
        image: photo3,
        imageCredit: 'Upyernoz on Flickr, CC BY 2.0',
      },
    ],
    ranking: {
      hidden: true,
      reason: 'No verified edition and score.',
    },
  },
  music: [
    {
      name: 'Dutar',
      detail: 'A two-stringed long-necked lute accompanies Turkmen singers.',
    },
    {
      name: 'Bakhshi',
      detail: 'Bards sing extended narratives to dutar accompaniment.',
    },
    {
      name: 'Gyjak',
      detail: 'A bowed string instrument is played upright.',
    },
    {
      name: 'Tuyduk',
      detail: 'A wind instrument supplies melody in traditional ensembles.',
    },
    {
      name: 'Kushtdepdi',
      detail: 'A group dance combines singing and rhythmic movement.',
    },
  ],
  history: [
    {
      year: '1881',
      event: 'Russian forces captured Geok Tepe.',
    },
    {
      year: '1924',
      event: 'The Turkmen Soviet Socialist Republic was established.',
    },
    {
      year: '1991',
      event: 'Turkmenistan declared independence from the Soviet Union.',
    },
    {
      year: '1992',
      event: 'The constitution of independent Turkmenistan was adopted.',
    },
    {
      year: '2007',
      event: 'Gurbanguly Berdimuhamedow became president.',
    },
    {
      year: '2022',
      event: 'Serdar Berdimuhamedow became president.',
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
        title: 'Carpets',
        text: 'Tribal carpet motifs appear on the national flag.',
      },
      {
        title: 'Horses',
        text: 'The Akhal-Teke breed is celebrated in festivals and national imagery.',
      },
      {
        title: 'Bread',
        text: 'Round loaves bake against the hot walls of a clay oven.',
      },
      {
        title: 'Tea',
        text: 'Green tea is commonly served in small bowls.',
      },
      {
        title: 'Nowruz',
        text: 'The spring holiday brings outdoor gatherings and shared meals.',
      },
    ],
    source: {
      name: 'Cultural background · Turkmenistan',
      url: 'https://en.wikipedia.org/wiki/Turkmenistan#Culture',
    },
  },
};
