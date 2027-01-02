import type { Culture } from '../../types';
import photo0 from './dishes/sago-pancake.jpg';
import photo1 from './dishes/mumu.jpg';
import photo2 from './dishes/ripe-bananas.jpg';
import photo3 from '../greenland/drinks/coffee.jpg';
import { dress } from './dress';
import { heritage } from './heritage';

export const culture: Culture = {
  customs: {
    title: 'Customs',
    stats: [
      {
        label: 'Languages',
        value: 'Tok Pisin, English and Hiri Motu',
        confidence: 'official',
        source: {
          name: 'World Factbook · Papua New Guinea',
          url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/east-n-southeast-asia/pp.json',
        },
      },
      {
        label: 'National day',
        value: '16 September',
        confidence: 'official',
        source: {
          name: 'World Factbook · Papua New Guinea',
          url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/east-n-southeast-asia/pp.json',
        },
      },
      {
        label: 'UNESCO World Heritage sites',
        value: '1',
        confidence: 'official',
        source: {
          name: 'UNESCO · Papua New Guinea',
          url: 'https://whc.unesco.org/en/statesparties/pg',
        },
      },
    ],
  },
  dress,
  heritage,
  gastronomy: {
    about: 'Root vegetables, sago and greens are important staples.',
    dishes: [
      {
        course: 'starter',
        name: 'Sago pancake',
        detail: 'Cooks press sago starch into a flat cake and cook it on a hot surface.',
        image: photo0,
        imageCredit: 'Toksave, CC BY-SA 3.0',
      },
      {
        course: 'main',
        name: 'Mumu',
        detail: 'Meat and vegetables cook slowly in an earth oven.',
        image: photo1,
        imageCredit: 'Jay Evennett, CC BY-SA 4.0',
      },
      {
        course: 'dessert',
        name: 'Ripe bananas',
        detail:
          'The country grows many banana varieties, including sweet fruit eaten fresh. The image compares banana varieties.',
        image: photo2,
        imageCredit: 'TimothyPilgrim, CC BY-SA 3.0',
      },
    ],
    drinks: [
      {
        name: 'Coffee',
        kind: 'Coffee',
        detail: 'Highland coffee is brewed from locally grown beans.',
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
      name: 'Kundu',
      detail: 'A carved hourglass drum accompanies ceremonies and dances.',
    },
    {
      name: 'Sing-sing',
      detail: 'Groups gather in elaborate dress to sing and dance together.',
    },
    {
      name: 'Garamut',
      detail: 'A hollowed wooden slit gong provides resonant percussion.',
    },
    {
      name: 'Panpipes',
      detail: 'Sets of bamboo pipes supply melodies in several regions.',
    },
    {
      name: 'String bands',
      detail: 'Guitars and ukuleles accompany popular songs.',
    },
  ],
  history: [
    {
      year: '1884',
      event: 'Germany and Britain established protectorates over separate parts of New Guinea.',
    },
    {
      year: '1906',
      event: 'Australia assumed formal administration of British Papua.',
    },
    {
      year: '1942',
      event: 'Japanese forces landed in New Guinea during the Second World War.',
    },
    {
      year: '1975',
      event: 'Papua New Guinea gained independence.',
    },
    {
      year: '2001',
      event: 'The Bougainville Peace Agreement was signed.',
    },
    {
      year: '2019',
      event: 'Bougainville voted for independence in a non-binding referendum.',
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
        title: 'Wantok',
        text: 'People linked by language or community often exchange practical support.',
      },
      {
        title: 'Sing-sing',
        text: 'Performers gather to present local dress, music and movement.',
      },
      {
        title: 'Bilum',
        text: 'Looped string bags carry produce and personal belongings.',
      },
      {
        title: 'Kula',
        text: 'Communities in the Massim exchange shell valuables between islands.',
      },
      {
        title: 'Languages',
        text: 'Tok Pisin links speakers of hundreds of local languages.',
      },
    ],
    source: {
      name: 'Cultural background · Papua New Guinea',
      url: 'https://en.wikipedia.org/wiki/Papua_New_Guinea#Culture',
    },
  },
};
