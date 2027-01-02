import type { Politics } from '../../types';
import photo0 from './portraits/mswati-iii.jpg';
import photo1 from './portraits/russell-mmiso-dlamini.jpg';

export const politics: Politics = {
  system: 'Absolute monarchy',
  systemDefinition:
    'The king appoints the prime minister and ministers. Constituency candidates stand in their personal capacity.',
  headOfState: {
    title: 'King',
    name: 'Mswati III',
    since: '1986',
    bio: "He succeeded his father, Sobhuza II, and was crowned in 1986. He holds extensive executive powers under Eswatini's monarchy.",
    portrait: photo0,
    portraitCredit: '總統府, CC BY 4.0',
    wiki: 'https://en.wikipedia.org/wiki/Mswati_III',
  },
  headOfGovernment: {
    title: 'Prime Minister',
    name: 'Russell Mmiso Dlamini',
    since: '2023',
    bio: 'He previously led the National Disaster Management Agency. The king appointed him prime minister in 2023.',
    portrait: photo1,
    portraitCredit: 'Xuthoria, CC BY-SA 4.0 (cropped)',
    wiki: 'https://en.wikipedia.org/wiki/Russell_Dlamini',
    party: 'House of Dlamini',
  },
  parliament: {
    name: 'House of Assembly',
    seats: 74,
    lastElection: 'September–December 2023',
    nextElection: '2028 expected',
    source: {
      name: 'Inter-Parliamentary Union · Eswatini election',
      url: 'https://data.ipu.org/parliament/SZ/SZ-LC01/election/SZ-LC01-E20230929/',
    },
    parties: [
      {
        short: 'Ind',
        name: 'Directly elected independents',
        seats: 59,
        ideology: 'Candidates stand in their personal capacity',
        spectrum: 0,
        inGovernment: false,
        color: '#924838',
      },
      {
        short: 'Royal',
        name: 'Royal nominees',
        seats: 10,
        ideology: 'Members appointed by the king',
        spectrum: 0,
        inGovernment: false,
        color: '#355f85',
      },
      {
        short: 'Regional',
        name: 'Regional women members',
        seats: 4,
        ideology: 'Women elected by the House',
        spectrum: 0,
        inGovernment: false,
        color: '#589065',
      },
      {
        short: 'AG',
        name: 'Attorney General',
        seats: 1,
        ideology: 'Ex officio member',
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
          'The king appoints the prime minister and ministers. Constituency candidates stand in their personal capacity.',
      },
      {
        name: 'Prime Minister',
        role: 'Head of government',
        detail: 'Coordinates government business and the work of ministers.',
      },
      {
        name: 'House of Assembly',
        role: 'Legislature',
        detail: 'Members debate legislation and the budget.',
      },
      {
        name: 'Senate',
        role: 'Institutional role',
        detail: 'The king appoints most senators and the House elects the remainder.',
      },
      {
        name: 'Supreme Court',
        role: 'Judiciary',
        detail: 'Hears appeals under the national judicial system.',
      },
    ],
    source: {
      name: 'Australian DFAT · Eswatini heads of government',
      url: 'https://www.dfat.gov.au/geo/heads-of-government/eswatini',
    },
  },
  ideas: [
    {
      title: 'Monarchy',
      text: 'Pro-democracy groups seek greater electoral choice and party participation.',
    },
    {
      title: 'HIV services',
      text: 'Maintaining treatment access requires sustained funding.',
    },
    {
      title: 'Sugar',
      text: 'Export prices influence incomes and public revenue.',
    },
    {
      title: 'Jobs',
      text: 'Young people seek employment in a small domestic market.',
    },
    {
      title: 'Public finances',
      text: 'Regional customs receipts can vary sharply.',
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
      summary:
        'The constitution specifies exceptions including serious health risks, severe fetal impairment, rape and incest.',
      confidence: 'estimate',
    },
    {
      topic: "Women's rights",
      status: 'legal',
      summary:
        'Women may vote in constituency elections and stand in their personal capacity. The king appoints some members.',
      confidence: 'estimate',
    },
    {
      topic: 'Gender self-identification',
      status: 'banned',
      summary: 'The 2022 human rights report found no legal process for changing gender markers on official documents.',
      source: { name: 'US Department of State Human Rights Report', url: 'https://2021-2025.state.gov/wp-content/uploads/2023/03/415610_ESWATINI-2022-HUMAN-RIGHTS-REPORT.pdf#page=22' },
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
        'Official travel guidance prohibits possession of drugs including dagga, the local name for cannabis. Medicinal and scientific licensing rules are separate.',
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
      summary: 'A permit holder may apply for a dependant\'s pass for qualifying family members who rely on the applicant for maintenance.',
      source: { name: 'Eswatini Immigration Regulations', url: 'https://www.gov.sz/images/home-affairs/immigration%20regulations.pdf' },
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
      name: 'CIA World Factbook · Eswatini',
      url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/africa/wz.json',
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
      name: 'Reproductive health law · Eswatini',
      url: 'https://www.gov.sz/images/justice/NMRF/ESWATINI-AFRICAN-CHARTER-AND-MAPUTO-PROTOCOL---final-1-.pdf#page=190',
    },
    {
      name: 'Belgian foreign ministry · local law in Eswatini',
      url: 'https://diplomatie.belgium.be/nl/landen/eswatini/reizen-naar-eswatini-reisadvies/lokale-wetgeving-eswatini',
    },
  ],
  compassRuler: {
    short: 'Dlamini',
    name: 'House of Dlamini',
    ideology: 'Hereditary monarchy with extensive royal executive authority',
    color: '#924838',
  },
};
