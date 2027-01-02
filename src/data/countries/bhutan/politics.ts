import type { Politics } from '../../types';
import photo0 from './portraits/jigme-khesar-namgyel-wangchuck.jpg';
import photo1 from './portraits/tshering-tobgay.jpg';

export const politics: Politics = {
  system: 'Constitutional monarchy',
  systemDefinition:
    'The hereditary king shares legislative authority with two elected chambers. The party winning the Assembly forms the government.',
  headOfState: {
    title: 'King',
    name: 'Jigme Khesar Namgyel Wangchuck',
    since: '14 December 2006',
    bio: 'Bhutan’s fifth king succeeded his father during the transition to parliamentary democracy.',
    portrait: photo0,
    portraitCredit: 'Royal Family of Bhutan, CC BY-SA 3.0',
    wiki: 'https://en.wikipedia.org/wiki/Jigme_Khesar_Namgyel_Wangchuck',
  },
  headOfGovernment: {
    title: 'Prime Minister',
    name: 'Tshering Tobgay',
    since: '28 January 2024',
    bio: 'He led the first parliamentary opposition and served as prime minister from 2013 to 2018 before returning in 2024.',
    portrait: photo1,
    portraitCredit: 'Presidential Communications Office, Public domain',
    wiki: 'https://en.wikipedia.org/wiki/Tshering_Tobgay',
    party: 'People’s Democratic Party',
  },
  parliament: {
    name: 'National Assembly',
    seats: 47,
    lastElection: 'January 2024',
    nextElection: '2028–29',
    source: {
      name: 'Election results · 2023–24 Bhutanese National Assembly election',
      url: 'https://en.wikipedia.org/wiki/2023–24_Bhutanese_National_Assembly_election',
    },
    parties: [
      {
        short: 'PDP',
        name: 'People’s Democratic Party',
        seats: 30,
        ideology: 'Centre-left',
        spectrum: 0,
        inGovernment: true,
        color: '#924838',
      },
      {
        short: 'BTP',
        name: 'Bhutan Tendrel Party',
        seats: 17,
        ideology: 'Economic reform',
        spectrum: 0,
        inGovernment: false,
        color: '#355f85',
      },
      {
        short: 'DPT',
        name: 'Druk Phuensum Tshogpa',
        seats: 0,
        ideology: 'Eliminated in the primary',
        spectrum: 0,
        inGovernment: false,
        color: '#589065',
      },
      {
        short: 'DNT',
        name: 'Druk Nyamrup Tshogpa',
        seats: 0,
        ideology: 'Eliminated in the primary',
        spectrum: 0,
        inGovernment: false,
        color: '#b58133',
      },
    ],
  },
  power: {
    holders: [
      {
        name: 'King',
        role: 'Head of state',
        detail:
          'The hereditary king shares legislative authority with two elected chambers. The party winning the Assembly forms the government.',
      },
      {
        name: 'Prime Minister',
        role: 'Head of government',
        detail: 'Leads the cabinet and coordinates the work of ministers.',
      },
      {
        name: 'National Assembly',
        role: 'Legislature',
        detail: 'The elected chamber debates legislation and scrutinises government spending.',
      },
      {
        name: 'National Council',
        role: 'Institutional role',
        detail: 'A non-partisan house reviews bills and public policy.',
      },
      {
        name: 'Supreme Court',
        role: 'Judiciary',
        detail: 'Hears appeals from the lower courts.',
      },
    ],
    source: {
      name: 'CIA World Factbook · Bhutan',
      url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/south-asia/bt.json',
    },
  },
  ideas: [
    {
      title: 'National happiness',
      text: 'Planners weigh environmental and cultural effects alongside income.',
    },
    {
      title: 'Hydropower',
      text: 'Electricity sales link public revenue to river flows and trade with India.',
    },
    {
      title: 'Migration',
      text: 'Young workers leaving for study and work abroad affect the labour supply.',
    },
    {
      title: 'Tourism',
      text: 'A daily levy helps manage visitor numbers and raise public revenue.',
    },
    {
      title: 'Forest protection',
      text: 'The constitution requires at least sixty per cent forest cover.',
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
      summary: 'Limited grounds include rape, incest and threats to life.',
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
      summary: 'There is no general legal route to physician-assisted dying.',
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
      summary: 'The Factbook lists a residence requirement for naturalisation of 10 years. Other conditions apply.',
      confidence: 'estimate',
    },
    {
      topic: 'Family reunification',
      status: 'restricted',
      summary: 'A dependent visa is available for qualifying spouses and children, with documentary proof of the relationship.',
      source: { name: 'Bhutan Department of Immigration', url: 'https://www.doi.gov.bt/?lang=en&page_id=844' },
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
      name: 'CIA World Factbook · Bhutan',
      url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/south-asia/bt.json',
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
      name: 'Cannabis in Bhutan',
      url: 'https://en.wikipedia.org/wiki/Cannabis_in_Bhutan',
    },
    {
      name: 'World Federation of Right to Die Societies',
      url: 'https://wfrtds.org/world-map/',
    },
  ],
};
