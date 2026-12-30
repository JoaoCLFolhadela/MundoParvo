import type { Culture } from '../../types';
import photo0 from './dishes/satini-reken.jpg';
import photo1 from './dishes/pwason-griye.jpg';
import photo2 from './dishes/coconut-parfait.jpg';
import { dress } from './dress';
import { heritage } from './heritage';

export const culture: Culture = {
  customs: {
    title: 'Customs',
    stats: [
      {
        label: 'Languages',
        value: 'Seychellois Creole, English and French',
        confidence: 'official',
        source: {
          name: 'CIA World Factbook · Seychelles',
          url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/africa/se.json',
        },
      },
      {
        label: 'National day',
        value: '29 June',
        confidence: 'official',
        source: {
          name: 'CIA World Factbook · Seychelles',
          url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/africa/se.json',
        },
      },
      {
        label: 'UNESCO World Heritage sites',
        value: '2',
        confidence: 'official',
        source: {
          name: 'UNESCO · Seychelles',
          url: 'https://whc.unesco.org/en/statesparties/sc',
        },
      },
    ],
  },
  dress,
  heritage,
  gastronomy: {
    about: 'Fish from the surrounding banks comes to the table with rice, spicy chutneys and coconut-rich sauces.',
    dishes: [
      {
        course: 'starter',
        name: 'Satini reken',
        detail: 'Poached shark is finely broken up and seasoned with sour fruit, onion and spices.',
        image: photo0,
        imageCredit: 'Ian Taylor, CC BY-SA 3.0',
      },
      {
        course: 'main',
        name: 'Pwason griye',
        detail: 'Whole fish cooks over hot coals, often with a dressing of garlic, chilli and lime.',
        image: photo1,
        imageCredit: 'David Stanley, CC BY 2.0',
      },
      {
        course: 'dessert',
        name: 'Coconut parfait',
        detail: 'A chilled coconut dessert served here in the shell illustrates the islands’ restaurant cooking.',
        image: photo2,
        imageCredit: 'Seychelles Nation, CC BY 4.0',
      },
    ],
    drinks: [
      {
        name: 'Citronnelle',
        kind: 'Herbal tea',
        detail: 'Lemongrass leaves steep in hot water to make a fragrant infusion.',
      },
    ],
    ranking: {
      hidden: true,
      reason: 'No verified edition and score.',
    },
  },
  music: [
    {
      name: 'Moutya',
      detail: 'Drummers heat goatskin drums by a fire before playing.',
    },
    {
      name: 'Sega',
      detail: 'Dancers shift their hips as the beat changes.',
    },
    {
      name: 'Kanmtole',
      detail: 'Fiddles and accordions accompany group dances.',
    },
    {
      name: 'Kontredans',
      detail: 'A caller guides couples through changing figures.',
    },
    {
      name: 'Moutya songs',
      detail: 'A chorus answers improvised verses.',
    },
  ],
  history: [
    {
      year: '1756',
      event: 'France formally claimed the islands.',
    },
    {
      year: '1770',
      event: 'Settlers established a permanent settlement on Sainte Anne.',
    },
    {
      year: '1814',
      event: 'France ceded Seychelles to Britain.',
    },
    {
      year: '1903',
      event: 'Seychelles became a separate crown colony.',
    },
    {
      year: '1976',
      event: 'The islands gained independence.',
    },
    {
      year: '1993',
      event: 'A new constitution restored multiparty politics.',
    },
    {
      year: '2020',
      event: 'An opposition candidate won the presidency for the first time.',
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
        title: 'Creole Festival',
        text: 'Performances, readings and cooking demonstrations celebrate the Creole language and its traditions.',
      },
      {
        title: 'Market mornings',
        text: 'Victoria’s market brings fishers and produce growers into the centre of town.',
      },
      {
        title: 'Evening dance',
        text: 'Moutya traditionally brings singers and dancers into a circle around a fire.',
      },
      {
        title: 'Beach gatherings',
        text: 'Families bring cooked dishes to share at weekend picnics.',
      },
      {
        title: 'Languages',
        text: 'A conversation may move between Creole, English and French according to setting.',
      },
    ],
    source: {
      name: 'Cultural background · Seychelles',
      url: 'https://en.wikipedia.org/wiki/Seychelles#Culture',
    },
  },
};
