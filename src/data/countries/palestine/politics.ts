import type { Politics } from '../../types';
import photo0 from './portraits/mahmoud-abbas.jpg';
import photo1 from './portraits/mohammad-mustafa.jpg';

export const politics: Politics = {
  system: 'Semi-presidential republic under provisional government',
  systemDefinition:
    'The president appoints a prime minister. The Palestinian Authority exercises limited powers in parts of the West Bank.',
  headOfState: {
    title: 'President',
    name: 'Mahmoud Abbas',
    since: '2005',
    bio: 'Abbas helped found Fatah and served as the Palestinian Authority’s first prime minister in 2003.',
    wiki: 'https://en.wikipedia.org/wiki/Mahmoud_Abbas',
    portrait: photo0,
    portraitCredit: 'kremlin.ru, CC BY 4.0',
  },
  headOfGovernment: {
    title: 'Prime Minister',
    name: 'Mohammad Mustafa',
    since: '2024',
    bio: 'Mustafa worked at the World Bank and served as deputy prime minister for economic affairs before becoming prime minister.',
    wiki: 'https://en.wikipedia.org/wiki/Mohammad_Mustafa',
    portrait: photo1,
    portraitCredit: 'European Communities/Photo: Jennifer Jacquemart, CC BY 4.0',
    party: 'Independent',
  },
  parliament: {
    name: 'Palestinian Legislative Council (2006 result, council dissolved)',
    seats: 132,
    lastElection: '2006-01-25',
    nextElection: 'Date unconfirmed',
    source: {
      name: 'Legislative results · Palestine',
      url: 'https://electionguide.org/elections/id/1433/',
    },
    parties: [
      {
        short: 'Change and Reform',
        name: 'Change and Reform',
        seats: 74,
        color: '#924838',
        spectrum: 0,
        ideology: 'Change and Reform held 74 of 132 seats in the reported result.',
        inGovernment: false,
      },
      {
        short: 'Fatah',
        name: 'Fatah',
        seats: 45,
        color: '#355f85',
        spectrum: -1,
        ideology:
          'Fatah is a Palestinian nationalist movement that became the dominant faction of the Palestine Liberation Organization.',
        inGovernment: false,
      },
      {
        short: 'O',
        name: 'Other lists and independents',
        seats: 13,
        color: '#589065',
        spectrum: 0,
        ideology: 'Other lists and independents held 13 of 132 seats in the reported result.',
        inGovernment: false,
      },
    ],
    composition: 'complete',
  },
  power: {
    holders: [
      {
        name: 'President',
        role: 'Head of state',
        detail:
          'The president appoints a prime minister. The Palestinian Authority exercises limited powers in parts of the West Bank.',
      },
      {
        name: 'Prime Minister',
        role: 'Head of government',
        detail: 'Leads the executive and coordinates the work of ministers.',
      },
      {
        name: 'Palestinian Legislative Council (2006 result, council dissolved)',
        role: 'Legislature',
        detail: 'Change and Reform won 74 seats and Fatah 45 in the last legislative election.',
      },
      {
        name: 'High Constitutional Court',
        role: 'Judiciary',
        detail: 'Reviews constitutional questions.',
      },
    ],
    source: {
      name: 'Government · Palestine',
      url: 'https://en.wikipedia.org/wiki/Politics_of_Palestine',
    },
  },
  ideas: [
    {
      title: 'Statehood',
      text: 'Palestinian claims to statehood include the West Bank, East Jerusalem and Gaza.',
    },
    {
      title: 'Divided authority',
      text: 'The Palestinian Authority has limited powers in parts of the West Bank. Gaza has had a separate political trajectory since 2007.',
    },
    {
      title: 'Civilian needs',
      text: 'War and displacement have disrupted housing, health care, food supplies and education in Gaza.',
    },
    {
      title: 'Executive authority',
      text: 'The president appoints a prime minister. The Palestinian Authority exercises limited powers in parts of the West Bank.',
    },
    {
      title: 'Representation',
      text: 'Change and Reform won 74 seats and Fatah 45 in the last legislative election.',
    },
  ],
  laws: [
    {
      topic: 'Same-sex marriage',
      status: 'banned',
      summary: 'Domestic marriage law does not provide for same-sex couples.',
      confidence: 'estimate',
    },
    {
      topic: 'Abortion',
      status: 'restricted',
      summary:
        'Public Health Law requires two specialists and written consent for an abortion to save the woman’s life. Different penal codes apply in the West Bank and Gaza.',
      confidence: 'estimate',
    },
    {
      topic: "Women's rights",
      status: 'unverified',
      summary: "The current rules on women's rights have not been verified.",
      confidence: 'estimate',
    },
    {
      topic: 'Gender self-identification',
      status: 'unverified',
      summary: 'The current rules on gender self-identification have not been verified.',
      confidence: 'estimate',
    },
    {
      topic: 'Assisted dying',
      status: 'banned',
      summary:
        'Decree-Law 31 of 2018 prohibits health providers from ending a patient’s life at the patient’s or family’s request.',
      confidence: 'estimate',
    },
    {
      topic: 'Drug possession',
      status: 'banned',
      summary: 'The 2015 drug law penalises unauthorised possession for personal use.',
      confidence: 'estimate',
    },
    {
      topic: 'Face coverings',
      status: 'unverified',
      summary: 'The current rules on face coverings have not been verified.',
      confidence: 'estimate',
    },
    {
      topic: 'Citizenship',
      status: 'unverified',
      summary: 'The current rules on citizenship have not been verified.',
      confidence: 'estimate',
    },
    {
      topic: 'Family reunification',
      status: 'unverified',
      summary: 'The current rules on family reunification have not been verified.',
      confidence: 'estimate',
    },
    {
      topic: 'Death penalty',
      status: 'legal',
      summary: 'Capital punishment remains in law. This does not indicate how often it is used.',
      confidence: 'estimate',
    },
  ],
  lawSources: [
    {
      name: 'World Factbook · West Bank',
      url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/middle-east/we.json',
    },
    {
      name: 'Wikipedia',
      url: 'https://en.wikipedia.org/wiki/Same-sex_marriage',
    },
    {
      name: 'Wikipedia',
      url: 'https://en.wikipedia.org/wiki/Capital_punishment_by_country',
    },
    {
      name: 'Palestine · Abortion',
      url: 'https://hbto.euclid.int/country/?c=ps',
    },
    {
      name: 'Palestine · Assisted dying',
      url: 'https://hbto.euclid.int/country/?c=ps',
    },
    {
      name: 'Palestine · Drug possession',
      url: 'https://sherloc.unodc.org/cld/fr/legislation/pse/_18_2015_/_20-36/drug_offences_law_of_2015.html',
    },
  ],
};
