import type { Culture } from '../../types';
import photo0 from '../liberia/dishes/fried-plantains.jpg';
import photo1 from './dishes/fufu.jpg';
import photo2 from '../maldives/dishes/banana-fritters.jpg';
import photo3 from '../nigeria/drinks/palmwine.jpg';
import { dress } from './dress';
import { heritage } from './heritage';

export const culture: Culture = {
  customs: {
    title: 'Customs',
    stats: [
      {
        label: 'Languages',
        value: 'Spanish, Fang, French and Portuguese',
        confidence: 'official',
        source: {
          name: 'World Factbook · Equatorial Guinea',
          url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/africa/ek.json',
        },
      },
      {
        label: 'National day',
        value: '12 October',
        confidence: 'official',
        source: {
          name: 'World Factbook · Equatorial Guinea',
          url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/africa/ek.json',
        },
      },
      {
        label: 'UNESCO World Heritage sites',
        value: '0',
        confidence: 'official',
        source: {
          name: 'UNESCO · Equatorial Guinea',
          url: 'https://whc.unesco.org/en/statesparties/gq',
        },
      },
    ],
  },
  dress,
  heritage,
  gastronomy: {
    about: 'Cassava, plantain and fish feature in coastal and inland cooking.',
    dishes: [
      {
        course: 'starter',
        name: 'Fried plantains',
        detail: 'Ripe plantain slices are fried until golden.',
        image: photo0,
        imageCredit: 'blk24ga, CC BY 3.0',
      },
      {
        course: 'main',
        name: 'Fufu',
        detail: 'Pounded starchy roots accompany soups and sauces.',
        image: photo1,
        imageCredit: 'Londonsista, CC BY-SA 3.0',
      },
      {
        course: 'dessert',
        name: 'Banana fritters',
        detail: 'Ripe bananas are mashed into a sweet batter and fried.',
        image: photo2,
        imageCredit: 'Iloveporotta, CC BY-SA 4.0',
      },
    ],
    drinks: [
      {
        name: 'Palm wine',
        kind: 'Fermented sap',
        detail: 'Fermented palm sap is a traditional drink.',
        image: photo3,
        imageCredit: 'Umasoyee, CC BY 4.0',
      },
    ],
    ranking: {
      hidden: true,
      reason: 'No verified edition and score.',
    },
  },
  music: [
    {
      name: 'Balele',
      detail: 'A traditional dance features group singing and percussion.',
    },
    {
      name: 'Mokom',
      detail: 'Fang musical traditions include rhythmic singing and dancing.',
    },
    {
      name: 'Bikutsi',
      detail: 'Fang music across the region uses a strong dance rhythm.',
    },
    {
      name: 'Guitar music',
      detail: 'Popular musicians use guitars alongside percussion.',
    },
    {
      name: 'Church choirs',
      detail: 'Congregations sing harmonised hymns in local languages.',
    },
  ],
  history: [
    {
      year: '1778',
      event: 'Portugal ceded its rights over the islands and mainland territory to Spain.',
    },
    {
      year: '1926',
      event: 'Spain combined its territories as Spanish Guinea.',
    },
    {
      year: '1968',
      event: 'Equatorial Guinea gained independence from Spain.',
    },
    {
      year: '1979',
      event: 'Teodoro Obiang overthrew President Francisco Macías Nguema.',
    },
    {
      year: '1996',
      event: 'Commercial offshore oil production began to transform the economy.',
    },
    {
      year: '2026',
      event: 'Ciudad de la Paz was designated the capital.',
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
        title: 'Fang carving',
        text: 'Carved wooden figures have historically guarded family relics.',
      },
      {
        title: 'Island communities',
        text: 'Bubi traditions on Bioko differ from those of mainland communities.',
      },
      {
        title: 'Cocoa',
        text: 'Plantation buildings on Bioko recall the island’s cocoa trade.',
      },
      {
        title: 'Annobón',
        text: 'Residents maintain a Portuguese-based creole known as Fa d’Ambô.',
      },
      {
        title: 'Markets',
        text: 'Bata’s markets link inland producers and coastal fishers.',
      },
    ],
    source: {
      name: 'Cultural background · Equatorial Guinea',
      url: 'https://en.wikipedia.org/wiki/Equatorial_Guinea#Culture',
    },
  },
};
