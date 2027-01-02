import type { Politics } from '../../types';
import photo0 from './portraits/kais-saied.jpg';
import photo1 from './portraits/sarra-zaafrani.jpg';

export const politics: Politics = {
  system: 'Presidential republic',
  systemDefinition:
    'The president sets national policy and appoints the government. Two legislative chambers operate under the 2022 constitution.',
  headOfState: {
    title: 'President',
    name: 'Kais Saied',
    since: '23 October 2019',
    bio: 'A constitutional law lecturer before entering politics, he won the presidency as an independent.',
    portrait: photo0,
    portraitCredit: 'Houcemmzoughi, CC BY-SA 4.0',
    wiki: 'https://en.wikipedia.org/wiki/Kais_Saied',
  },
  headOfGovernment: {
    title: 'Prime Minister',
    name: 'Sarra Zaafrani',
    since: '21 March 2025',
    bio: 'A civil engineer, she previously led the ministry responsible for public works and housing.',
    portrait: photo1,
    portraitCredit: 'Cabinet Public Relations Office, Japan, CC BY 4.0',
    wiki: 'https://en.wikipedia.org/wiki/Sara_Zaafarani',
    party: 'Independent',
  },
  parliament: {
    name: 'Assembly of the Representatives of the People · May 2023 blocs',
    seats: 161,
    lastElection: 'December 2022 – January 2023',
    nextElection: '2027',
    source: {
      name: 'Inter-Parliamentary Union · parliamentary blocs, 25 May 2023',
      url: 'https://data.ipu.org/parliament/TN/TN-LC01/election/TN-LC01-E20221217/',
    },
    parties: [
      {
        short: 'VR',
        name: 'Voice of the Republic',
        seats: 25,
        ideology: 'Parliamentary bloc',
        spectrum: 0,
        inGovernment: false,
        color: '#924838',
      },
      {
        short: 'NI',
        name: 'National Independent Bloc',
        seats: 21,
        ideology: 'Parliamentary bloc',
        spectrum: 0,
        inGovernment: false,
        color: '#355f85',
      },
      {
        short: 'HL',
        name: 'Honesty and Labour',
        seats: 20,
        ideology: 'Parliamentary bloc',
        spectrum: 0,
        inGovernment: false,
        color: '#589065',
      },
      {
        short: 'FB',
        name: 'Free Bloc',
        seats: 19,
        ideology: 'Parliamentary bloc',
        spectrum: 0,
        inGovernment: false,
        color: '#b58133',
      },
      {
        short: 'NSL',
        name: 'National Sovereign Line',
        seats: 15,
        ideology: 'Parliamentary bloc',
        spectrum: 0,
        inGovernment: false,
        color: '#865971',
      },
      {
        short: 'PT',
        name: 'People’s Triumph',
        seats: 15,
        ideology: 'Parliamentary bloc',
        spectrum: 0,
        inGovernment: false,
        color: '#619998',
      },
      {
        short: 'IND',
        name: 'Unaffiliated',
        seats: 39,
        ideology: 'Outside the six blocs',
        spectrum: 0,
        inGovernment: false,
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
          'The president sets national policy and appoints the government. Two legislative chambers operate under the 2022 constitution.',
      },
      {
        name: 'Prime Minister',
        role: 'Head of government',
        detail: 'Leads the cabinet and coordinates the work of ministers.',
      },
      {
        name: 'Assembly of the Representatives of the People · May 2023 blocs',
        role: 'Legislature',
        detail: 'The elected chamber debates legislation and scrutinises government spending.',
      },
      {
        name: 'Council of Regions and Districts',
        role: 'Institutional role',
        detail: 'Represents local and regional authorities in national decisions.',
      },
      {
        name: 'Court of Cassation',
        role: 'Judiciary',
        detail: 'Hears appeals from the lower courts.',
      },
    ],
    source: {
      name: 'CIA World Factbook · Tunisia',
      url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/africa/ts.json',
    },
  },
  ideas: [
    {
      title: 'Executive power',
      text: 'The 2022 constitution shifted authority towards the presidency.',
    },
    {
      title: 'Coast and interior',
      text: 'Industrial jobs cluster near coastal cities while inland towns seek investment.',
    },
    {
      title: 'Bread subsidies',
      text: 'Imported wheat prices affect the cost of keeping bread affordable.',
    },
    {
      title: 'Water',
      text: 'Drought puts households and irrigated farming in competition.',
    },
    {
      title: 'Local representation',
      text: 'Voters elect individual constituency candidates instead of party lists.',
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
      status: 'legal',
      summary: 'Available on request during the first trimester. Later procedures require specific grounds.',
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
      summary: 'The 2023 human rights report describes legal gender recognition as unavailable.',
      source: { name: 'US Department of State Human Rights Report', url: 'https://2021-2025.state.gov/wp-content/uploads/2024/02/528267_TUNISIA-2023-HUMAN-RIGHTS-REPORT.pdf#page=43' },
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
      status: 'restricted',
      summary: 'A 2019 directive restricts face coverings in public institutions.',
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
      summary: 'Foreign spouses of Tunisian citizens may apply for a residence card, with a marriage certificate issued or legalized by Tunisian authorities.',
      source: { name: 'Idaraty Tunisia', url: 'https://www.idaraty.tn/fr/public/fr/public/index.php/fr/procedures/obtention-de-la-carte-de-sejour-pour-etrangers-mariage' },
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
      name: 'CIA World Factbook · Tunisia',
      url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/africa/ts.json',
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
      name: 'Cannabis in Tunisia',
      url: 'https://en.wikipedia.org/wiki/Cannabis_in_Tunisia',
    },
    {
      name: 'World Federation of Right to Die Societies',
      url: 'https://wfrtds.org/world-map/',
    },
    {
      name: 'Tunis Afrique Presse · public institutions',
      url: 'https://www.tap.info.tn/en/Portal-Top-News-EN/11614584-niqab-banned-in',
    },
  ],
};
