import type { Politics } from '../../types';
import photo0 from './portraits/faustin-archange-touadera.jpg';
import photo1 from './portraits/felix-moloua.jpg';

export const politics: Politics = {
  system: 'Presidential republic',
  systemDefinition:
    'The president appoints a prime minister and holds the leading executive role under the 2023 constitution.',
  headOfState: {
    title: 'President',
    name: 'Faustin-Archange Touadéra',
    since: '2016',
    bio: 'Touadéra taught mathematics and served as prime minister from 2008 to 2013.',
    wiki: 'https://en.wikipedia.org/wiki/Faustin-Archange_Touad%C3%A9ra',
    portrait: photo0,
    portraitCredit: 'Christophe Licoppe / European Communities, 2025 / EC - Audiovisual Service, CC BY 4.0',
  },
  headOfGovernment: {
    title: 'Prime Minister',
    name: 'Félix Moloua',
    since: '2022',
    bio: 'Moloua worked as a mathematician and held the planning and economy portfolio before becoming prime minister.',
    wiki: 'https://en.wikipedia.org/wiki/F%C3%A9lix_Moloua',
    portrait: photo1,
    portraitCredit: 'U.S. Embassy Bangui, Public domain',
    party: 'Independent',
  },
  parliament: {
    name: 'National Assembly (partial results)',
    seats: 144,
    lastElection: '2025-12-28 / 2026-04-26',
    nextElection: 'Date unconfirmed',
    source: {
      name: 'Legislative results · Central African Republic',
      url: 'https://data.ipu.org/parliament/cf/CF-LC01/election/CF-LC01-E20251228',
    },
    parties: [
      {
        short: 'MCU',
        name: 'United Hearts Movement (MCU)',
        seats: 111,
        color: '#924838',
        spectrum: 0,
        ideology:
          'President Faustin-Archange Touadéra’s party was established in 2018 to support his political programme.',
        inGovernment: true,
      },
      {
        short: 'MCA',
        name: 'National Movement of Independents (MOUNI) - Central Africa First Movement (MCA)',
        seats: 7,
        color: '#355f85',
        spectrum: 0,
        ideology:
          'National Movement of Independents (MOUNI) - Central Africa First Movement (MCA) held 7 of 144 seats in the reported result.',
        inGovernment: false,
      },
      {
        short: 'KELEMBAS-KPS',
        name: 'KELEMBAS-KPS',
        seats: 5,
        color: '#589065',
        spectrum: 0,
        ideology: 'KELEMBAS-KPS held 5 of 144 seats in the reported result.',
        inGovernment: false,
      },
      {
        short: 'EMERGENCE',
        name: 'EMERGENCE',
        seats: 5,
        color: '#b58133',
        spectrum: 0,
        ideology: 'EMERGENCE held 5 of 144 seats in the reported result.',
        inGovernment: false,
      },
      {
        short: 'BMI',
        name: 'BEKOU (URCA, MLPC and Independents)',
        seats: 5,
        color: '#865971',
        spectrum: 0,
        ideology: 'BEKOU (URCA, MLPC and Independents) held 5 of 144 seats in the reported result.',
        inGovernment: false,
      },
      {
        short: 'Independents',
        name: 'Independents',
        seats: 6,
        color: '#619998',
        spectrum: 0,
        ideology: 'Independents held 6 of 144 seats in the reported result.',
        inGovernment: false,
      },
    ],
  },
  power: {
    holders: [
      {
        name: 'President',
        role: 'Head of state',
        detail:
          'The president appoints a prime minister and holds the leading executive role under the 2023 constitution.',
      },
      {
        name: 'Prime Minister',
        role: 'Head of government',
        detail: 'Leads the executive and coordinates the work of ministers.',
      },
      {
        name: 'National Assembly (partial results)',
        role: 'Legislature',
        detail: 'Elections took place alongside the presidential poll, with later runoffs.',
      },
      {
        name: 'Supreme Court',
        role: 'Judiciary',
        detail: 'Hears appeals and interprets the law within its jurisdiction.',
      },
    ],
    source: {
      name: 'Government · Central African Republic',
      url: 'https://en.wikipedia.org/wiki/Politics_of_Central_African_Republic',
    },
  },
  ideas: [
    {
      title: 'Security',
      text: 'The state’s reach outside Bangui depends on roads and control of rural districts.',
    },
    {
      title: 'Mining',
      text: 'Diamond exports raise questions about traceability and who receives the proceeds.',
    },
    {
      title: 'Displacement',
      text: 'Returning families need access to housing, land and services.',
    },
    {
      title: 'Executive authority',
      text: 'The president appoints a prime minister and holds the leading executive role under the 2023 constitution.',
    },
    {
      title: 'Representation',
      text: 'Elections took place alongside the presidential poll, with later runoffs.',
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
        'The Penal Code allows abortion for serious danger to the woman’s life, rape or incest, serious fetal malformation, or severe distress of a pregnant minor, subject to medical and time requirements.',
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
      status: 'banned',
      summary: 'Law 01.011 provides penalties for drug offences, including possession.',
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
      summary: 'The Factbook reports a naturalisation residence requirement of 35 years. Additional conditions apply.',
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
      name: 'World Factbook · Central African Republic',
      url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/africa/ct.json',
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
      name: 'Central African Republic · Abortion',
      url: 'https://hbto.euclid.int/country/?c=cf',
    },
    {
      name: 'Central African Republic · Gender self-identification',
      url: 'https://2021-2025.state.gov/reports/2023-country-reports-on-human-rights-practices/central-african-republic/',
    },
    {
      name: 'Central African Republic · Drug possession',
      url: 'https://sherloc.unodc.org/cld/en/legislation/caf/loi_no._01.011_portant_adoption_de_la_loi_harmonisee_relative_au_controle_des_drogues/titre_viii/articles_90_91_100_101_103/loi_01011.html',
    },
  ],
};
