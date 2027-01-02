import type { Politics } from '../../types';
import photo0 from '../jamaica/portraits/charles-iii.jpg';
import photo1 from './portraits/james-marape.jpg';

export const politics: Politics = {
  system: 'Parliamentary constitutional monarchy',
  systemDefinition: 'Parliament chooses the prime minister. A governor-general represents the monarch.',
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
    name: 'James Marape',
    since: '2019',
    bio: 'Marape served as Papua New Guinea’s education minister and finance minister before becoming prime minister.',
    wiki: 'https://en.wikipedia.org/wiki/James_Marape',
    portrait: photo1,
    portraitCredit: 'U.S. Secretary of Defense, CC BY 2.0',
    party: 'Pangu Party',
  },
  parliament: {
    name: 'National Parliament',
    seats: 118,
    lastElection: '2022-07-04',
    nextElection: 'Date unconfirmed',
    source: {
      name: 'Legislative results · Papua New Guinea',
      url: 'https://data.ipu.org/parliament/PG/PG-LC01/election/PG-LC01-E20220704/',
    },
    parties: [
      {
        short: 'PANGU',
        name: 'Papua & Niugini Union Pati (PANGU)',
        seats: 39,
        color: '#924838',
        spectrum: 0,
        ideology:
          'Founded in 1967, Pangu Pati was an important force in the movement for Papua New Guinea’s independence.',
        inGovernment: false,
      },
      {
        short: 'PNC',
        name: "People's National Congress Party (PNC)",
        seats: 15,
        color: '#355f85',
        spectrum: 0,
        ideology:
          'Founded by Peter O’Neill, the party has been a major vehicle for his parliamentary political career.',
        inGovernment: false,
      },
      {
        short: 'URP',
        name: 'United Resource Party (URP)',
        seats: 11,
        color: '#589065',
        spectrum: 0,
        ideology:
          'The party was founded by former prime minister Paias Wingti and has participated in governing coalitions.',
        inGovernment: false,
      },
      {
        short: 'Others',
        name: 'Others',
        seats: 40,
        color: '#b58133',
        spectrum: 0,
        ideology: 'Others held 40 of 118 seats in the reported result.',
        inGovernment: false,
      },
      {
        short: 'Independents',
        name: 'Independents',
        seats: 10,
        color: '#865971',
        spectrum: 0,
        ideology: 'Independents held 10 of 118 seats in the reported result.',
        inGovernment: false,
      },
    ],
  },
  power: {
    holders: [
      {
        name: 'King',
        role: 'Head of state',
        detail: 'Parliament chooses the prime minister. A governor-general represents the monarch.',
      },
      {
        name: 'Bob Dadae',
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
        detail: 'Pangu Party emerged as the largest party.',
      },
      {
        name: 'Supreme Court',
        role: 'Judiciary',
        detail: 'Hears appeals and interprets the law within its jurisdiction.',
      },
    ],
    source: {
      name: 'Government · Papua New Guinea',
      url: 'https://en.wikipedia.org/wiki/Politics_of_Papua_New_Guinea',
    },
  },
  ideas: [
    {
      title: 'Bougainville',
      text: 'The 2019 referendum backed independence. The political settlement requires further negotiations.',
    },
    {
      title: 'Customary land',
      text: 'Clan ownership shapes negotiations over mining and infrastructure.',
    },
    {
      title: 'Provincial services',
      text: 'Mountain barriers raise the cost of reaching remote communities.',
    },
    {
      title: 'Executive authority',
      text: 'Parliament chooses the prime minister. A governor-general represents the monarch.',
    },
    {
      title: 'Representation',
      text: 'Pangu Party emerged as the largest party.',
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
      summary: 'Section 310 of the Criminal Code makes aiding another person’s suicide a criminal offence.',
      source: { name: 'Penal or criminal code', url: 'https://transparencypng.org.pg/wp-content/uploads/2022/10/Criminal-Code-Act-1974.pdf' },
      confidence: 'estimate',
    },
    {
      topic: 'Drug possession',
      status: 'banned',
      summary: 'The Dangerous Drugs Act prohibits unauthorised possession of listed drugs, including cannabis.',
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
      summary: 'The Factbook reports a naturalisation residence requirement of 8 years. Additional conditions apply.',
      confidence: 'estimate',
    },
    {
      topic: 'Family reunification',
      status: 'restricted',
      summary: 'Visa holders\' spouses and dependent children may apply for permission to live with the principal visa holder.',
      source: { name: 'Papua New Guinea Immigration and Citizenship Services Authority', url: 'https://icsa.gov.pg/visas/family-and-dependants' },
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
      name: 'World Factbook · Papua New Guinea',
      url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/east-n-southeast-asia/pp.json',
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
      name: 'Papua New Guinea · Abortion',
      url: 'https://abortion-policies.srhr.org/country/papua-new-guinea/',
    },
    {
      name: 'Papua New Guinea · Gender self-identification',
      url: 'https://2021-2025.state.gov/reports/2023-country-reports-on-human-rights-practices/papua-new-guinea/',
    },
    {
      name: 'Papua New Guinea · Drug possession',
      url: 'https://customs.gov.pg/border/drugs',
    },
  ],
};
