import type { Culture } from '../../types';
import photo0 from './dishes/doubles.jpg';
import photo1 from './dishes/callaloo.jpg';
import photo2 from './dishes/barfi.jpg';
import photo3 from './drinks/angostura-bitters.jpg';
import { dress } from './dress';
import { heritage } from './heritage';

export const culture: Culture = {
  customs: {
    title: 'Customs',
    stats: [
      {
        label: 'Languages',
        value: 'English and Trinidadian and Tobagonian Creoles',
        confidence: 'official',
        source: {
          name: 'CIA World Factbook · Trinidad and Tobago',
          url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/central-america-n-caribbean/td.json',
        },
      },
      {
        label: 'National day',
        value: '31 August',
        confidence: 'official',
        source: {
          name: 'CIA World Factbook · Trinidad and Tobago',
          url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/central-america-n-caribbean/td.json',
        },
      },
      {
        label: 'UNESCO World Heritage sites',
        value: '0',
        confidence: 'official',
        source: {
          name: 'UNESCO · Trinidad and Tobago',
          url: 'https://whc.unesco.org/en/statesparties/tt',
        },
      },
    ],
  },
  dress,
  heritage,
  gastronomy: {
    about:
      'Doubles stalls, family Sunday lunches and Divali sweets reflect the islands’ African, Indian and Caribbean cooking traditions.',
    dishes: [
      {
        course: 'starter',
        name: 'Doubles',
        detail: 'Two soft fried bara fold around curried chickpeas, chutney and pepper sauce.',
        image: photo0,
        imageCredit: 'Grueslayer, CC BY-SA 4.0',
      },
      {
        course: 'main',
        name: 'Callaloo',
        detail: 'Dasheen leaves, okra and coconut milk simmer into a thick dish often served with crab and rice.',
        image: photo1,
        imageCredit: 'https://www.flickr.com/photos/67276179@N08/, CC BY 2.0',
      },
      {
        course: 'dessert',
        name: 'Barfi',
        detail:
          'Milk and sugar cook down to a soft fudge, cut into small pieces for celebrations. Cardamom and ginger are common additions.',
        image: photo2,
        imageCredit: 'Jay del Corro, CC BY 2.0',
      },
    ],
    drinks: [
      {
        name: 'Angostura bitters',
        kind: 'Cocktail bitters',
        detail: 'A few drops of these aromatic bitters made in Port of Spain season drinks such as lemon, lime and bitters.',
        image: photo3,
        imageCredit: 'Didier Descouens, CC BY-SA 3.0',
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
      detail: 'Singers turn public affairs into topical verses.',
    },
    {
      name: 'Steelpan',
      detail: 'Players strike tuned areas hammered into metal drums.',
    },
    {
      name: 'Soca',
      detail: 'A strong dance beat drives Carnival road music.',
    },
    {
      name: 'Chutney',
      detail: 'Indo-Caribbean singers mix South Asian melodies with local rhythms.',
    },
    {
      name: 'Parang',
      detail: 'Groups sing Spanish-language songs at Christmas.',
    },
  ],
  history: [
    {
      year: '1498',
      event: 'Columbus reached Trinidad on his third voyage.',
    },
    {
      year: '1797',
      event: 'Britain took Trinidad from Spain.',
    },
    {
      year: '1834',
      event: 'Legal emancipation began under British rule.',
    },
    {
      year: '1845',
      event: 'The Fatel Razack brought Indian indentured workers to Trinidad.',
    },
    {
      year: '1889',
      event: 'Britain united the two islands administratively.',
    },
    {
      year: '1962',
      event: 'Trinidad and Tobago became independent.',
    },
    {
      year: '1976',
      event: 'The country became a republic.',
    },
  ],
  behaviour: {
    dimensions: [
      {
        id: 'powerDistance',
        name: 'Power distance',
        score: 47,
        low: 'Flat',
        high: 'Hierarchical',
        example: 'How readily a junior employee might question a supervisor.',
        source: {
          name: 'Hofstede · 2015 dimension matrix',
          url: 'https://geerthofstede.com/wp-content/uploads/2016/08/6-dimensions-for-website-2015-08-16.csv',
        },
        year: '2015',
      },
      {
        id: 'individualism',
        name: 'Individualism',
        score: 16,
        low: 'Group',
        high: 'Individual',
        example: 'Whether personal or family goals take priority when choosing work.',
        source: {
          name: 'Hofstede · 2015 dimension matrix',
          url: 'https://geerthofstede.com/wp-content/uploads/2016/08/6-dimensions-for-website-2015-08-16.csv',
        },
        year: '2015',
      },
      {
        id: 'achievement',
        name: 'Achievement drive',
        score: 58,
        low: 'Cooperation',
        high: 'Competition',
        example: 'How much public recognition matters in a workplace.',
        source: {
          name: 'Hofstede · 2015 dimension matrix',
          url: 'https://geerthofstede.com/wp-content/uploads/2016/08/6-dimensions-for-website-2015-08-16.csv',
        },
        year: '2015',
      },
      {
        id: 'uncertainty',
        name: 'Uncertainty avoidance',
        score: 55,
        low: 'Flexible',
        high: 'Structured',
        example: 'The preference for written procedures when facing a new task.',
        source: {
          name: 'Hofstede · 2015 dimension matrix',
          url: 'https://geerthofstede.com/wp-content/uploads/2016/08/6-dimensions-for-website-2015-08-16.csv',
        },
        year: '2015',
      },
      {
        id: 'longTerm',
        name: 'Long-term orientation',
        score: 13,
        low: 'Tradition',
        high: 'Future',
        example: 'The weight given to future returns when making a purchase.',
        source: {
          name: 'Hofstede · 2015 dimension matrix',
          url: 'https://geerthofstede.com/wp-content/uploads/2016/08/6-dimensions-for-website-2015-08-16.csv',
        },
        year: '2015',
      },
      {
        id: 'indulgence',
        name: 'Indulgence',
        score: 80,
        low: 'Restraint',
        high: 'Indulgence',
        example: 'The importance attached to time off and leisure.',
        source: {
          name: 'Hofstede · 2015 dimension matrix',
          url: 'https://geerthofstede.com/wp-content/uploads/2016/08/6-dimensions-for-website-2015-08-16.csv',
        },
        year: '2015',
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
        title: 'Liming',
        text: 'A lime can mean an unhurried gathering with friends, at home or on a street corner.',
      },
      {
        title: 'Mas camps',
        text: 'Neighbours and designers spend weeks building costumes before Carnival.',
      },
      {
        title: 'Panyards',
        text: 'A steelband’s rehearsal space doubles as a gathering place in the run-up to Panorama.',
      },
      {
        title: 'Divali',
        text: 'Families and community groups light rows of small clay lamps.',
      },
      {
        title: 'Sunday lunch',
        text: 'Macaroni pie, stewed meat and callaloo often share the table.',
      },
    ],
    source: {
      name: 'Cultural background · Trinidad and Tobago',
      url: 'https://en.wikipedia.org/wiki/Trinidad_and_Tobago#Culture',
    },
  },
};
