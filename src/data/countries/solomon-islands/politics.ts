import type { Politics } from '../../types';
import photo0 from '../jamaica/portraits/charles-iii.jpg';
import photo1 from './portraits/matthew-wale.jpg';

export const politics: Politics = {
  system: 'Parliamentary constitutional monarchy',
  systemDefinition: 'Members of parliament elect the prime minister. A governor-general represents the monarch.',
  headOfState: {
    title: 'King',
    name: 'Charles III',
    since: '2022',
    bio: 'Charles served as Prince of Wales from 1958 until his accession in 2022 and trained in the Royal Navy.',
    wiki: 'https://en.wikipedia.org/wiki/Charles_III',
    portrait: photo0,
    portraitCredit: 'White House, Public domain',
  },
  headOfGovernment: {
    title: 'Prime Minister',
    name: 'Matthew Wale',
    since: '2026',
    bio: 'Wale represented Aoke/Langalanga in parliament and served as opposition leader before becoming prime minister.',
    wiki: 'https://en.wikipedia.org/wiki/Matthew_Wale',
    portrait: photo1,
    portraitCredit: 'Cabinet Public Relations Office of the Cabinet Secretariat, CC BY 4.0',
    party: 'Solomon Islands Democratic Party',
  },
  parliament: {
    name: 'National Parliament',
    seats: 50,
    lastElection: '2024-04-17',
    nextElection: 'Date unconfirmed',
    source: {
      name: 'Legislative results · Solomon Islands',
      url: 'https://data.ipu.org/parliament/SB/SB-LC01/election/SB-LC01-E20240407',
    },
    parties: [
      {
        short: 'OURP',
        name: 'Ownership, Unity and Responsibility (OUR Party)',
        seats: 15,
        color: '#924838',
        spectrum: 0,
        ideology: 'Ownership, Unity and Responsibility (OUR Party) held 15 of 50 seats in the reported result.',
        inGovernment: false,
      },
      {
        short: 'SIDP',
        name: 'Solomon Islands Democratic Party (SIDP)',
        seats: 11,
        color: '#355f85',
        spectrum: 0,
        ideology:
          'Founded in 2005, the party has advocated governance reform and held seats in the Solomon Islands parliament.',
        inGovernment: false,
      },
      {
        short: 'UP',
        name: 'Solomon Islands United Party (UP)',
        seats: 6,
        color: '#589065',
        spectrum: 0,
        ideology: 'Solomon Islands United Party (UP) held 6 of 50 seats in the reported result.',
        inGovernment: false,
      },
      {
        short: 'SIPFP',
        name: 'Solomon Islands People First Party (SIPFP)',
        seats: 3,
        color: '#b58133',
        spectrum: 0,
        ideology: 'Solomon Islands People First Party (SIPFP) held 3 of 50 seats in the reported result.',
        inGovernment: false,
      },
      {
        short: 'DAP',
        name: 'Democratic Alliance Party (DAP)',
        seats: 1,
        color: '#865971',
        spectrum: 0,
        ideology: 'Democratic Alliance Party (DAP) held 1 of 50 seats in the reported result.',
        inGovernment: false,
      },
      {
        short: 'SIKP',
        name: 'Solomon Islands Kandere Party (SIKP)',
        seats: 1,
        color: '#619998',
        spectrum: 0,
        ideology: 'Solomon Islands Kandere Party (SIKP) held 1 of 50 seats in the reported result.',
        inGovernment: false,
      },
      {
        short: 'SIPRA',
        name: 'Solomon Islands Party for Rural Advancement (SIPRA)',
        seats: 1,
        color: '#75624d',
        spectrum: 0,
        ideology: 'The party was founded in 2005 by former prime minister Manasseh Sogavare.',
        inGovernment: false,
      },
      {
        short: 'U4C',
        name: 'UMI for Change (U4C)',
        seats: 1,
        color: '#938f84',
        spectrum: 0,
        ideology: 'The party emerged under the leadership of Manasseh Sogavare in 2024.',
        inGovernment: false,
      },
      {
        short: 'Independents',
        name: 'Independents',
        seats: 11,
        color: '#a96642',
        spectrum: 0,
        ideology: 'Independents held 11 of 50 seats in the reported result.',
        inGovernment: false,
      },
    ],
  },
  power: {
    holders: [
      {
        name: 'King',
        role: 'Head of state',
        detail: 'Members of parliament elect the prime minister. A governor-general represents the monarch.',
      },
      {
        name: 'David Tiva Kapu',
        role: 'Governor-General',
        detail: 'Represents the monarch and carries out constitutional duties on the advice of ministers.',
      },
      {
        name: 'Prime Minister',
        role: 'Head of government',
        detail: 'Leads the executive and coordinates the work of ministers.',
      },
      {
        name: 'National Parliament',
        role: 'Legislature',
        detail:
          'The parliamentary election took place in April 2024. Members elected Matthew Wale prime minister in May 2026.',
      },
      {
        name: 'Court of Appeal',
        role: 'Judiciary',
        detail: 'Hears appeals and interprets the law within its jurisdiction.',
      },
    ],
    source: {
      name: 'Government · Solomon Islands',
      url: 'https://en.wikipedia.org/wiki/Politics_of_Solomon_Islands',
    },
  },
  ideas: [
    {
      title: 'Provincial power',
      text: 'Communities debate how much authority and revenue should remain with the provinces.',
    },
    {
      title: 'Forests',
      text: 'Logging generates exports while raising concerns about soil and water quality.',
    },
    {
      title: 'Security partnerships',
      text: 'International policing and security agreements draw close parliamentary attention.',
    },
    {
      title: 'Executive authority',
      text: 'Members of parliament elect the prime minister. A governor-general represents the monarch.',
    },
    {
      title: 'Representation',
      text: 'The parliamentary election took place in April 2024. Members elected Matthew Wale prime minister in May 2026.',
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
      summary: 'The WHO policy database records lawful grounds including saving the woman’s life.',
      confidence: 'estimate',
    },
    {
      topic: "Women's rights",
      status: 'legal',
      summary: 'Women have the right to vote in legislative elections. This entry covers voting rights only.',
      confidence: 'estimate',
    },
    {
      topic: 'Gender self-identification',
      status: 'restricted',
      summary:
        'The US State Department’s 2023 human rights report records no legal procedure for changing gender markers on official documents.',
      confidence: 'estimate',
    },
    {
      topic: 'Assisted dying',
      status: 'banned',
      summary: 'Section 219 of the Penal Code makes aiding, abetting, counselling or procuring another person’s suicide or attempt a felony.',
      source: { name: 'Penal or criminal code', url: 'https://derechos.org/intlaw/doc/slb1.html' },
      confidence: 'estimate',
    },
    {
      topic: 'Drug possession',
      status: 'banned',
      summary: 'The Dangerous Drugs Act prohibits unauthorised possession of scheduled dangerous drugs.',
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
      status: 'restricted',
      summary: 'The Factbook reports a naturalisation residence requirement of 7 years. Additional conditions apply.',
      confidence: 'estimate',
    },
    {
      topic: 'Family reunification',
      status: 'restricted',
      summary: 'Spouses and children of long-term visa holders may obtain dependent visas to enter and stay; separate family visas exist for citizens\' relatives.',
      source: { name: 'Solomon Islands Government', url: 'https://commerce.gov.sb/long-term-visa-2/' },
      confidence: 'estimate',
    },
    {
      topic: 'Death penalty',
      status: 'banned',
      summary: 'Capital punishment has been abolished for all crimes.',
      confidence: 'estimate',
    },
  ],
  lawSources: [
    {
      name: 'World Factbook · Solomon Islands',
      url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/australia-oceania/bp.json',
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
      name: 'Solomon Islands · Abortion',
      url: 'https://abortion-policies.srhr.org/country/solomon-islands/',
    },
    {
      name: 'Solomon Islands · Gender self-identification',
      url: 'https://2021-2025.state.gov/reports/2023-country-reports-on-human-rights-practices/solomon-islands/',
    },
    {
      name: 'Solomon Islands · Drug possession',
      url: 'https://attorneygenerals.gov.sb/wp-content/uploads/dlm_uploads/2024/09/Dangerous-Drugs-Act-Cap.-98v2_as-at-011009.pdf',
    },
  ],
};
