import type { Politics } from '../../types';
import photo0 from './portraits/mohamed-muizzu.jpg';

export const politics: Politics = {
  system: 'Presidential republic',
  systemDefinition: 'Voters elect a president separately from the Majlis. The president leads the cabinet.',
  headOfState: {
    title: 'President',
    name: 'Mohamed Muizzu',
    since: '2023',
    bio: 'A civil engineer, he served as housing minister. He was mayor of Malé before winning the presidential runoff in 2023.',
    portrait: photo0,
    portraitCredit: "The President's Office, Maldives, CC BY 4.0",
    wiki: 'https://en.wikipedia.org/wiki/Mohamed_Muizzu',
  },
  headOfGovernment: {
    title: 'President',
    name: 'Mohamed Muizzu',
    since: '2023',
    bio: 'A civil engineer, he served as housing minister. He was mayor of Malé before winning the presidential runoff in 2023.',
    portrait: photo0,
    portraitCredit: "The President's Office, Maldives, CC BY 4.0",
    wiki: 'https://en.wikipedia.org/wiki/Mohamed_Muizzu',
    party: 'People’s National Congress',
  },
  parliament: {
    name: 'People’s Majlis · 2024 election',
    seats: 93,
    lastElection: 'April 2024',
    nextElection: '2029 expected',
    source: {
      name: 'Legislature · 2024 Maldivian parliamentary election',
      url: 'https://en.wikipedia.org/wiki/2024_Maldivian_parliamentary_election',
    },
    parties: [
      {
        short: 'PNC',
        name: 'People’s National Congress',
        seats: 66,
        ideology: 'Conservative, national sovereignty',
        spectrum: 1,
        inGovernment: true,
        color: '#924838',
      },
      {
        short: 'MDP',
        name: 'Maldivian Democratic Party',
        seats: 12,
        ideology: 'Democratic reform',
        spectrum: 0,
        inGovernment: false,
        color: '#355f85',
      },
      {
        short: 'Ind',
        name: 'Independents',
        seats: 11,
        ideology: 'Unaffiliated members at the election',
        spectrum: 0,
        inGovernment: false,
        color: '#589065',
      },
      {
        short: 'MDA',
        name: 'Maldives Development Alliance',
        seats: 2,
        ideology: 'Development and enterprise',
        spectrum: 0,
        inGovernment: false,
        color: '#b58133',
      },
      {
        short: 'JP',
        name: 'Jumhooree Party',
        seats: 1,
        ideology: 'Republicanism',
        spectrum: 0,
        inGovernment: false,
        color: '#865971',
      },
      {
        short: 'MNP',
        name: 'Maldives National Party',
        seats: 1,
        ideology: 'National interest',
        spectrum: 0,
        inGovernment: false,
        color: '#619998',
      },
    ],
  },
  power: {
    holders: [
      {
        name: 'President',
        role: 'Head of state',
        detail: 'Voters elect a president separately from the Majlis. The president leads the cabinet.',
      },
      {
        name: 'People’s Majlis · 2024 election',
        role: 'Legislature',
        detail: 'The elected chamber debates legislation and scrutinises government spending.',
      },
      {
        name: 'Elections Commission',
        role: 'Institutional role',
        detail: 'Administers elections and oversees political parties.',
      },
      {
        name: 'Supreme Court',
        role: 'Judiciary',
        detail: 'Hears appeals from the lower courts.',
      },
    ],
    source: {
      name: 'CIA World Factbook · Maldives',
      url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/south-asia/mv.json',
    },
  },
  ideas: [
    {
      title: 'Debt',
      text: 'Infrastructure borrowing creates a need for foreign currency.',
    },
    {
      title: 'Housing',
      text: 'Reclamation expands the capital but affects reefs.',
    },
    {
      title: 'Foreign policy',
      text: 'Relations with India and China influence project financing.',
    },
    {
      title: 'Tourism',
      text: 'Guesthouses spread earnings beyond resort islands.',
    },
    {
      title: 'Transport',
      text: 'Ferry schedules shape access to schools and hospitals.',
    },
  ],
  laws: [
    {
      topic: 'Same-sex marriage',
      status: 'banned',
      summary: 'Domestic law does not provide for marriage between two people of the same sex.',
      confidence: 'estimate',
    },
    {
      topic: 'Abortion',
      status: 'restricted',
      summary: 'Strict conditions apply, including medical authorisation.',
      confidence: 'estimate',
    },
    {
      topic: "Women's rights",
      status: 'legal',
      summary: 'Women can vote and stand for election. This covers political rights only.',
      confidence: 'estimate',
    },
    {
      topic: 'Gender self-identification',
      status: 'banned',
      summary: 'The 2023 human rights report states that the government did not allow changes to gender markers on official documents.',
      source: { name: 'US Department of State Human Rights Report', url: 'https://2021-2025.state.gov/wp-content/uploads/2024/02/528267_MALDIVES-2023-HUMAN-RIGHTS-REPORT.pdf#page=29' },
      confidence: 'estimate',
    },
    {
      topic: 'Assisted dying',
      status: 'banned',
      summary: 'Section 113 of the Penal Code makes aiding or soliciting another person’s suicide an offence.',
      source: { name: 'Penal or criminal code', url: 'https://cjad.nottingham.ac.uk/documents/implementations/pdf/Maldives-penal-code_2014_EN.pdf' },
      confidence: 'estimate',
    },
    {
      topic: 'Drug possession',
      status: 'restricted',
      summary: 'Recreational cannabis possession is prohibited. Medical rules may differ.',
      confidence: 'estimate',
    },
    {
      topic: 'Face coverings',
      status: 'restricted',
      summary: 'Civil servants may wear the niqab under amended rules, with identification tags where needed. Passport photographs require the face to be visible.',
      source: { name: 'The Edition', url: 'https://edition.mv/civil_service/44251' },
      confidence: 'estimate',
    },
    {
      topic: 'Citizenship',
      status: 'restricted',
      summary: 'The Constitution permits citizenship under law but explicitly bars non-Muslims from becoming citizens.',
      source: { name: 'Constitution of Maldives, article 9', url: 'https://nevilex.com/constitution/' },
      confidence: 'estimate',
    },
    {
      topic: 'Family reunification',
      status: 'restricted',
      summary: 'A sponsor must submit a sponsorship declaration before family members travel and apply for dependent visas on arrival.',
      source: { name: 'Maldives Immigration', url: 'https://www.immigration.gov.mv/visa/dependent' },
      confidence: 'estimate',
    },
    {
      topic: 'Death penalty',
      status: 'restricted',
      summary: 'Retained in law, with a longstanding halt to executions.',
      confidence: 'estimate',
    },
  ],
  lawSources: [
    {
      name: 'CIA World Factbook · Maldives',
      url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/south-asia/mv.json',
    },
    {
      name: 'Amnesty International · death penalty status',
      url: 'https://www.amnesty.org/en/wp-content/uploads/2026/05/ACT5007782026ENGLISH.pdf',
    },
    {
      name: 'ILGA World · legal recognition',
      url: 'https://database.ilga.org/',
    },
    {
      name: 'Global Abortion Policies Database',
      url: 'https://abortion-policies.srhr.org/',
    },
    {
      name: 'Cannabis in Maldives',
      url: 'https://en.wikipedia.org/wiki/Cannabis_in_Maldives',
    },
    {
      name: 'World Federation of Right to Die Societies',
      url: 'https://wfrtds.org/world-map/',
    },
  ],
};
