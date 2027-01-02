import type { Politics } from '../../types';
import photo0 from './portraits/letsie-iii.jpg';
import photo1 from './portraits/sam-matekane.jpg';

export const politics: Politics = {
  system: 'Constitutional monarchy',
  systemDefinition:
    'The king normally acts on ministerial advice. The premier depends on the confidence of the National Assembly.',
  headOfState: {
    title: 'King',
    name: 'Letsie III',
    since: '1996',
    bio: 'He first reigned from 1990 to 1995. He returned to the throne following the death of his father, Moshoeshoe II.',
    portrait: photo0,
    portraitCredit: '首相官邸ホームページ, CC BY 4.0',
    wiki: 'https://en.wikipedia.org/wiki/Letsie_III',
  },
  headOfGovernment: {
    title: 'Prime Minister',
    name: 'Sam Matekane',
    since: '2022',
    bio: 'A businessman in construction and transport, he founded Revolution for Prosperity. He formed a coalition after the 2022 election.',
    portrait: photo1,
    portraitCredit: 'United States Department of State Africa U.S.-Africa Leaders Summit: Photos and Videos, Public domain',
    wiki: 'https://en.wikipedia.org/wiki/Sam_Matekane',
    party: 'Revolution for Prosperity',
  },
  parliament: {
    name: 'National Assembly · 2022 election',
    seats: 120,
    lastElection: 'October 2022',
    nextElection: '2027 expected',
    source: {
      name: 'Legislature · 2022 Lesotho general election',
      url: 'https://en.wikipedia.org/wiki/2022_Lesotho_general_election',
    },
    parties: [
      {
        short: 'RFP',
        name: 'Revolution for Prosperity',
        seats: 57,
        ideology: 'Business-led development',
        spectrum: 0,
        inGovernment: true,
        color: '#924838',
      },
      {
        short: 'DC',
        name: 'Democratic Congress',
        seats: 29,
        ideology: 'Social democracy',
        spectrum: -1,
        inGovernment: false,
        color: '#355f85',
      },
      {
        short: 'ABC',
        name: 'All Basotho Convention',
        seats: 8,
        ideology: 'Reform and development',
        spectrum: 0,
        inGovernment: false,
        color: '#589065',
      },
      {
        short: 'BAP',
        name: 'Basotho Action Party',
        seats: 6,
        ideology: 'Institutional reform',
        spectrum: 0,
        inGovernment: false,
        color: '#b58133',
      },
      {
        short: 'AD',
        name: 'Alliance of Democrats',
        seats: 5,
        ideology: 'Centrist coalition partner',
        spectrum: 0,
        inGovernment: true,
        color: '#865971',
      },
      {
        short: 'MEC',
        name: 'Movement for Economic Change',
        seats: 4,
        ideology: 'Economic reform',
        spectrum: 0,
        inGovernment: true,
        color: '#619998',
      },
      {
        short: 'LCD',
        name: 'Lesotho Congress for Democracy',
        seats: 3,
        ideology: 'Social democracy',
        spectrum: 0,
        inGovernment: false,
        color: '#75624d',
      },
    ],
  },
  power: {
    holders: [
      {
        name: 'King',
        role: 'Head of state',
        detail:
          'The king normally acts on ministerial advice. The premier depends on the confidence of the National Assembly.',
      },
      {
        name: 'Prime Minister',
        role: 'Head of government',
        detail: 'Leads the cabinet and coordinates the work of ministers.',
      },
      {
        name: 'National Assembly · 2022 election',
        role: 'Legislature',
        detail: 'The elected chamber debates legislation and scrutinises government spending.',
      },
      {
        name: 'Senate',
        role: 'Institutional role',
        detail: 'Principal chiefs and appointed senators review bills.',
      },
      {
        name: 'Court of Appeal',
        role: 'Judiciary',
        detail: 'Hears appeals from the lower courts.',
      },
    ],
    source: {
      name: 'CIA World Factbook · Lesotho',
      url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/africa/lt.json',
    },
  },
  ideas: [
    {
      title: 'Water transfers',
      text: 'Royalties fund the state while dams displace villages.',
    },
    {
      title: 'Textiles',
      text: 'Export factories depend on access to overseas markets.',
    },
    {
      title: 'Coalitions',
      text: 'Frequent changes of government have fuelled demands for reform.',
    },
    {
      title: 'Migration',
      text: 'Workers rely on routes into South Africa.',
    },
    {
      title: 'Rangelands',
      text: 'Communities balance herd sizes against pasture recovery.',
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
      summary: 'Exceptions include threats to health and pregnancies resulting from sexual offences.',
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
      summary: 'ILGA lists no legal gender recognition procedure or self-identification route.',
      source: { name: 'ILGA World Database', url: 'https://database.ilga.org/lesotho-lgbti' },
      confidence: 'estimate',
    },
    {
      topic: 'Assisted dying',
      status: 'banned',
      summary: 'Section 43 of the Penal Code criminalises counselling or assisting another person to commit suicide.',
      source: { name: 'Penal or criminal code', url: 'https://derechos.org/intlaw/doc/lso1.html' },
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
      summary: 'A spouse of a citizen or holder of a residence permit may apply for a permit to join the spouse.',
      source: { name: 'Lesotho Ministry of Home Affairs', url: 'https://homeaffairslesotho.com/Spouse-joining-spouse-permit.html' },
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
      name: 'CIA World Factbook · Lesotho',
      url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/africa/lt.json',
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
      name: 'Cannabis in Lesotho',
      url: 'https://en.wikipedia.org/wiki/Cannabis_in_Lesotho',
    },
    {
      name: 'World Federation of Right to Die Societies',
      url: 'https://wfrtds.org/world-map/',
    },
  ],
};
