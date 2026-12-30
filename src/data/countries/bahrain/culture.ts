import type { Culture } from '../../types';
import photo0 from './dishes/samboosa.jpg';
import photo1 from './dishes/machboos.jpg';
import photo2 from '../oman/dishes/halwa.jpg';
import photo3 from './drinks/gahwa.jpg';
import { dress } from './dress';
import { heritage } from './heritage';

export const culture: Culture = {
  customs: {
    title: 'Customs',
    stats: [
      {
        label: 'Languages',
        value: 'Arabic and English',
        confidence: 'official',
        source: {
          name: 'CIA World Factbook · Bahrain',
          url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/middle-east/ba.json',
        },
      },
      {
        label: 'National day',
        value: '16 December',
        confidence: 'official',
        source: {
          name: 'CIA World Factbook · Bahrain',
          url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/middle-east/ba.json',
        },
      },
      {
        label: 'UNESCO World Heritage sites',
        value: '3',
        confidence: 'official',
        source: {
          name: 'UNESCO · Bahrain',
          url: 'https://whc.unesco.org/en/statesparties/bh',
        },
      },
    ],
  },
  dress,
  heritage,
  gastronomy: {
    about: 'Bahraini cooking draws on Gulf fishing traditions and spices traded across the Indian Ocean.',
    dishes: [
      {
        course: 'starter',
        name: 'Samboosa',
        detail: 'Triangular pastries hold spiced meat, cheese or vegetables and are popular during Ramadan.',
        image: photo0,
        imageCredit: 'Moheen Reeyad, CC BY-SA 4.0',
      },
      {
        course: 'main',
        name: 'Machboos',
        detail: 'Rice cooks in a fragrant stock flavoured with dried lime and is served with chicken or fish.',
        image: photo1,
        imageCredit: 'Miansari66, CC0',
      },
      {
        course: 'dessert',
        name: 'Bahraini halwa',
        detail:
          'A glossy sweet of starch and sugar carries saffron, rose water and nuts. The photograph illustrates the related Omani style.',
        image: photo2,
        imageCredit: '',
      },
    ],
    drinks: [
      {
        name: 'Gahwa',
        kind: 'Coffee',
        detail: 'Lightly roasted coffee with cardamom is poured from a long-spouted pot into small cups.',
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
      name: 'Fijiri',
      detail: 'Pearl divers developed a repertory of work songs.',
    },
    {
      name: 'Sawt',
      detail: 'Urban songs pair the oud with small drums.',
    },
    {
      name: 'Liwa',
      detail: 'A reed instrument leads a circle of dancers.',
    },
    {
      name: 'Ardha',
      detail: 'Lines of performers answer each other in song.',
    },
    {
      name: 'Mohammed bin Faris',
      detail: 'The Muharraq singer helped shape Gulf sawt.',
    },
  ],
  history: [
    {
      year: '1521',
      event: 'Portuguese forces take Bahrain.',
    },
    {
      year: '1602',
      event: 'Safavid forces end Portuguese control.',
    },
    {
      year: '1783',
      event: 'The Al Khalifa family takes power.',
    },
    {
      year: '1932',
      event: 'Oil is discovered near Jabal ad Dukhan.',
    },
    {
      year: '1971',
      event: 'Bahrain becomes independent of Britain.',
    },
    {
      year: '1986',
      event: 'The King Fahd Causeway opens to Saudi Arabia.',
    },
    {
      year: '2002',
      event: 'Bahrain becomes a kingdom and women vote in national parliamentary elections.',
    },
    {
      year: '2011',
      event: 'Protests centre on the Pearl Roundabout.',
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
        title: 'Majlis',
        text: 'Hosts welcome visitors for coffee and conversation in a reception room.',
      },
      {
        title: 'Pearling memory',
        text: 'Songs and restored merchants’ houses recall the diving season.',
      },
      {
        title: 'Ramadan evenings',
        text: 'Families visit after the fast and share sweets.',
      },
      {
        title: 'Souq',
        text: 'Shops in the Manama market sell spices, textiles and gold.',
      },
      {
        title: 'Pottery',
        text: 'A’ali is known for workshops where potters turn clay on wheels.',
      },
    ],
    source: {
      name: 'Cultural background · Bahrain',
      url: 'https://en.wikipedia.org/wiki/Bahrain#Culture',
    },
  },
};
