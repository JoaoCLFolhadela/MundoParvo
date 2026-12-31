import type { Culture } from '../../types';
import photo0 from './dishes/rice-akara.jpg';
import photo1 from './dishes/potato-leaf-stew.jpg';
import photo2 from './dishes/plantain-chips.jpg';
import photo3 from '../dr-congo/drinks/tangawisi.jpg';
import { dress } from './dress';
import { heritage } from './heritage';

export const culture: Culture = {
  customs: {
    title: 'Customs',
    stats: [
      {
        label: 'Languages',
        value: 'English, Krio and Mende',
        confidence: 'official',
        source: {
          name: 'CIA World Factbook · Sierra Leone',
          url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/africa/sl.json',
        },
      },
      {
        label: 'National day',
        value: '27 April',
        confidence: 'official',
        source: {
          name: 'CIA World Factbook · Sierra Leone',
          url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/africa/sl.json',
        },
      },
      {
        label: 'UNESCO World Heritage sites',
        value: '1',
        confidence: 'official',
        source: {
          name: 'UNESCO · Sierra Leone',
          url: 'https://whc.unesco.org/en/statesparties/sl',
        },
      },
    ],
  },
  dress,
  heritage,
  gastronomy: {
    about: 'Rice is commonly served with greens, fish or groundnut stew in Sierra Leone.',
    dishes: [
      {
        course: 'starter',
        name: 'Rice akara',
        detail: 'Ground rice and ripe banana make a sweet batter for small fried breakfast cakes.',
        image: photo0,
        imageCredit: 'Salone titi, CC BY-SA 4.0',
      },
      {
        course: 'main',
        name: 'Potato leaf stew',
        detail: 'Cooks simmer shredded sweet potato leaves in palm oil with fish or meat and spoon the stew over rice.',
        image: photo1,
        imageCredit: 'Salone titi, CC BY-SA 4.0',
      },
      {
        course: 'dessert',
        name: 'Plantain chips',
        detail: 'Thin slices of ripe plantain crisp up in hot oil for a sweet snack.',
        image: photo2,
        imageCredit: 'Salone titi, CC BY-SA 4.0',
      },
    ],
    drinks: [
      {
        name: 'Ginger drink',
        kind: 'Spiced drink',
        detail: 'Grated ginger is strained and sweetened for a sharp drink.',
        image: photo3,
        imageCredit: 'congerdesign, CC0',
      },
    ],
    ranking: {
      hidden: true,
      reason: 'No verified edition and score.',
    },
  },
  music: [
    {
      name: 'Bubu',
      detail: 'Reeds and bamboo pipes carry interlocking rhythms.',
    },
    {
      name: 'Gombey',
      detail: 'Drums accompany masked dancers in Krio celebrations.',
    },
    {
      name: 'Palm-wine music',
      detail: 'Guitars and voices carry relaxed coastal songs.',
    },
    {
      name: 'Sierra Leonean hip-hop',
      detail: 'Rappers perform in Krio and other local languages.',
    },
    {
      name: 'Mende songs',
      detail: 'Group singing accompanies work, ceremonies and dance.',
    },
  ],
  history: [
    {
      year: '1787',
      event: 'A settlement for formerly enslaved people was established near present-day Freetown.',
    },
    {
      year: '1808',
      event: 'Freetown became a British Crown colony.',
    },
    {
      year: '1896',
      event: 'Britain proclaimed a protectorate over the hinterland.',
    },
    {
      year: '1898',
      event: 'The Hut Tax War broke out.',
    },
    {
      year: '1961',
      event: 'Sierra Leone gained independence.',
    },
    {
      year: '1991',
      event: 'Civil war began.',
    },
    {
      year: '2002',
      event: 'The government officially declared the war over.',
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
        title: 'Languages',
        text: 'Krio is widely used across communities alongside Mende, Temne and others.',
      },
      {
        title: 'Greetings',
        text: 'Opening exchanges often include inquiries about family.',
      },
      {
        title: 'Country cloth',
        text: 'Narrow woven strips are sewn together for clothing and household use.',
      },
      {
        title: 'Lanterns',
        text: 'Freetown’s lantern parades mark festive occasions.',
      },
      {
        title: 'Storytelling',
        text: 'Oral stories and proverbs convey humour and practical lessons.',
      },
    ],
    source: {
      name: 'Cultural background · Sierra Leone',
      url: 'https://en.wikipedia.org/wiki/Sierra_Leone#Culture',
    },
  },
};
