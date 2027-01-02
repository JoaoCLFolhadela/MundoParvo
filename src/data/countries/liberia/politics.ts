import type { Politics } from '../../types';
import photo0 from './portraits/joseph-boakai.jpg';

export const politics: Politics = {
  system: 'Presidential republic',
  systemDefinition:
    'The president is both head of state and head of government. A separately elected legislature makes laws.',
  headOfState: {
    title: 'President',
    name: 'Joseph Boakai',
    since: '2024',
    bio: 'He served as vice president from 2006 to 2018. He won the 2023 presidential runoff with 50.64% of the vote.',
    portrait: photo0,
    portraitCredit: 'Cabinet Public Relations Office of the Cabinet Secretariat, CC BY 4.0',
    wiki: 'https://en.wikipedia.org/wiki/Joseph_Boakai',
  },
  headOfGovernment: {
    title: 'President',
    name: 'Joseph Boakai',
    since: '2024',
    bio: 'He served as vice president from 2006 to 2018. He won the 2023 presidential runoff with 50.64% of the vote.',
    portrait: photo0,
    portraitCredit: 'Cabinet Public Relations Office of the Cabinet Secretariat, CC BY 4.0',
    wiki: 'https://en.wikipedia.org/wiki/Joseph_Boakai',
    party: 'Unity Party',
  },
  parliament: {
    name: 'House of Representatives',
    seats: 73,
    lastElection: 'October 2023',
    nextElection: '2029 expected',
    source: {
      name: 'Inter-Parliamentary Union · Liberia election',
      url: 'https://data.ipu.org/parliament/LR/LR-LC01/election/LR-LC01-E20231010/',
    },
    parties: [
      {
        short: 'CDC',
        name: 'Coalition for Democratic Change',
        seats: 25,
        ideology: 'Former governing coalition',
        spectrum: 0,
        inGovernment: false,
        color: '#924838',
      },
      {
        short: 'UP',
        name: 'Unity Party',
        seats: 11,
        ideology: 'Presidential party',
        spectrum: 0,
        inGovernment: true,
        color: '#355f85',
      },
      {
        short: 'CPP',
        name: 'Collaborating Political Parties',
        seats: 6,
        ideology: 'Opposition alliance',
        spectrum: 0,
        inGovernment: false,
        color: '#589065',
      },
      {
        short: 'MDR',
        name: 'Movement for Democracy and Reconstruction',
        seats: 4,
        ideology: 'Nimba-based political movement',
        spectrum: 0,
        inGovernment: false,
        color: '#b58133',
      },
      {
        short: 'PUP',
        name: 'People’s Unification Party',
        seats: 2,
        ideology: 'Political reform',
        spectrum: 0,
        inGovernment: false,
        color: '#865971',
      },
      {
        short: 'Others',
        name: 'Other parties',
        seats: 6,
        ideology: 'Six parties won one seat each',
        spectrum: 0,
        inGovernment: false,
        color: '#619998',
      },
      {
        short: 'Ind',
        name: 'Independents',
        seats: 19,
        ideology: 'Unaffiliated candidates',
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
        detail: 'The president is both head of state and head of government. A separately elected legislature makes laws.',
      },
      {
        name: 'House of Representatives',
        role: 'Legislature',
        detail: 'Members debate legislation and the budget.',
      },
      {
        name: 'Senate',
        role: 'Institutional role',
        detail: 'Senators serve staggered nine-year terms.',
      },
      {
        name: 'Supreme Court',
        role: 'Judiciary',
        detail: 'Hears appeals under the national judicial system.',
      },
    ],
    source: {
      name: 'Australian DFAT · Liberia heads of government',
      url: 'https://www.dfat.gov.au/geo/heads-of-government/liberia',
    },
  },
  ideas: [
    {
      title: 'Rice',
      text: 'Import costs affect the price of the staple food.',
    },
    {
      title: 'Mining',
      text: 'Communities seek a share of iron ore and gold revenues.',
    },
    {
      title: 'Roads',
      text: 'Rural transport affects access to clinics and schools.',
    },
    {
      title: 'Corruption',
      text: 'Public procurement and oversight are central to reform debates.',
    },
    {
      title: 'Electricity',
      text: 'Power reliability limits business activity.',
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
        'Statutory grounds include risks to physical or mental health, rape, incest and fetal impairment. Procedural requirements apply.',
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
      summary: 'The 2022 human rights report states that the government did not allow changes to gender markers on official documents.',
      source: { name: 'US Department of State Human Rights Report', url: 'https://2021-2025.state.gov/wp-content/uploads/2023/03/415610_LIBERIA-2022-HUMAN-RIGHTS-REPORT.pdf#page=22' },
      confidence: 'estimate',
    },
    {
      topic: 'Assisted dying',
      status: 'banned',
      summary: 'The Penal Law makes purposely aiding or soliciting another person’s suicide a criminal offence.',
      source: { name: 'Penal or criminal code', url: 'https://iccdb.hrlc.net/documents/implementations/pdf/Liberia-PenalLaw_1976_EN.pdf' },
      confidence: 'estimate',
    },
    {
      topic: 'Drug possession',
      status: 'banned',
      summary:
        'The Act lists cannabis and prohibits possession of controlled substances without a licence. Penalties depend on the schedule and circumstances.',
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
      summary: 'The Factbook lists a residence requirement for naturalisation of 2 years. Other conditions apply.',
      confidence: 'estimate',
    },
    {
      topic: 'Family reunification',
      status: 'restricted',
      summary: 'Foreign workers with extensions of stay of up to a year may bring spouses and unmarried minor children, according to IOM\'s 2021 profile.',
      source: { name: 'IOM Migration Governance Indicators', url: 'https://publications.iom.int/system/files/pdf/MGI-Liberia.pdf' },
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
      name: 'CIA World Factbook · Liberia',
      url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/africa/li.json',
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
      name: 'Reproductive health law · Liberia',
      url: 'https://moh.gov.lr/wp-content/uploads/Liberia-EPHS-II.2022.pdf#page=20',
    },
    {
      name: 'Liberia Controlled Drugs and Substances Act · section 14.89',
      url: 'https://liblaw.org/wp-content/uploads/2025/04/Controlled-Drugs-and-Substances-Act-of-2023.pdf',
    },
  ],
};
