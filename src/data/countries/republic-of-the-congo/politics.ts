import type { Politics } from '../../types';
import photo0 from './portraits/denis-sassou-nguesso.jpg';
import photo1 from './portraits/anatole-collinet-makosso.jpg';

export const politics: Politics = {
  system: 'Presidential republic',
  systemDefinition: 'The president is head of state and appoints a prime minister to coordinate government action.',
  headOfState: {
    title: 'President',
    name: 'Denis Sassou Nguesso',
    since: '1997',
    bio: 'He first ruled from 1979 to 1992 and returned to office in 1997. He won another term in 2026 with an official 94.90% of the vote.',
    portrait: photo0,
    portraitCredit: 'Presidential Executive Office, CC BY 4.0',
    wiki: 'https://en.wikipedia.org/wiki/Denis_Sassou_Nguesso',
  },
  headOfGovernment: {
    title: 'Prime Minister',
    name: 'Anatole Collinet Makosso',
    since: '2021',
    bio: 'He previously served as minister of primary and secondary education. He became prime minister in 2021.',
    portrait: photo1,
    portraitCredit: 'Michele Spatari / European Union, 2023 / EC - Audiovisual Service, CC BY 4.0',
    wiki: 'https://en.wikipedia.org/wiki/Anatole_Collinet_Makosso',
    party: 'Congolese Party of Labour',
  },
  parliament: {
    name: 'National Assembly',
    seats: 151,
    lastElection: 'July 2022',
    nextElection: '2027 expected',
    source: {
      name: 'Inter-Parliamentary Union · Republic of the Congo election',
      url: 'https://data.ipu.org/parliament/CG/CG-LC01/election/CG-LC01-E20220710/',
    },
    parties: [
      {
        short: 'PCT',
        name: 'Congolese Party of Labour',
        seats: 112,
        ideology: 'Presidential governing party',
        spectrum: -1,
        inGovernment: true,
        color: '#924838',
      },
      {
        short: 'UPADS',
        name: 'Pan-African Union for Social Democracy',
        seats: 7,
        ideology: 'Social democracy',
        spectrum: -1,
        inGovernment: false,
        color: '#355f85',
      },
      {
        short: 'UDH-YUKI',
        name: 'Union of Humanist Democrats–YUKI',
        seats: 7,
        ideology: 'Opposition party',
        spectrum: 0,
        inGovernment: false,
        color: '#589065',
      },
      {
        short: 'MAR',
        name: 'Action and Renewal Movement',
        seats: 4,
        ideology: 'Political renewal',
        spectrum: 0,
        inGovernment: false,
        color: '#b58133',
      },
      {
        short: 'RDPS',
        name: 'Rally for Democracy and Social Progress',
        seats: 2,
        ideology: 'Democratic reform',
        spectrum: 0,
        inGovernment: false,
        color: '#865971',
      },
      {
        short: 'PUR',
        name: 'Party for the Unity of the Republic',
        seats: 2,
        ideology: 'National unity',
        spectrum: 0,
        inGovernment: false,
        color: '#619998',
      },
      {
        short: 'PRL',
        name: 'Republican Liberal Party',
        seats: 2,
        ideology: 'Liberal politics',
        spectrum: 0,
        inGovernment: false,
        color: '#75624d',
      },
      {
        short: 'DRD',
        name: 'Republican Dynamics for Development',
        seats: 2,
        ideology: 'Development',
        spectrum: 0,
        inGovernment: false,
        color: '#938f84',
      },
      {
        short: 'Others',
        name: 'Other parties',
        seats: 9,
        ideology: 'Nine seats from smaller groups',
        spectrum: 0,
        inGovernment: false,
        color: '#924838',
      },
      {
        short: 'Ind',
        name: 'Independents',
        seats: 4,
        ideology: 'Unaffiliated candidates',
        spectrum: 0,
        inGovernment: false,
        color: '#355f85',
      },
    ],
  },
  power: {
    holders: [
      {
        name: 'President',
        role: 'Head of state',
        detail: 'The president is head of state and appoints a prime minister to coordinate government action.',
      },
      {
        name: 'Prime Minister',
        role: 'Head of government',
        detail: 'Coordinates government business and the work of ministers.',
      },
      {
        name: 'National Assembly',
        role: 'Legislature',
        detail: 'Members debate legislation and the budget.',
      },
      {
        name: 'Senate',
        role: 'Institutional role',
        detail: 'Senators review legislation passed by the National Assembly.',
      },
      {
        name: 'Constitutional Court',
        role: 'Judiciary',
        detail: 'Hears appeals under the national judicial system.',
      },
    ],
    source: {
      name: 'Australian DFAT · Republic of the Congo heads of government',
      url: 'https://www.dfat.gov.au/geo/heads-of-government/congo-republic',
    },
  },
  ideas: [
    {
      title: 'Oil',
      text: 'Petroleum revenue makes the budget sensitive to global prices.',
    },
    {
      title: 'Debt',
      text: 'Repayment obligations limit room for public spending.',
    },
    {
      title: 'Transport',
      text: 'The railway connects Brazzaville with Pointe-Noire.',
    },
    {
      title: 'Jobs',
      text: 'Employment opportunities remain limited outside the oil sector.',
    },
    {
      title: 'Elections',
      text: 'Opposition groups have challenged the fairness of recent presidential votes.',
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
      status: 'unverified',
      summary: 'Parliament approved exceptions to the abortion ban in 2026. Whether those changes have taken effect remains unverified.',
      source: { name: 'Congo Times', url: 'https://congotimes.com/2026/09/08/congo-parliament-opens-door-to-medical-abortion/' },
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
      status: 'banned',
      summary:
        'The 2025 law penalises unlawful possession of small quantities of controlled substances for personal use. Article 53 expressly refers to cannabis derivatives.',
      confidence: 'estimate',
    },
    {
      topic: 'Face coverings',
      status: 'banned',
      summary: 'A 2015 security measure prohibits full-face veils in public places. They may be worn at home and in places of worship.',
      source: { name: 'Al Jazeera', url: 'https://www.aljazeera.com/news/2015/5/3/congo-brazzaville-bans-women-from-wearing-full-veil' },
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
      status: 'unverified',
      summary: 'Eligibility by family relationship and residence status has not been verified.',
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
      name: 'CIA World Factbook · Republic of the Congo',
      url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/africa/cf.json',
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
      name: 'World Federation of Right to Die Societies',
      url: 'https://wfrtds.org/world-map/',
    },
    {
      name: 'Reproductive health law · Republic of the Congo',
      url: 'https://www.adiac-congo.com/node/172049',
    },
    {
      name: 'Republic of the Congo Official Gazette · Law 30-2025 art. 53',
      url: 'https://www.sgg.cg/textes-officiels/lois/2025/congo-loi-2025-30.pdf',
    },
  ],
};
