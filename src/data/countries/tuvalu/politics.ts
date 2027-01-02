import type { Politics } from '../../types';
import photo0 from '../jamaica/portraits/charles-iii.jpg';
import photo1 from './portraits/feleti-teo.jpg';

export const politics: Politics = {
  system: 'Parliamentary constitutional monarchy',
  systemDefinition:
    'Members elected without formal parties choose a prime minister. The governor-general represents the monarch.',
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
    name: 'Feleti Teo',
    since: '2024',
    bio: 'Teo trained as a lawyer and previously led the Western and Central Pacific Fisheries Commission.',
    wiki: 'https://en.wikipedia.org/wiki/Feleti_Teo',
    portrait: photo1,
    portraitCredit: '總統府, CC BY 2.0',
    party: 'Independent',
  },
  parliament: {
    name: 'Parliament of Tuvalu',
    seats: 16,
    lastElection: '2024-01-26',
    nextElection: 'Date unconfirmed',
    source: {
      name: 'Legislative results · Tuvalu',
      url: 'https://data.ipu.org/parliament/TV/TV-LC01/election/TV-LC01-E20240126/',
    },
    parties: [
      {
        short: 'N',
        name: 'Nonpartisan members',
        seats: 16,
        color: '#924838',
        spectrum: 0,
        ideology: 'Members compete as individuals rather than on formal party lists.',
        inGovernment: false,
      },
    ],
    composition: 'nonpartisan',
  },
  power: {
    holders: [
      {
        name: 'King',
        role: 'Head of state',
        detail:
          'Members elected without formal parties choose a prime minister. The governor-general represents the monarch.',
      },
      {
        name: 'Temukisa Auina Penehuro Hauma',
        role: 'Governor-General',
        detail: 'Represents the monarch and carries out constitutional duties on the advice of ministers.',
      },
      {
        name: 'Prime Minister',
        role: 'Head of government',
        detail: 'Leads the executive and coordinates the work of ministers.',
      },
      {
        name: 'Parliament of Tuvalu',
        role: 'Legislature',
        detail: 'Members were elected as independents in January 2024.',
      },
      {
        name: 'Court of Appeal',
        role: 'Judiciary',
        detail: 'Hears appeals and interprets the law within its jurisdiction.',
      },
    ],
    source: {
      name: 'Government · Tuvalu',
      url: 'https://en.wikipedia.org/wiki/Politics_of_Tuvalu',
    },
  },
  ideas: [
    {
      title: 'Sovereignty',
      text: 'Tuvalu advocates continued statehood and maritime rights despite rising seas.',
    },
    {
      title: 'Mobility',
      text: 'The Falepili Union with Australia provides a route for Tuvaluans to live and work there.',
    },
    {
      title: 'Land reclamation',
      text: 'Raised coastal land can provide space for housing and public infrastructure.',
    },
    {
      title: 'Executive authority',
      text: 'Members elected without formal parties choose a prime minister. The governor-general represents the monarch.',
    },
    {
      title: 'Representation',
      text: 'Members were elected as independents in January 2024.',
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
      status: 'unverified',
      summary: 'The current rules on gender self-identification have not been verified.',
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
      status: 'banned',
      summary: 'The Dangerous Drugs Act prohibits possession of cannabis except as authorised.',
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
      status: 'banned',
      summary: 'Capital punishment has been abolished for all crimes.',
      confidence: 'estimate',
    },
  ],
  lawSources: [
    {
      name: 'World Factbook · Tuvalu',
      url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/australia-oceania/tv.json',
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
      name: 'Tuvalu · Abortion',
      url: 'https://abortion-policies.srhr.org/country/tuvalu/',
    },
    {
      name: 'Tuvalu · Drug possession',
      url: 'https://www.tuvalu-legislation.tv/cms/images/LEGISLATION/PRINCIPAL/1948/1948-0006/1948-0006.pdf',
    },
  ],
};
