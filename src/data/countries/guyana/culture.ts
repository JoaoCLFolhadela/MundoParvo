import type { Culture } from '../../types';
import photo0 from './dishes/cassava-bread.jpg';
import photo1 from './dishes/pepperpot.jpg';
import photo2 from './dishes/rum-cake.jpg';
import photo3 from './drinks/mauby.jpg';
import { dress } from './dress';
import { heritage } from './heritage';

export const culture: Culture = {
  customs: {
    title: 'Customs',
    stats: [
      {
        label: 'Languages',
        value: 'English, Guyanese Creole and Indigenous languages',
        confidence: 'official',
        source: {
          name: 'CIA World Factbook · Guyana',
          url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/south-america/gy.json',
        },
      },
      {
        label: 'National day',
        value: '23 February',
        confidence: 'official',
        source: {
          name: 'CIA World Factbook · Guyana',
          url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/south-america/gy.json',
        },
      },
      {
        label: 'UNESCO World Heritage sites',
        value: '0',
        confidence: 'official',
        source: {
          name: 'UNESCO · Guyana',
          url: 'https://whc.unesco.org/en/statesparties/gy',
        },
      },
    ],
  },
  dress,
  heritage,
  gastronomy: {
    about: 'Cassava appears both in breads and in the dark cassareep that gives pepperpot its depth.',
    dishes: [
      {
        course: 'starter',
        name: 'Cassava bread',
        detail: 'Grated cassava is pressed and toasted on a hot plate into thin rounds.',
        image: photo0,
        imageCredit: 'Rosa García, CC BY-SA 3.0',
      },
      {
        course: 'main',
        name: 'Pepperpot',
        detail: 'Cassareep, spices and hot peppers flavour a long-simmered meat stew served at Christmas.',
        image: photo1,
        imageCredit: 'Simon Abrams from Brooklyn, USA, CC BY 2.0',
      },
      {
        course: 'dessert',
        name: 'Rum cake',
        detail: 'A slice of rum-flavoured sponge is one festive option alongside darker fruit cakes.',
        image: photo2,
        imageCredit: 'Kent Wang, CC BY-SA 2.0',
      },
    ],
    drinks: [
      {
        name: 'Mauby',
        kind: 'Bark drink',
        detail: 'Bark and spices steep together to give the sweetened drink a bitter finish.',
        image: photo3,
        imageCredit: 'Carmelo Ruro, CC BY-SA 2.0',
      },
    ],
    ranking: {
      hidden: true,
      reason: 'No verified edition and score.',
    },
  },
  music: [
    {
      name: 'Shanto',
      detail: 'Comic lyrics describe everyday life.',
    },
    {
      name: 'Chutney',
      detail: 'Dholak rhythms accompany Indo-Guyanese singing.',
    },
    {
      name: 'Masquerade',
      detail: 'Flute and drums accompany dancers at Christmas.',
    },
    {
      name: 'Queh queh',
      detail: 'Call and response marks pre-wedding celebrations.',
    },
    {
      name: 'Calypso',
      detail: 'Singers compete during Mashramani.',
    },
  ],
  history: [
    {
      year: '1814',
      event: 'The Netherlands ceded three colonies to Britain.',
    },
    {
      year: '1831',
      event: 'Britain united them as British Guiana.',
    },
    {
      year: '1838',
      event: 'The first Indian indentured labourers arrived.',
    },
    {
      year: '1966',
      event: 'Guyana achieved independence.',
    },
    {
      year: '1970',
      event: 'Guyana became a republic.',
    },
    {
      year: '1973',
      event: 'The Treaty of Chaguaramas made Guyana a founding CARICOM member.',
    },
    {
      year: '2019',
      event: 'Commercial offshore oil production began.',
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
        title: 'Mashramani',
        text: 'Parade bands mark Republic Day with elaborate costumes and mobile sound systems.',
      },
      {
        title: 'Phagwah',
        text: 'Participants exchange coloured powder and water during the spring festival.',
      },
      {
        title: 'Christmas morning',
        text: 'Pepperpot with homemade bread is a festive breakfast in many homes.',
      },
      {
        title: 'Village life',
        text: 'Indigenous village councils make decisions about communal land and local services.',
      },
      {
        title: 'Cricket',
        text: 'Community grounds host informal games as well as organised competitions.',
      },
    ],
    source: {
      name: 'Cultural background · Guyana',
      url: 'https://en.wikipedia.org/wiki/Guyana#Culture',
    },
  },
};
