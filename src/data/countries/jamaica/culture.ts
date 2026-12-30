import type { Culture } from '../../types';
import photo0 from './dishes/jamaican-patty.jpg';
import photo1 from './dishes/ackee-and-saltfish.jpg';
import photo2 from './dishes/gizzada.jpg';
import photo3 from './drinks/ginger-beer.jpg';
import { dress } from './dress';
import { heritage } from './heritage';

export const culture: Culture = {
  customs: {
    title: 'Customs',
    stats: [
      {
        label: 'Languages',
        value: 'English and Jamaican Patois',
        confidence: 'official',
        source: {
          name: 'CIA World Factbook · Jamaica',
          url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/central-america-n-caribbean/jm.json',
        },
      },
      {
        label: 'National day',
        value: '6 August',
        confidence: 'official',
        source: {
          name: 'CIA World Factbook · Jamaica',
          url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/central-america-n-caribbean/jm.json',
        },
      },
      {
        label: 'UNESCO World Heritage sites',
        value: '2',
        confidence: 'official',
        source: {
          name: 'UNESCO · Jamaica',
          url: 'https://whc.unesco.org/en/statesparties/jm',
        },
      },
    ],
  },
  dress,
  heritage,
  gastronomy: {
    about: 'Salted fish, ground provisions and Scotch bonnet peppers meet in Jamaican kitchens.',
    dishes: [
      {
        course: 'starter',
        name: 'Jamaican patty',
        detail: 'A flaky golden crust folds around a peppery filling, often minced beef.',
        image: photo0,
        imageCredit: 'ritcharnd moskow from Toshi Station, USA, CC BY-SA 2.0',
      },
      {
        course: 'main',
        name: 'Ackee and saltfish',
        detail: 'Cooked ripe ackee is folded through flaked salt cod, onions and peppers.',
        image: photo1,
        imageCredit: 'gailf548 from New York State, USA, CC BY 2.0',
      },
      {
        course: 'dessert',
        name: 'Gizzada',
        detail: 'A pinched pastry shell holds a mound of sweetened spiced coconut.',
        image: photo2,
        imageCredit: 'Xaymacan, CC BY-SA 4.0',
      },
    ],
    drinks: [
      {
        name: 'Ginger beer',
        kind: 'Soft drink',
        detail: 'Fresh ginger gives this sweet drink a sharp finish.',
        image: photo3,
        imageCredit: 'Aatu Dorochenko, CC BY-SA 4.0',
      },
    ],
    ranking: {
      hidden: true,
      reason: 'No verified edition and score.',
    },
  },
  music: [
    {
      name: 'Mento',
      detail: 'Acoustic bands often use a rumba box for bass.',
    },
    {
      name: 'Ska',
      detail: 'Brass melodies ride a clipped offbeat.',
    },
    {
      name: 'Rocksteady',
      detail: 'Slower tempos brought vocal harmonies forward.',
    },
    {
      name: 'Reggae',
      detail: 'Bass and drums carry the groove beneath offbeat chords.',
    },
    {
      name: 'Dub',
      detail: 'Engineers reshape recorded tracks with echo and dropouts.',
    },
    {
      name: 'Dancehall',
      detail: 'Deejays voice lyrics over shared rhythms.',
    },
  ],
  history: [
    {
      year: '1494',
      event: 'Columbus reaches an island already inhabited by the Taíno.',
    },
    {
      year: '1655',
      event: 'English forces seize Jamaica from Spain.',
    },
    {
      year: '1692',
      event: 'An earthquake destroys much of Port Royal.',
    },
    {
      year: '1838',
      event: 'The apprenticeship system ends and formerly enslaved people gain full freedom.',
    },
    {
      year: '1944',
      event: 'Adults gain universal voting rights.',
    },
    {
      year: '1962',
      event: 'Jamaica becomes independent.',
    },
    {
      year: '2015',
      event: 'UNESCO inscribes the Blue and John Crow Mountains.',
    },
  ],
  behaviour: {
    dimensions: [
      {
        id: 'powerDistance',
        name: 'Power distance',
        score: 45,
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
        score: 39,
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
        score: 68,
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
        score: 13,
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
        title: 'Sound systems',
        text: 'Mobile crews bring speakers and record collections to street dances.',
      },
      {
        title: 'Patois',
        text: 'Speakers move between Jamaican and English according to setting.',
      },
      {
        title: 'Saturday soup',
        text: 'Many households make a hearty soup with roots and dumplings at weekends.',
      },
      {
        title: 'Nine Night',
        text: 'Family and friends may gather with music and food after a death.',
      },
      {
        title: 'Community sport',
        text: 'Local athletics clubs and school championships draw large crowds.',
      },
    ],
    source: {
      name: 'Cultural background · Jamaica',
      url: 'https://en.wikipedia.org/wiki/Jamaica#Culture',
    },
  },
};
