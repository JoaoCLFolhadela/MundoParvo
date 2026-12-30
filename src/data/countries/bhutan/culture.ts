import type { Culture } from '../../types';
import photo0 from './dishes/momos.jpg';
import photo1 from './dishes/ema-datshi.jpg';
import photo2 from './dishes/khapse.jpg';
import photo3 from './drinks/suja.jpg';
import { dress } from './dress';
import { heritage } from './heritage';

export const culture: Culture = {
  customs: {
    title: 'Customs',
    stats: [
      {
        label: 'Languages',
        value: 'Dzongkha, Sharchop and Nepali among others',
        confidence: 'official',
        source: {
          name: 'CIA World Factbook · Bhutan',
          url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/south-asia/bt.json',
        },
      },
      {
        label: 'National day',
        value: '17 December',
        confidence: 'official',
        source: {
          name: 'CIA World Factbook · Bhutan',
          url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/south-asia/bt.json',
        },
      },
      {
        label: 'UNESCO World Heritage sites',
        value: '0',
        confidence: 'official',
        source: {
          name: 'UNESCO · Bhutan',
          url: 'https://whc.unesco.org/en/statesparties/bt',
        },
      },
    ],
  },
  dress,
  heritage,
  gastronomy: {
    about: 'Chillies serve as vegetables in Bhutan, often cooked with cheese and accompanied by red rice.',
    dishes: [
      {
        course: 'starter',
        name: 'Momos',
        detail: 'Steamed dumplings enclose meat, cabbage or cheese. This Himalayan dish is pictured in Nepal.',
        image: photo0,
        imageCredit: 'Kushal Goyal, CC BY-SA 3.0',
      },
      {
        course: 'main',
        name: 'Ema datshi',
        detail: 'Fresh or dried chillies soften in a sauce of local cheese.',
        image: photo1,
        imageCredit: 'Rigzen Dema, CC BY-SA 4.0',
      },
      {
        course: 'dessert',
        name: 'Khapse',
        detail: 'Decoratively folded pieces of dough are fried for the New Year across the Himalayan region.',
        image: photo2,
        imageCredit: 'Lillottama, CC BY-SA 4.0',
      },
    ],
    drinks: [
      {
        name: 'Suja',
        kind: 'Butter tea',
        detail: 'Tea is churned with butter and salt and served hot.',
        image: photo3,
        imageCredit: 'Yosomono, CC BY 2.0',
      },
    ],
    ranking: {
      hidden: true,
      reason: 'No verified edition and score.',
    },
  },
  music: [
    {
      name: 'Zhungdra',
      detail: 'Long sustained notes mark this older vocal style.',
    },
    {
      name: 'Boedra',
      detail: 'A lively repertory often accompanies circle dances.',
    },
    {
      name: 'Rigsar',
      detail: 'Modern popular songs use electronic arrangements.',
    },
    {
      name: 'Dranyen',
      detail: 'A long-necked lute accompanies songs.',
    },
    {
      name: 'Cham',
      detail: 'Monastic festivals pair masked dances with horns and drums.',
    },
  ],
  history: [
    {
      year: '1616',
      event: 'Zhabdrung Ngawang Namgyal arrives from Tibet and begins unifying Bhutan.',
    },
    {
      year: '1907',
      event: 'Ugyen Wangchuck becomes the first hereditary king.',
    },
    {
      year: '1949',
      event: 'Bhutan signs a friendship treaty with India.',
    },
    {
      year: '1971',
      event: 'Bhutan joins the United Nations.',
    },
    {
      year: '1974',
      event: 'Bhutan opens to international tourism.',
    },
    {
      year: '1999',
      event: 'Television and internet services formally arrive.',
    },
    {
      year: '2008',
      event: 'Bhutan adopts a constitution and elects its first democratic National Assembly.',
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
        title: 'Tshechu',
        text: 'Religious festivals bring masked dances into monastery courtyards.',
      },
      {
        title: 'Archery',
        text: 'Teams sing and dance after a shot hits the distant target.',
      },
      {
        title: 'Driglam Namzha',
        text: 'A code of etiquette guides formal dress and conduct.',
      },
      {
        title: 'Prayer flags',
        text: 'Wind carries printed prayers from ridges and mountain passes.',
      },
      {
        title: 'Farmhouses',
        text: 'In some western valleys, families dry red chillies on their roofs.',
      },
    ],
    source: {
      name: 'Cultural background · Bhutan',
      url: 'https://en.wikipedia.org/wiki/Bhutan#Culture',
    },
  },
};
