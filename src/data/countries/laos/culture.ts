import type { Culture } from '../../types';
import photo0 from './dishes/jeow-bong.jpg';
import photo1 from './dishes/laap.jpg';
import photo2 from './dishes/mango-sticky-rice.jpg';
import photo3 from './drinks/beerlao.jpg';
import { dress } from './dress';
import { heritage } from './heritage';

export const culture: Culture = {
  customs: {
    title: 'Customs',
    stats: [
      {
        label: 'Languages',
        value: 'Lao, Khmu and Hmong',
        confidence: 'official',
        source: {
          name: 'CIA World Factbook · Laos',
          url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/east-n-southeast-asia/la.json',
        },
      },
      {
        label: 'National day',
        value: '2 December',
        confidence: 'official',
        source: {
          name: 'CIA World Factbook · Laos',
          url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/east-n-southeast-asia/la.json',
        },
      },
      {
        label: 'UNESCO World Heritage sites',
        value: '4',
        confidence: 'official',
        source: {
          name: 'UNESCO · Laos',
          url: 'https://whc.unesco.org/en/statesparties/la',
        },
      },
    ],
  },
  dress,
  heritage,
  gastronomy: {
    about: 'Sticky rice is torn into small pieces by hand and dipped into relishes or served with herbs, fish and meat.',
    dishes: [
      {
        course: 'starter',
        name: 'Jeow bong',
        detail: 'A thick Luang Prabang chilli relish combines aromatics with strips of dried buffalo skin.',
        image: photo0,
        imageCredit: 'Isan1985, CC BY-SA 4.0',
      },
      {
        course: 'main',
        name: 'Laap',
        detail: 'Chopped meat is tossed with lime, fresh herbs and toasted ground rice.',
        image: photo1,
        imageCredit: 'Jpatokal, CC BY-SA 4.0',
      },
      {
        course: 'dessert',
        name: 'Mango sticky rice',
        detail:
          'Sweetened coconut milk soaks into glutinous rice served with ripe mango, a dessert shared across the region.',
        image: photo2,
        imageCredit: 'Dennis Wong from Hong Kong, Hong Kong, CC BY 2.0',
      },
    ],
    drinks: [
      {
        name: 'Beerlao',
        kind: 'Lager',
        detail: 'The familiar pale lager pairs local rice with malted barley.',
        image: photo3,
        imageCredit: 'Jpatokal ( talk ), CC BY-SA 3.0',
      },
    ],
    ranking: {
      hidden: true,
      reason: 'No verified edition and score.',
    },
  },
  music: [
    {
      name: 'Khene',
      detail: 'Players breathe through a mouth organ of bamboo pipes.',
    },
    {
      name: 'Lam',
      detail: 'Singers trade improvised lines over a repeating accompaniment.',
    },
    {
      name: 'Lam vong',
      detail: 'Partners circle with small steps and curling hand movements.',
    },
    {
      name: 'Phin',
      detail: 'Players pluck a fretted lute.',
    },
    {
      name: 'Kong wong',
      detail: 'A seated player strikes a circle of tuned gongs.',
    },
  ],
  history: [
    {
      year: '1353',
      event: 'Fa Ngum founded the kingdom of Lan Xang.',
    },
    {
      year: '1560',
      event: 'Setthathirath moved his capital to Vientiane.',
    },
    {
      year: '1707',
      event: 'Lan Xang split into rival kingdoms.',
    },
    {
      year: '1893',
      event: 'France established a protectorate over Laos.',
    },
    {
      year: '1953',
      event: 'Laos secured independence from France.',
    },
    {
      year: '1975',
      event: 'The monarchy ended and a people’s republic was proclaimed.',
    },
    {
      year: '1997',
      event: 'Laos joined ASEAN.',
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
        title: 'Baci',
        text: 'During a blessing, guests tie cotton threads around one another’s wrists and offer good wishes.',
      },
      {
        title: 'Alms rounds',
        text: 'In Luang Prabang, laypeople offer rice to monks at dawn. Visitors should keep a respectful distance.',
      },
      {
        title: 'At the table',
        text: 'Diners pinch sticky rice into small balls to pick up food from shared plates.',
      },
      {
        title: 'Temple visits',
        text: 'Shoes come off outside worship halls and visitors cover their shoulders and knees.',
      },
      {
        title: 'New Year',
        text: 'Pi Mai brings water pouring, processions and the washing of Buddha images.',
      },
    ],
    source: {
      name: 'Cultural background · Laos',
      url: 'https://en.wikipedia.org/wiki/Laos#Culture',
    },
  },
};
