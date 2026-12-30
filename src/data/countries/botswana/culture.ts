import type { Culture } from '../../types';
import photo0 from './dishes/magwinya.jpg';
import photo1 from './dishes/seswaa.jpg';
import photo2 from './dishes/malva-pudding.jpg';
import { dress } from './dress';
import { heritage } from './heritage';

export const culture: Culture = {
  customs: {
    title: 'Customs',
    stats: [
      {
        label: 'Languages',
        value: 'Setswana and English',
        confidence: 'official',
        source: {
          name: 'CIA World Factbook · Botswana',
          url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/africa/bc.json',
        },
      },
      {
        label: 'National day',
        value: '30 September',
        confidence: 'official',
        source: {
          name: 'CIA World Factbook · Botswana',
          url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/africa/bc.json',
        },
      },
      {
        label: 'UNESCO World Heritage sites',
        value: '2',
        confidence: 'official',
        source: {
          name: 'UNESCO · Botswana',
          url: 'https://whc.unesco.org/en/statesparties/bw',
        },
      },
    ],
  },
  dress,
  heritage,
  gastronomy: {
    about: 'Sorghum and maize porridges accompany slow-cooked meat, leafy greens and beans.',
    dishes: [
      {
        course: 'starter',
        name: 'Magwinya',
        detail: 'Balls of yeast dough are fried until golden. The example shown has a savoury filling.',
        image: photo0,
        imageCredit: 'NJR ZA, CC BY-SA 3.0',
      },
      {
        course: 'main',
        name: 'Seswaa',
        detail: 'Beef simmers until tender and is pounded into strands to serve with porridge.',
        image: photo1,
        imageCredit: 'MmaBaggio, CC BY-SA 4.0',
      },
      {
        course: 'dessert',
        name: 'Malva pudding',
        detail: 'A soft sponge with apricot jam absorbs a warm creamy sauce, a favourite across southern Africa.',
        image: photo2,
        imageCredit: 'Jon Mountjoy, CC BY 2.0',
      },
    ],
    drinks: [
      {
        name: 'Bojalwa',
        kind: 'Sorghum beer',
        detail: 'A cloudy fermented beer traditionally brewed from malted sorghum.',
      },
    ],
    ranking: {
      hidden: true,
      reason: 'No verified edition and score.',
    },
  },
  music: [
    {
      name: 'Setapa',
      detail: 'A stamping dance associated with the Bangwaketse.',
    },
    {
      name: 'Borankana',
      detail: 'Dancers move to sung responses and clapping.',
    },
    {
      name: 'Phathisi',
      detail: 'Dancers wear rattling leg pieces.',
    },
    {
      name: 'Segaba',
      detail: 'A one-string fiddle played with a bow.',
    },
    {
      name: 'Kwasa kwasa',
      detail: 'Congolese dance music found a large local audience.',
    },
  ],
  history: [
    {
      year: '1885',
      event: 'Britain establishes the Bechuanaland Protectorate.',
    },
    {
      year: '1895',
      event: 'Three chiefs travel to Britain to oppose company rule.',
    },
    {
      year: '1965',
      event: 'Gaborone takes over as the seat of government from Mafeking.',
    },
    {
      year: '1966',
      event: 'Seretse Khama becomes the first president at independence.',
    },
    {
      year: '1967',
      event: 'Prospectors find diamonds at Orapa.',
    },
    {
      year: '1971',
      event: 'The Orapa mine begins production.',
    },
    {
      year: '2024',
      event: 'Duma Boko wins power in the first change of governing party since independence.',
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
        title: 'Kgotla',
        text: 'Residents gather to hear proposals and speak before a decision.',
      },
      {
        title: 'Dumelang',
        text: 'The plural greeting is also a respectful way to address an elder.',
      },
      {
        title: 'Cattle posts',
        text: 'Some families divide work between a village home and a distant herd.',
      },
      {
        title: 'Botho',
        text: 'This Setswana ideal connects good character with how one treats others.',
      },
      {
        title: 'Pula',
        text: 'The word for rain doubles as a cheer wishing good fortune.',
      },
    ],
    source: {
      name: 'Cultural background · Botswana',
      url: 'https://en.wikipedia.org/wiki/Botswana#Culture',
    },
  },
};
