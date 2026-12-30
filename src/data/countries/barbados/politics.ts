import type { Politics } from '../../types';
import photo0 from './portraits/jeffrey-bostic.jpg';
import photo1 from './portraits/mia-mottley.jpg';

export const politics: Politics = {
  system: 'Parliamentary republic',
  systemDefinition: 'Parliament chooses the president. The prime minister commands the confidence of the elected House.',
  headOfState: {
    title: 'President',
    name: 'Jeffrey Bostic',
    since: '2025',
    bio: 'A former army officer, he represented the City of Bridgetown in Parliament. He led the health ministry during the COVID-19 pandemic.',
    portrait: photo0,
    portraitCredit: 'Barbados Today, CC BY 3.0',
    wiki: 'https://en.wikipedia.org/wiki/Jeffrey_Bostic',
  },
  headOfGovernment: {
    title: 'Prime Minister',
    name: 'Mia Mottley',
    since: '2018',
    bio: 'A former attorney general, she became the first woman to lead the government. She led the transition to a republic in 2021.',
    portrait: photo1,
    portraitCredit: 'Foreign, Commonwealth & Development Office, CC BY 4.0',
    wiki: 'https://en.wikipedia.org/wiki/Mia_Mottley',
    party: 'Barbados Labour Party',
  },
  parliament: {
    name: 'House of Assembly · 2026 election',
    seats: 30,
    lastElection: 'February 2026',
    nextElection: '2031 expected',
    source: {
      name: 'Legislature · 2026 Barbadian general election',
      url: 'https://en.wikipedia.org/wiki/2026_Barbadian_general_election',
    },
    parties: [
      {
        short: 'BLP',
        name: 'Barbados Labour Party',
        seats: 30,
        ideology: 'Social democracy',
        spectrum: -1,
        inGovernment: true,
        color: '#924838',
      },
      {
        short: 'DLP',
        name: 'Democratic Labour Party',
        seats: 0,
        ideology: 'Centre-left opposition',
        spectrum: -1,
        inGovernment: false,
        color: '#355f85',
      },
      {
        short: 'FOD',
        name: 'Friends of Democracy',
        seats: 0,
        ideology: 'Parliamentary accountability',
        spectrum: 0,
        inGovernment: false,
        color: '#589065',
      },
      {
        short: 'PCP',
        name: 'People’s Coalition for Progress',
        seats: 0,
        ideology: 'Electoral alternative',
        spectrum: 0,
        inGovernment: false,
        color: '#b58133',
      },
    ],
  },
  power: {
    holders: [
      {
        name: 'President',
        role: 'Head of state',
        detail: 'Parliament chooses the president. The prime minister commands the confidence of the elected House.',
      },
      {
        name: 'Prime Minister',
        role: 'Head of government',
        detail: 'Leads the cabinet and coordinates the work of ministers.',
      },
      {
        name: 'House of Assembly · 2026 election',
        role: 'Legislature',
        detail: 'The elected chamber debates legislation and scrutinises government spending.',
      },
      {
        name: 'Senate',
        role: 'Institutional role',
        detail: 'Appointed senators review bills from the House.',
      },
      {
        name: 'Caribbean Court of Justice',
        role: 'Judiciary',
        detail: 'Hears appeals from the lower courts.',
      },
    ],
    source: {
      name: 'CIA World Factbook · Barbados',
      url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/central-america-n-caribbean/bb.json',
    },
  },
  ideas: [
    {
      title: 'Debt',
      text: 'Storm clauses can delay repayments after a disaster.',
    },
    {
      title: 'Water',
      text: 'Drought puts pressure on aquifers.',
    },
    {
      title: 'Tourism',
      text: 'Beach access matters to residents and hotels.',
    },
    {
      title: 'Housing',
      text: 'Land prices limit options for first-time buyers.',
    },
    {
      title: 'Constitution',
      text: 'The transition to a republic opened questions about checks on executive power.',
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
      summary: 'Medical, fetal and sexual-offence grounds are recognised under statutory conditions.',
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
      status: 'unverified',
      summary: 'No verified procedure for changing legal gender by declaration is recorded here.',
      confidence: 'estimate',
    },
    {
      topic: 'Assisted dying',
      status: 'unverified',
      summary: 'The current legal position on assisted dying needs verification.',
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
      status: 'unverified',
      summary: 'No nationwide rule has been verified for this entry.',
      confidence: 'estimate',
    },
    {
      topic: 'Citizenship',
      status: 'restricted',
      summary: 'The Factbook lists a residence requirement for naturalisation of 5 years. Other conditions apply.',
      confidence: 'estimate',
    },
    {
      topic: 'Family reunification',
      status: 'unverified',
      summary: 'Eligibility by family relationship and residence status has not been verified.',
      confidence: 'estimate',
    },
    {
      topic: 'Death penalty',
      status: 'legal',
      summary: 'Capital punishment remains in law. This classification does not establish recent use.',
      confidence: 'estimate',
    },
  ],
  lawSources: [
    {
      name: 'CIA World Factbook · Barbados',
      url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/central-america-n-caribbean/bb.json',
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
      name: 'Cannabis in Barbados',
      url: 'https://en.wikipedia.org/wiki/Cannabis_in_Barbados',
    },
    {
      name: 'World Federation of Right to Die Societies',
      url: 'https://wfrtds.org/world-map/',
    },
  ],
};
