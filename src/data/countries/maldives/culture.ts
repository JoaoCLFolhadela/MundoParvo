import type { Culture } from '../../types';
import photo0 from './dishes/gulha.jpg';
import photo1 from './dishes/garudhiya.jpg';
import photo2 from './dishes/banana-fritters.jpg';
import photo3 from './drinks/kurumba.jpg';
import { dress } from './dress';
import { heritage } from './heritage';

export const culture: Culture = {
  customs: {
    title: 'Customs',
    stats: [
      {
        label: 'Languages',
        value: 'Dhivehi and English',
        confidence: 'official',
        source: {
          name: 'CIA World Factbook · Maldives',
          url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/south-asia/mv.json',
        },
      },
      {
        label: 'National day',
        value: '26 July (Independence Day)',
        confidence: 'official',
        source: {
          name: 'CIA World Factbook · Maldives',
          url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/south-asia/mv.json',
        },
      },
      {
        label: 'UNESCO World Heritage sites',
        value: '0',
        confidence: 'official',
        source: {
          name: 'UNESCO · Maldives',
          url: 'https://whc.unesco.org/en/statesparties/mv',
        },
      },
    ],
  },
  dress,
  heritage,
  gastronomy: {
    about: 'Tuna, coconut and flatbread appear at breakfast as well as in the small savoury snacks served at tea time.',
    dishes: [
      {
        course: 'starter',
        name: 'Gulha',
        detail: 'Round dough parcels enclose tuna, grated coconut and onion before frying.',
        image: photo0,
        imageCredit: 'Xavier Romero-Frias, CC BY-SA 3.0',
      },
      {
        course: 'main',
        name: 'Garudhiya',
        detail: 'A clear broth of tuna and salt accompanies rice, lime and sliced onion.',
        image: photo1,
        imageCredit: 'LittleT889, CC BY 4.0',
      },
      {
        course: 'dessert',
        name: 'Banana fritters',
        detail:
          'Pieces of ripe banana are battered and fried for a sweet tea-time snack. The photograph shows a regional version.',
        image: photo2,
        imageCredit: 'Iloveporotta, CC BY-SA 4.0',
      },
    ],
    drinks: [
      {
        name: 'Kurumba',
        kind: 'Coconut water',
        detail: 'The top of a young coconut is cut open so the water can be drunk straight from the shell.',
        image: photo3,
        imageCredit: 'Shameelnurani313, CC BY-SA 4.0',
      },
    ],
    ranking: {
      hidden: true,
      reason: 'No verified edition and score.',
    },
  },
  music: [
    {
      name: 'Boduberu',
      detail: 'A slow opening builds towards fast communal dancing.',
    },
    {
      name: 'Thaara',
      detail: 'Two seated rows play frame drums.',
    },
    {
      name: 'Bandiyaa jehun',
      detail: 'Dancers tap metal water pots with rings.',
    },
    {
      name: 'Dhandi jehun',
      detail: 'Performers strike sticks together in time.',
    },
    {
      name: 'Raivaru',
      detail: 'Singers follow intricate patterns of rhyme.',
    },
  ],
  history: [
    {
      year: '1153',
      event: 'Tradition dates the conversion to Islam to this year.',
    },
    {
      year: '1558',
      event: 'Portuguese forces took control of Malé.',
    },
    {
      year: '1573',
      event: 'Muhammad Thakurufaanu ended Portuguese control.',
    },
    {
      year: '1887',
      event: 'The islands became a British protectorate.',
    },
    {
      year: '1965',
      event: 'Maldives gained independence.',
    },
    {
      year: '1968',
      event: 'A republic replaced the sultanate.',
    },
    {
      year: '2008',
      event: 'A new constitution preceded a multiparty presidential election.',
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
        title: 'Island travel',
        text: 'Ferries and speedboats link many residential islands to clinics, markets and schools.',
      },
      {
        title: 'Tea shops',
        text: 'Short eats called hedhikaa accompany afternoon tea.',
      },
      {
        title: 'Local beaches',
        text: 'Dress expectations differ between inhabited islands, designated tourist beaches and private resorts.',
      },
      {
        title: 'Friday',
        text: 'Congregational prayer shapes the timing of business and public activity.',
      },
      {
        title: 'Fishing crews',
        text: 'Pole-and-line boats work as teams, with crew members scattering live bait to draw tuna close.',
      },
    ],
    source: {
      name: 'Cultural background · Maldives',
      url: 'https://en.wikipedia.org/wiki/Maldives#Culture',
    },
  },
};
