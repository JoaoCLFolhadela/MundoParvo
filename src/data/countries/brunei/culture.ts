import type { Culture } from '../../types';
import photo0 from './dishes/ambuyat.jpg';
import photo1 from './dishes/nasi-katok.jpg';
import photo2 from './dishes/kuih-cincin.jpg';
import photo3 from './drinks/teh-tarik.jpg';
import { dress } from './dress';
import { heritage } from './heritage';

export const culture: Culture = {
  customs: {
    title: 'Customs',
    stats: [
      {
        label: 'Languages',
        value: 'Malay and English',
        confidence: 'official',
        source: {
          name: 'CIA World Factbook · Brunei',
          url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/east-n-southeast-asia/bx.json',
        },
      },
      {
        label: 'National day',
        value: '23 February',
        confidence: 'official',
        source: {
          name: 'CIA World Factbook · Brunei',
          url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/east-n-southeast-asia/bx.json',
        },
      },
      {
        label: 'UNESCO World Heritage sites',
        value: '0',
        confidence: 'official',
        source: {
          name: 'UNESCO · Brunei',
          url: 'https://whc.unesco.org/en/statesparties/bn',
        },
      },
    ],
  },
  dress,
  heritage,
  gastronomy: {
    about: 'Shared bowls of sago starch and individual rice packets offer two ways to eat in Brunei.',
    dishes: [
      {
        course: 'starter',
        name: 'Ambuyat',
        detail: 'Diners twirl sticky sago starch around paired bamboo sticks and dip it in sour sauce.',
        image: photo0,
        imageCredit: 'e_chaya, CC BY 2.0',
      },
      {
        course: 'main',
        name: 'Nasi katok',
        detail: 'A simple meal of rice, fried chicken and sambal often comes wrapped in paper.',
        image: photo1,
        imageCredit: 'The Bangsawan, CC0',
      },
      {
        course: 'dessert',
        name: 'Kuih cincin',
        detail: 'These small ring-shaped cakes use rice flour and palm sugar and are fried until crisp.',
        image: photo2,
        imageCredit: 'Ranking Update, CC BY-SA 3.0',
      },
    ],
    drinks: [
      {
        name: 'Teh tarik',
        kind: 'Milk tea',
        detail: 'Pouring sweet milk tea between vessels cools it and raises a layer of foam.',
        image: photo3,
        imageCredit: 'Yu Chu Chin, CC BY-SA 4.0',
      },
    ],
    ranking: {
      hidden: true,
      reason: 'No verified edition and score.',
    },
  },
  music: [
    {
      name: 'Gulingtangan',
      detail: 'Small knobbed gongs carry the melody.',
    },
    {
      name: 'Adai-adai',
      detail: 'A fishing song accompanies movements drawn from work on the water.',
    },
    {
      name: 'Zapin',
      detail: 'Dancers perform quick steps to plucked strings and drums.',
    },
    {
      name: 'Hadrah',
      detail: 'Frame drums accompany devotional singing.',
    },
    {
      name: 'Gambus',
      detail: 'A short-necked lute carries Malay melodies.',
    },
  ],
  history: [
    {
      year: '1521',
      event: 'The expedition begun by Magellan visited Brunei.',
    },
    {
      year: '1888',
      event: 'Brunei became a British protectorate.',
    },
    {
      year: '1906',
      event: 'A British resident began advising the sultan.',
    },
    {
      year: '1929',
      event: 'Drillers struck oil at Seria.',
    },
    {
      year: '1959',
      event: 'A written constitution took effect.',
    },
    {
      year: '1967',
      event: 'Hassanal Bolkiah became sultan.',
    },
    {
      year: '1984',
      event: 'Brunei resumed full independence and joined ASEAN.',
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
        title: 'Open houses',
        text: 'During Hari Raya, families invite relatives and friends to share festive dishes.',
      },
      {
        title: 'Greeting',
        text: 'A hand brought to the chest can follow a handshake. Wait for the other person to initiate contact.',
      },
      {
        title: 'Passing objects',
        text: 'The right hand is customary when offering food or receiving a gift.',
      },
      {
        title: 'Mosque visits',
        text: 'Visitors remove shoes and follow local guidance on robes and prayer times.',
      },
      {
        title: 'Water villages',
        text: 'Boat landings and timber paths connect schools, homes and places of worship.',
      },
    ],
    source: {
      name: 'Cultural background · Brunei',
      url: 'https://en.wikipedia.org/wiki/Brunei#Culture',
    },
  },
};
