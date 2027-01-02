import type { Culture } from '../../types';
import photo0 from '../dominica/dishes/coconut-drops.jpg';
import photo1 from '../marshall-islands/dishes/taro.jpg';
import photo2 from './dishes/cassava-pudding.jpg';
import photo3 from '../maldives/drinks/kurumba.jpg';
import { dress } from './dress';
import { heritage } from './heritage';

export const culture: Culture = {
  customs: {
    title: 'Customs',
    stats: [
      {
        label: 'Languages',
        value: 'Pijin and English',
        confidence: 'official',
        source: {
          name: 'World Factbook · Solomon Islands',
          url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/australia-oceania/bp.json',
        },
      },
      {
        label: 'National day',
        value: '7 July',
        confidence: 'official',
        source: {
          name: 'World Factbook · Solomon Islands',
          url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/australia-oceania/bp.json',
        },
      },
      {
        label: 'UNESCO World Heritage sites',
        value: '1',
        confidence: 'official',
        source: {
          name: 'UNESCO · Solomon Islands',
          url: 'https://whc.unesco.org/en/statesparties/sb',
        },
      },
    ],
  },
  dress,
  heritage,
  gastronomy: {
    about: 'Root vegetables, coconut and fish are important local foods.',
    dishes: [
      {
        course: 'starter',
        name: 'Coconut flesh',
        detail: 'Fresh coconut flesh can be served in small slices.',
        image: photo0,
        imageCredit: 'Ivar Leidus, CC BY-SA 4.0',
      },
      {
        course: 'main',
        name: 'Taro',
        detail: 'Taro roots are boiled or roasted as a staple. The image shows peeled corms before cooking.',
        image: photo1,
        imageCredit: '국립국어원, CC BY-SA 2.0 kr',
      },
      {
        course: 'dessert',
        name: 'Cassava pudding',
        detail: 'Grated cassava is baked with coconut milk. The picture shows a Filipino cassava cake.',
        image: photo2,
        imageCredit: 'Obsidian Soul, CC0',
      },
    ],
    drinks: [
      {
        name: 'Coconut water',
        kind: 'Fresh coconut water',
        detail: 'Young coconut water is drunk fresh.',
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
      name: 'Panpipes',
      detail: 'Malaitan ensembles play tuned bamboo pipes in interlocking patterns.',
    },
    {
      name: 'Fataleka music',
      detail: 'Communities in Malaita perform distinctive instrumental and vocal traditions.',
    },
    {
      name: 'Baegu music',
      detail: 'Panpipe ensembles and singing are part of Baegu musical life.',
    },
    {
      name: 'Slit gongs',
      detail: 'Wooden gongs provide a resonant beat in some communities.',
    },
    {
      name: 'String bands',
      detail: 'Guitars and ukuleles accompany popular island songs.',
    },
  ],
  history: [
    {
      year: '1893',
      event: 'Britain declared a protectorate over the southern Solomon Islands.',
    },
    {
      year: '1942',
      event: 'The Guadalcanal campaign began during the Second World War.',
    },
    {
      year: '1976',
      event: 'The Solomon Islands attained internal self-government.',
    },
    {
      year: '1978',
      event: 'The Solomon Islands gained independence.',
    },
    {
      year: '2003',
      event: 'The Regional Assistance Mission to Solomon Islands began.',
    },
    {
      year: '2017',
      event: 'The regional assistance mission concluded.',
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
        title: 'Shell money',
        text: 'On Malaita, small shell discs are strung into valuables for ceremonial exchange.',
      },
      {
        title: 'Wantok',
        text: 'Shared language and kinship connect people across villages and towns.',
      },
      {
        title: 'Canoes',
        text: 'Carved wooden boats remain important for travel between coastal settlements.',
      },
      {
        title: 'Wood carving',
        text: 'Artists in the Western Province inlay dark wood with pale shell.',
      },
      {
        title: 'Customary land',
        text: 'Families and descent groups hold rights to much of the land.',
      },
    ],
    source: {
      name: 'Cultural background · Solomon Islands',
      url: 'https://en.wikipedia.org/wiki/Solomon_Islands#Culture',
    },
  },
};
