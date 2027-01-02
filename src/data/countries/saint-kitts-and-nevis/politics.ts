import type { Politics } from '../../types';
import photo0 from '../jamaica/portraits/charles-iii.jpg';
import photo1 from './portraits/terrance-drew.jpg';

export const politics: Politics = {
  system: 'Federal parliamentary constitutional monarchy',
  systemDefinition: 'The federal government is responsible to parliament. Nevis has a separate assembly and premier.',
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
    name: 'Terrance Drew',
    since: '2022',
    bio: 'Drew studied medicine in Cuba and worked as a physician before entering national politics.',
    wiki: 'https://en.wikipedia.org/wiki/Terrance_Drew',
    portrait: photo1,
    portraitCredit: '總統府, CC BY 2.0',
    party: 'Saint Kitts and Nevis Labour Party',
  },
  parliament: {
    name: 'National Assembly (elected seats)',
    seats: 11,
    lastElection: '2022-08-05',
    nextElection: 'Date unconfirmed',
    source: {
      name: 'Legislative results · Saint Kitts and Nevis',
      url: 'https://data.ipu.org/parliament/KN/KN-LC01/election/KN-LC01-E20220805',
    },
    parties: [
      {
        short: 'SKNLP',
        name: 'St. Kitts-Nevis Labour Party (SKNLP)',
        seats: 6,
        color: '#924838',
        spectrum: -1,
        ideology: 'The longstanding labour party was associated with Robert Bradshaw and the independence movement.',
        inGovernment: true,
      },
      {
        short: 'CCM',
        name: "Concerned Citizens' Movement (CCM)",
        seats: 3,
        color: '#355f85',
        spectrum: 0,
        ideology: 'Founded in 1987, the party is based on Nevis and supports greater autonomy for the island.',
        inGovernment: false,
      },
      {
        short: 'PLP',
        name: 'Peoples Labour Party (PLP)',
        seats: 1,
        color: '#589065',
        spectrum: 0,
        ideology: 'Timothy Harris launched the party in 2015 after leaving the St. Kitts-Nevis Labour Party.',
        inGovernment: false,
      },
      {
        short: 'PAM',
        name: "People's Action Movement (PAM)",
        seats: 1,
        color: '#b58133',
        spectrum: 0,
        ideology:
          'Founded in 1965, the party advocates economic development and has historically opposed the Labour Party.',
        inGovernment: false,
      },
    ],
  },
  power: {
    holders: [
      {
        name: 'King',
        role: 'Head of state',
        detail: 'The federal government is responsible to parliament. Nevis has a separate assembly and premier.',
      },
      {
        name: 'Marcella Liburd',
        role: 'Governor-General',
        detail: 'Represents the monarch and carries out constitutional duties on the advice of ministers.',
      },
      {
        name: 'Prime Minister',
        role: 'Head of government',
        detail: 'Leads the executive and coordinates the work of ministers.',
      },
      {
        name: 'National Assembly (elected seats)',
        role: 'Legislature',
        detail: 'Saint Kitts and Nevis Labour Party won 6 elected seats.',
      },
      {
        name: 'Eastern Caribbean Supreme Court',
        role: 'Judiciary',
        detail: 'Hears appeals and interprets the law within its jurisdiction.',
      },
    ],
    source: {
      name: 'Government · Saint Kitts and Nevis',
      url: 'https://en.wikipedia.org/wiki/Politics_of_Saint_Kitts_and_Nevis',
    },
  },
  ideas: [
    {
      title: 'Federalism',
      text: 'Nevis has its own assembly and island administration.',
    },
    {
      title: 'Citizenship investment',
      text: 'The federation raises revenue through an investment route to citizenship.',
    },
    {
      title: 'Economic transition',
      text: 'Tourism and services expanded as commercial sugar production ended.',
    },
    {
      title: 'Executive authority',
      text: 'The federal government is responsible to parliament. Nevis has a separate assembly and premier.',
    },
    {
      title: 'Representation',
      text: 'Saint Kitts and Nevis Labour Party won 6 elected seats.',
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
        'The Offences Against the Person Act criminalises abortion. The Infant Life (Preservation) Act exempts good-faith acts to preserve the woman’s life.',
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
      status: 'unverified',
      summary: 'The current rules on assisted dying have not been verified.',
      confidence: 'estimate',
    },
    {
      topic: 'Drug possession',
      status: 'restricted',
      summary:
        'Small quantities of cannabis are decriminalised and may attract a fixed penalty. Licensed medicinal and religious use have separate rules.',
      confidence: 'estimate',
    },
    {
      topic: 'Face coverings',
      status: 'restricted',
      summary: 'The Small Charges Act penalizes appearing masked or disguised without lawful excuse outside Carnival or Culturama. It also restricts possession of a mask in public without lawful excuse.',
      source: { name: 'Saint Christopher and Nevis Small Charges Act', url: 'https://www.legal.gov.kn/wp-content/uploads/2020/03/Small-Charges-Act-2017-Revised-Laws.pdf' },
      confidence: 'estimate',
    },
    {
      topic: 'Citizenship',
      status: 'restricted',
      summary: 'The Factbook reports a naturalisation residence requirement of 14 years. Additional conditions apply.',
      confidence: 'estimate',
    },
    {
      topic: 'Family reunification',
      status: 'restricted',
      summary: 'Spouses and minor children of work permit holders may apply for permission to become temporary residents under section 6(4) of the Immigration Act.',
      source: { name: 'Saint Kitts and Nevis Immigration Act', url: 'https://lawcommission.gov.kn/wp-content/documents/Revised-Acts-of-St-Kitts-and-Nevis/Revised-Acts-of-St-Kitts-and-Nevis-2020/Ch-06_02-Immigration-Act.pdf' },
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
      name: 'World Factbook · Saint Kitts and Nevis',
      url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/central-america-n-caribbean/sc.json',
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
      name: 'Saint Kitts and Nevis · Abortion',
      url: 'https://hbto.euclid.int/country/?c=kn',
    },
    {
      name: 'Saint Kitts and Nevis · Gender self-identification',
      url: 'https://2021-2025.state.gov/reports/2023-country-reports-on-human-rights-practices/saint-kitts-and-nevis/',
    },
    {
      name: 'Saint Kitts and Nevis · Drug possession',
      url: 'https://mof.gov.kn/wp-content/uploads/2023/03/2024-Budget-Address-Final.pdf',
    },
  ],
};
