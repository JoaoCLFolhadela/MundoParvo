import type { Culture } from '../../types';
import photo0 from '../jordan/dishes/hummus.jpg';
import photo1 from './dishes/maqluba.jpg';
import photo2 from '../jordan/dishes/knafeh.jpg';
import photo3 from '../bahrain/drinks/gahwa.jpg';
import { dress } from './dress';
import { heritage } from './heritage';

export const culture: Culture = {
  customs: {
    title: 'Customs',
    stats: [
      {
        label: 'Languages',
        value: 'Arabic',
        confidence: 'official',
        source: {
          name: 'World Factbook · West Bank',
          url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/middle-east/we.json',
        },
      },
      {
        label: 'National day',
        value: '15 November',
        confidence: 'official',
        source: {
          name: 'World Factbook · West Bank',
          url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/middle-east/we.json',
        },
      },
      {
        label: 'UNESCO World Heritage sites',
        value: '6',
        confidence: 'official',
        source: {
          name: 'UNESCO · Palestine',
          url: 'https://whc.unesco.org/en/statesparties/ps',
        },
      },
    ],
  },
  dress,
  heritage,
  gastronomy: {
    about: 'Olive oil, grains and legumes feature in many Palestinian meals.',
    dishes: [
      {
        course: 'starter',
        name: 'Hummus',
        detail: 'Chickpeas and tahini are blended into a dip for bread.',
        image: photo0,
        imageCredit: 'Beyrouthhh at English Wikipedia, CC BY 3.0',
      },
      {
        course: 'main',
        name: 'Maqluba',
        detail: 'Rice, vegetables and meat are cooked together and turned out of the pot.',
        image: photo1,
        imageCredit: 'Arafataslan, Public domain',
      },
      {
        course: 'dessert',
        name: 'Knafeh',
        detail: 'Fine pastry and cheese are baked and soaked in syrup.',
        image: photo2,
        imageCredit: 'elif ayse, CC BY 2.0',
      },
    ],
    drinks: [
      {
        name: 'Arabic coffee',
        kind: 'Arabic coffee',
        detail: 'Coffee flavoured with cardamom is served in small cups.',
        image: photo3,
        imageCredit: 'Canbel, CC BY-SA 4.0',
      },
    ],
    ranking: {
      hidden: true,
      reason: 'No verified edition and score.',
    },
  },
  music: [
    {
      name: 'Dabke',
      detail: 'A line of dancers stamps rhythmically while moving together.',
    },
    {
      name: 'Oud',
      detail: 'The plucked lute accompanies many Palestinian songs.',
    },
    {
      name: 'Mijwiz',
      detail: 'A double-reed pipe plays lively melodies for dancing.',
    },
    {
      name: 'Zajal',
      detail: 'Poets exchange improvised sung verse at gatherings.',
    },
    {
      name: "Dal'ona",
      detail: 'A familiar folk song form accompanies wedding dances.',
    },
  ],
  history: [
    {
      year: '1947',
      event: 'The UN General Assembly recommended partition of the British Mandate for Palestine.',
    },
    {
      year: '1950',
      event: 'Jordan annexed the West Bank.',
    },
    {
      year: '1967',
      event: 'Israel took control of the West Bank and Gaza Strip in the Six-Day War.',
    },
    {
      year: '1993',
      event: 'Israel and the PLO signed the first Oslo agreement.',
    },
    {
      year: '1994',
      event: 'The Palestinian Authority was established under the Oslo process.',
    },
    {
      year: '2012',
      event: 'The UN General Assembly granted Palestine non-member observer state status.',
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
        title: 'Olive harvest',
        text: 'Families and neighbours gather to pick olives in autumn.',
      },
      {
        title: 'Embroidery',
        text: 'Stitched patterns can carry information about a family’s region of origin.',
      },
      {
        title: 'Hikaye',
        text: 'Women storytellers pass on folktales through oral performance.',
      },
      {
        title: 'Hospitality',
        text: 'Coffee is often offered to guests in small cups.',
      },
      {
        title: 'Glassmaking',
        text: 'Workshops in Hebron shape coloured glass by hand.',
      },
    ],
    source: {
      name: 'Cultural background · Palestine',
      url: 'https://en.wikipedia.org/wiki/Palestine#Culture',
    },
  },
};
