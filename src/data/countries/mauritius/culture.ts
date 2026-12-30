import type { Culture } from '../../types';
import photo0 from './dishes/dholl-puri.jpg';
import photo1 from './dishes/rougaille-saucisse.jpg';
import photo2 from './dishes/poutou-chinois.jpg';
import { dress } from './dress';
import { heritage } from './heritage';

export const culture: Culture = {
  customs: {
    title: 'Customs',
    stats: [
      {
        label: 'Languages',
        value: 'Mauritian Creole, French, English and Bhojpuri',
        confidence: 'official',
        source: {
          name: 'CIA World Factbook · Mauritius',
          url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/africa/mp.json',
        },
      },
      {
        label: 'National day',
        value: '12 March',
        confidence: 'official',
        source: {
          name: 'CIA World Factbook · Mauritius',
          url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/africa/mp.json',
        },
      },
      {
        label: 'UNESCO World Heritage sites',
        value: '2',
        confidence: 'official',
        source: {
          name: 'UNESCO · Mauritius',
          url: 'https://whc.unesco.org/en/statesparties/mu',
        },
      },
    ],
  },
  dress,
  heritage,
  gastronomy: {
    about: 'Indian flatbreads, Creole tomato sauces and Chinese sweets are all part of the island’s food culture.',
    dishes: [
      {
        course: 'starter',
        name: 'Dholl puri',
        detail: 'Ground yellow split peas fill a thin flatbread served with curry and chutney.',
        image: photo0,
        imageCredit: 'Unknown author, Public domain',
      },
      {
        course: 'main',
        name: 'Rougaille saucisse',
        detail: 'Sausage simmers in a tomato sauce seasoned with garlic, thyme and chilli.',
        image: photo1,
        imageCredit: 'The original uploader was Kikitoul at French Wikipedia ., CC BY-SA 3.0',
      },
      {
        course: 'dessert',
        name: 'Poutou chinois',
        detail: 'A steamed rice sweet, often tinted pink, is served with grated coconut.',
        image: photo2,
        imageCredit: 'Gyuli Gula, CC BY-SA 4.0',
      },
    ],
    drinks: [
      {
        name: 'Alouda',
        kind: 'Milk drink',
        detail: 'Sweet milk, basil seeds and strands of agar are served over ice.',
      },
    ],
    ranking: {
      hidden: true,
      reason: 'No verified edition and score.',
    },
  },
  music: [
    {
      name: 'Sega',
      detail: 'Singers trade lines over a shifting dance rhythm.',
    },
    {
      name: 'Ravann',
      detail: 'A large frame drum drives traditional sega.',
    },
    {
      name: 'Maravann',
      detail: 'Seeds or stones rattle inside a flat shaker.',
    },
    {
      name: 'Seggae',
      detail: 'Kaya helped fuse sega with reggae.',
    },
    {
      name: 'Geet Gawai',
      detail: 'Bhojpuri wedding songs bring relatives together.',
    },
  ],
  history: [
    {
      year: '1638',
      event: 'The Dutch establish a settlement on Mauritius.',
    },
    {
      year: '1715',
      event: 'France claims the island and names it Île de France.',
    },
    {
      year: '1810',
      event: 'British forces capture the island.',
    },
    {
      year: '1834',
      event: 'The first group of indentured labourers under a new scheme arrives from India.',
    },
    {
      year: '1835',
      event: 'Slavery is abolished in Mauritius.',
    },
    {
      year: '1968',
      event: 'Mauritius gains independence.',
    },
    {
      year: '1992',
      event: 'The country becomes a republic.',
    },
    {
      year: '2008',
      event: 'Le Morne joins the World Heritage List.',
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
        title: 'Sega',
        text: 'A dancer may answer a singer’s improvised line with a movement.',
      },
      {
        title: 'Kreol Morisien',
        text: 'Creole provides a shared language across family traditions.',
      },
      {
        title: 'Cavadee',
        text: 'Tamil devotees carry decorated frames in procession.',
      },
      {
        title: 'Pilgrimage',
        text: 'Worshippers walk to Grand Bassin for Maha Shivaratri.',
      },
      {
        title: 'Street food',
        text: 'Flatbread sellers fold several sauces into a portable breakfast.',
      },
    ],
    source: {
      name: 'Cultural background · Mauritius',
      url: 'https://en.wikipedia.org/wiki/Mauritius#Culture',
    },
  },
};
