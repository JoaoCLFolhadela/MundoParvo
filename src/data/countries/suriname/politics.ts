import type { Politics } from '../../types';
import photo0 from './portraits/jennifer-geerlings-simons.jpg';

export const politics: Politics = {
  system: 'Parliamentary election of an executive president',
  systemDefinition:
    'The National Assembly chooses a president by a two-thirds vote. A larger electoral body can break a deadlock.',
  headOfState: {
    title: 'President',
    name: 'Jennifer Geerlings-Simons',
    since: '2025',
    bio: 'A physician and former speaker of the National Assembly, she led the National Democratic Party. She became the first woman to hold the presidency in 2025.',
    portrait: photo0,
    portraitCredit: 'Lula Oficial, CC BY-SA 4.0',
    wiki: 'https://en.wikipedia.org/wiki/Jennifer_Geerlings-Simons',
  },
  headOfGovernment: {
    title: 'President',
    name: 'Jennifer Geerlings-Simons',
    since: '2025',
    bio: 'A physician and former speaker of the National Assembly, she led the National Democratic Party. She became the first woman to hold the presidency in 2025.',
    portrait: photo0,
    portraitCredit: 'Lula Oficial, CC BY-SA 4.0',
    wiki: 'https://en.wikipedia.org/wiki/Jennifer_Geerlings-Simons',
    party: 'National Democratic Party',
  },
  parliament: {
    name: 'National Assembly · 2025 election',
    seats: 51,
    lastElection: 'May 2025',
    nextElection: '2030 expected',
    source: {
      name: 'Legislature · 2025 Surinamese general election',
      url: 'https://en.wikipedia.org/wiki/2025_Surinamese_general_election',
    },
    parties: [
      {
        short: 'NDP',
        name: 'National Democratic Party',
        seats: 18,
        ideology: 'National development',
        spectrum: 0,
        inGovernment: true,
        color: '#924838',
      },
      {
        short: 'VHP',
        name: 'Progressive Reform Party',
        seats: 17,
        ideology: 'Social liberalism',
        spectrum: 0,
        inGovernment: false,
        color: '#355f85',
      },
      {
        short: 'ABOP',
        name: 'General Liberation and Development Party',
        seats: 6,
        ideology: 'Interior communities',
        spectrum: 0,
        inGovernment: true,
        color: '#589065',
      },
      {
        short: 'NPS',
        name: 'National Party of Suriname',
        seats: 6,
        ideology: 'Social democracy',
        spectrum: -1,
        inGovernment: true,
        color: '#b58133',
      },
      {
        short: 'PL',
        name: 'Pertjajah Luhur',
        seats: 2,
        ideology: 'Javanese community representation',
        spectrum: 0,
        inGovernment: true,
        color: '#865971',
      },
      {
        short: 'A20',
        name: 'Alternative 2020',
        seats: 1,
        ideology: 'Institutional reform',
        spectrum: 0,
        inGovernment: true,
        color: '#619998',
      },
      {
        short: 'BEP',
        name: 'Brotherhood and Unity in Politics',
        seats: 1,
        ideology: 'Regional representation',
        spectrum: 0,
        inGovernment: true,
        color: '#75624d',
      },
    ],
  },
  power: {
    holders: [
      {
        name: 'President',
        role: 'Head of state',
        detail:
          'The National Assembly chooses a president by a two-thirds vote. A larger electoral body can break a deadlock.',
      },
      {
        name: 'National Assembly · 2025 election',
        role: 'Legislature',
        detail: 'The elected chamber debates legislation and scrutinises government spending.',
      },
      {
        name: 'Vice President',
        role: 'Institutional role',
        detail: 'Chairs meetings of the Council of Ministers.',
      },
      {
        name: 'High Court of Justice',
        role: 'Judiciary',
        detail: 'Hears appeals from the lower courts.',
      },
    ],
    source: {
      name: 'CIA World Factbook · Suriname',
      url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/south-america/ns.json',
    },
  },
  ideas: [
    {
      title: 'Oil',
      text: 'Future offshore income raises questions about saving and spending.',
    },
    {
      title: 'Currency',
      text: 'Inflation erodes wages and pensions.',
    },
    {
      title: 'Mining',
      text: 'Mercury use threatens river communities.',
    },
    {
      title: 'Land rights',
      text: 'Indigenous and Maroon communities seek recognition of customary territories.',
    },
    {
      title: 'Power',
      text: 'Electricity subsidies weigh on the national budget.',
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
      status: 'banned',
      summary: 'The penal code criminalises abortion.',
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
      status: 'banned',
      summary: 'Article 354 of the Penal Code criminalises inciting or assisting suicide, according to the National Assembly chair.',
      source: { name: 'Jamaica Gleaner', url: 'https://jamaica-gleaner.com/article/world-news/20260819/assembly-speaker-suriname-wants-legislation-deal-suicide' },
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
      status: 'restricted',
      summary: 'A co-permanent residence permit is available to immigrants whose spouse is Surinamese or holds permanent residence.',
      source: { name: 'IOM Guide for Immigrants in Suriname', url: 'https://gov.sr/wp-content/uploads/2025/07/IOM_GuideForImmigrants_A4_48p_v3_2025_03_P-web2.pdf' },
      confidence: 'estimate',
    },
    {
      topic: 'Death penalty',
      status: 'banned',
      summary: 'Abolished for all crimes.',
      confidence: 'estimate',
    },
  ],
  lawSources: [
    {
      name: 'CIA World Factbook · Suriname',
      url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/south-america/ns.json',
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
      name: 'Cannabis in Suriname',
      url: 'https://en.wikipedia.org/wiki/Cannabis_in_Suriname',
    },
    {
      name: 'World Federation of Right to Die Societies',
      url: 'https://wfrtds.org/world-map/',
    },
  ],
};
