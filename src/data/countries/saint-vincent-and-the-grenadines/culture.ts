import type { Culture } from '../../types';
import photo0 from '../barbados/dishes/fish-cakes.jpg';
import photo1 from '../trinidad-and-tobago/dishes/callaloo.jpg';
import photo2 from '../guyana/dishes/rum-cake.jpg';
import photo3 from '../belize/drinks/sorrel.jpg';
import { dress } from './dress';
import { heritage } from './heritage';

export const culture: Culture = {
  customs: {
    title: 'Customs',
    stats: [
      {
        label: 'Languages',
        value: 'English and Vincentian Creole',
        confidence: 'official',
        source: {
          name: 'World Factbook · Saint Vincent and the Grenadines',
          url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/central-america-n-caribbean/vc.json',
        },
      },
      {
        label: 'National day',
        value: '27 October',
        confidence: 'official',
        source: {
          name: 'World Factbook · Saint Vincent and the Grenadines',
          url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/central-america-n-caribbean/vc.json',
        },
      },
      {
        label: 'UNESCO World Heritage sites',
        value: '0',
        confidence: 'official',
        source: {
          name: 'UNESCO · Saint Vincent and the Grenadines',
          url: 'https://whc.unesco.org/en/statesparties/vc',
        },
      },
    ],
  },
  dress,
  heritage,
  gastronomy: {
    about: 'Breadfruit, fish and local root crops feature in island meals.',
    dishes: [
      {
        course: 'starter',
        name: 'Saltfish fritters',
        detail: 'Saltfish and seasoned batter are fried in small rounds. The photo shows a Barbadian fish cake.',
        image: photo0,
        imageCredit: 'Jon Sullivan, Public domain',
      },
      {
        course: 'main',
        name: 'Callaloo',
        detail: 'Leafy greens are simmered with seasonings.',
        image: photo1,
        imageCredit: 'https://www.flickr.com/photos/67276179@N08/, CC BY 2.0',
      },
      {
        course: 'dessert',
        name: 'Black cake',
        detail: 'Dried fruit soaked in rum is baked into a dark cake.',
        image: photo2,
        imageCredit: 'Kent Wang, CC BY-SA 2.0',
      },
    ],
    drinks: [
      {
        name: 'Sorrel drink',
        kind: 'Hibiscus drink',
        detail: 'Hibiscus is steeped and sweetened for a red drink.',
        image: photo3,
        imageCredit: 'Emna Mizouni, CC BY-SA 4.0',
      },
    ],
    ranking: {
      hidden: true,
      reason: 'No verified edition and score.',
    },
  },
  music: [
    {
      name: 'Calypso',
      detail: 'Singers perform topical songs during Carnival.',
    },
    {
      name: 'Soca',
      detail: 'Fast dance rhythms feature in festival performances.',
    },
    {
      name: 'Steelpan',
      detail: 'Tuned steel drums are played in Carnival ensembles.',
    },
    {
      name: 'String bands',
      detail: 'Acoustic instruments accompany social dances.',
    },
    {
      name: 'Gospel',
      detail: 'Church choirs sing hymns and gospel songs.',
    },
  ],
  history: [
    {
      year: '1763',
      event: 'Britain acquired Saint Vincent under the Treaty of Paris.',
    },
    {
      year: '1795',
      event: 'The Second Carib War began.',
    },
    {
      year: '1797',
      event: 'The British deported many surviving Garifuna to Roatán.',
    },
    {
      year: '1969',
      event: 'Saint Vincent became a British associated state.',
    },
    {
      year: '1979',
      event: 'Saint Vincent and the Grenadines gained independence.',
    },
    {
      year: '2021',
      event: 'La Soufrière erupted explosively and forced evacuations.',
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
        title: 'Nine Mornings',
        text: 'Before Christmas, communities organise activities before dawn on nine successive mornings.',
      },
      {
        title: 'Vincy Mas',
        text: 'Carnival features costumed bands, calypso contests and street parades.',
      },
      {
        title: 'Boatbuilding',
        text: 'Bequia has a long tradition of building wooden sailing boats.',
      },
      {
        title: 'Garifuna heritage',
        text: 'Balliceaux and Saint Vincent hold particular significance for Garifuna descendants.',
      },
      {
        title: 'Breadfruit',
        text: 'The fruit is roasted whole and served with dishes such as fried jackfish.',
      },
    ],
    source: {
      name: 'Cultural background · Saint Vincent and the Grenadines',
      url: 'https://en.wikipedia.org/wiki/Saint_Vincent_and_the_Grenadines#Culture',
    },
  },
};
