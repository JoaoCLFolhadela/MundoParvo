import type { Culture } from '../../types';
import photo0 from './dishes/falafel.jpg';
import photo1 from './dishes/shakshuka.jpg';
import photo2 from './dishes/malabi.jpg';
import photo3 from '../jordan/drinks/limonana.jpg';
import { dress } from './dress';
import { heritage } from './heritage';

export const culture: Culture = {
  customs: {
    title: 'Customs',
    stats: [
      {
        label: 'Languages',
        value: 'Hebrew and Arabic',
        confidence: 'official',
        source: {
          name: 'World Factbook · Israel',
          url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/middle-east/is.json',
        },
      },
      {
        label: 'National day',
        value: '5 Iyar (observance varies)',
        confidence: 'official',
        source: {
          name: 'World Factbook · Israel',
          url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/middle-east/is.json',
        },
      },
      {
        label: 'UNESCO World Heritage sites',
        value: '9',
        confidence: 'official',
        source: {
          name: 'UNESCO · Israel',
          url: 'https://whc.unesco.org/en/statesparties/il',
        },
      },
    ],
  },
  dress,
  heritage,
  gastronomy: {
    about: 'Israeli culinary traditions include dishes shared across the eastern Mediterranean.',
    dishes: [
      {
        course: 'starter',
        name: 'Falafel',
        detail: 'Fried chickpea balls are often served with tahini.',
        image: photo0,
        imageCredit: 'Popo le Chien, CC BY-SA 3.0',
      },
      {
        course: 'main',
        name: 'Shakshuka',
        detail: 'Eggs are poached in a spiced tomato sauce.',
        image: photo1,
        imageCredit: 'Calliopejen1, CC BY-SA 3.0',
      },
      {
        course: 'dessert',
        name: 'Malabi',
        detail: 'Milk pudding is chilled and topped with sweet syrup.',
        image: photo2,
        imageCredit: 'Jktab, CC BY-SA 4.0',
      },
    ],
    drinks: [
      {
        name: 'Limonana',
        kind: 'Mint lemonade',
        detail: 'Lemon and mint make a cold, tart drink.',
        image: photo3,
        imageCredit: 'Mervat, CC BY-SA 4.0',
      },
    ],
    ranking: {
      hidden: true,
      reason: 'No verified edition and score.',
    },
  },
  music: [
    {
      name: 'Piyyut',
      detail: 'Hebrew liturgical poems are sung in diverse Jewish communities.',
    },
    {
      name: 'Klezmer',
      detail: 'Eastern European Jewish instrumental traditions feature expressive clarinet playing.',
    },
    {
      name: 'Mizrahi music',
      detail: 'Musicians draw on Jewish musical traditions from the Middle East and North Africa.',
    },
    {
      name: 'Oud',
      detail: 'A short-necked lute accompanies Arabic-language songs.',
    },
    {
      name: 'Hora',
      detail: 'A circle dance is performed at many celebrations.',
    },
  ],
  history: [
    {
      year: '1947',
      event: 'The UN General Assembly recommended partition of the British Mandate for Palestine.',
    },
    {
      year: '1948',
      event: 'Israel declared independence.',
    },
    {
      year: '1949',
      event: 'Israel joined the United Nations.',
    },
    {
      year: '1967',
      event: 'The Six-Day War brought the West Bank, Gaza, Sinai and Golan Heights under Israeli control.',
    },
    {
      year: '1979',
      event: 'Israel and Egypt signed a peace treaty.',
    },
    {
      year: '1994',
      event: 'Israel and Jordan signed a peace treaty.',
    },
  ],
  behaviour: {
    dimensions: [
      {
        id: 'powerDistance',
        name: 'Power distance',
        score: 13,
        low: 'Flat',
        high: 'Hierarchical',
        example: 'How readily a junior employee might question a supervisor.',
        source: {
          name: 'Hofstede · 2015 dimension matrix',
          url: 'https://geerthofstede.com/wp-content/uploads/2016/08/6-dimensions-for-website-2015-08-16.csv',
        },
        year: '2015',
      },
      {
        id: 'individualism',
        name: 'Individualism',
        score: 54,
        low: 'Group',
        high: 'Individual',
        example: 'Whether personal or family goals take priority when choosing work.',
        source: {
          name: 'Hofstede · 2015 dimension matrix',
          url: 'https://geerthofstede.com/wp-content/uploads/2016/08/6-dimensions-for-website-2015-08-16.csv',
        },
        year: '2015',
      },
      {
        id: 'achievement',
        name: 'Achievement drive',
        score: 47,
        low: 'Cooperation',
        high: 'Competition',
        example: 'How much public recognition matters in a workplace.',
        source: {
          name: 'Hofstede · 2015 dimension matrix',
          url: 'https://geerthofstede.com/wp-content/uploads/2016/08/6-dimensions-for-website-2015-08-16.csv',
        },
        year: '2015',
      },
      {
        id: 'uncertainty',
        name: 'Uncertainty avoidance',
        score: 81,
        low: 'Flexible',
        high: 'Structured',
        example: 'The preference for written procedures when facing a new task.',
        source: {
          name: 'Hofstede · 2015 dimension matrix',
          url: 'https://geerthofstede.com/wp-content/uploads/2016/08/6-dimensions-for-website-2015-08-16.csv',
        },
        year: '2015',
      },
      {
        id: 'longTerm',
        name: 'Long-term orientation',
        score: 38,
        low: 'Tradition',
        high: 'Future',
        example: 'The weight given to future returns when making a purchase.',
        source: {
          name: 'Hofstede · 2015 dimension matrix',
          url: 'https://geerthofstede.com/wp-content/uploads/2016/08/6-dimensions-for-website-2015-08-16.csv',
        },
        year: '2015',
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
        title: 'Weekly rhythm',
        text: 'Shabbat runs from Friday evening until Saturday night and affects transport and opening hours.',
      },
      {
        title: 'Public calendars',
        text: 'Jewish, Muslim, Christian and Druze holidays are observed by different communities.',
      },
      {
        title: 'Kibbutzim',
        text: 'Collective settlements have developed different arrangements for sharing work and income.',
      },
      {
        title: 'Markets',
        text: 'Open-air markets sell produce, spices and foods from many culinary traditions.',
      },
      {
        title: 'Languages',
        text: 'Hebrew and Arabic appear alongside other languages on public signs.',
      },
    ],
    source: {
      name: 'Cultural background · Israel',
      url: 'https://en.wikipedia.org/wiki/Israel#Culture',
    },
  },
};
