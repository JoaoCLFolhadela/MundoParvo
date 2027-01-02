import type { Politics } from '../../types';
import photo0 from './portraits/julius-maada-bio.jpg';

export const politics: Politics = {
  system: 'Presidential republic',
  systemDefinition:
    'The president heads the executive. Parliament includes directly elected members and representatives of paramount chiefs.',
  headOfState: {
    title: 'President',
    name: 'Julius Maada Bio',
    since: '2018',
    bio: 'A former military officer, he won the presidency in 2018. He was re-elected in 2023 with an official 56.17% of the vote.',
    portrait: photo0,
    portraitCredit: 'European Commission, CC BY 4.0',
    wiki: 'https://en.wikipedia.org/wiki/Julius_Maada_Bio',
  },
  headOfGovernment: {
    title: 'President',
    name: 'Julius Maada Bio',
    since: '2018',
    bio: 'A former military officer, he won the presidency in 2018. He was re-elected in 2023 with an official 56.17% of the vote.',
    portrait: photo0,
    portraitCredit: 'European Commission, CC BY 4.0',
    wiki: 'https://en.wikipedia.org/wiki/Julius_Maada_Bio',
    party: 'Sierra Leone People’s Party',
  },
  parliament: {
    name: 'Parliament',
    seats: 149,
    lastElection: 'June 2023',
    nextElection: '2028 expected',
    source: {
      name: 'Inter-Parliamentary Union · Sierra Leone election',
      url: 'https://data.ipu.org/parliament/SL/SL-LC01/election/SL-LC01-E20230624/',
    },
    parties: [
      {
        short: 'SLPP',
        name: 'Sierra Leone People’s Party',
        seats: 81,
        ideology: 'Social democratic development',
        spectrum: -1,
        inGovernment: true,
        color: '#924838',
      },
      {
        short: 'APC',
        name: 'All People’s Congress',
        seats: 54,
        ideology: 'Main opposition party',
        spectrum: 0,
        inGovernment: false,
        color: '#355f85',
      },
      {
        short: 'NGC',
        name: 'National Grand Coalition',
        seats: 0,
        ideology: 'Opposition party',
        spectrum: 0,
        inGovernment: false,
        color: '#589065',
      },
      {
        short: 'C4C',
        name: 'Coalition for Change',
        seats: 0,
        ideology: 'Regional development party',
        spectrum: 0,
        inGovernment: false,
        color: '#b58133',
      },
      {
        short: 'Chiefs',
        name: 'Paramount chief representatives',
        seats: 14,
        ideology: 'Indirectly elected district representatives',
        spectrum: 0,
        inGovernment: false,
        color: '#865971',
      },
    ],
  },
  power: {
    holders: [
      {
        name: 'President',
        role: 'Head of state',
        detail:
          'The president heads the executive. Parliament includes directly elected members and representatives of paramount chiefs.',
      },
      {
        name: 'Parliament',
        role: 'Legislature',
        detail: 'Members debate legislation and the budget.',
      },
      {
        name: 'Vice President',
        role: 'Institutional role',
        detail: 'Assists the president in executive government.',
      },
      {
        name: 'Supreme Court',
        role: 'Judiciary',
        detail: 'Hears appeals under the national judicial system.',
      },
    ],
    source: {
      name: 'Australian DFAT · Sierra Leone heads of government',
      url: 'https://www.dfat.gov.au/geo/heads-of-government/sierra-leone',
    },
  },
  ideas: [
    {
      title: 'Food security',
      text: 'Domestic rice production is a government priority.',
    },
    {
      title: 'Elections',
      text: 'Observers questioned aspects of the 2023 results process.',
    },
    {
      title: 'Mining',
      text: 'Diamond revenues and local livelihoods must be balanced.',
    },
    {
      title: 'Debt',
      text: 'Public spending faces tight financing constraints.',
    },
    {
      title: 'Flooding',
      text: 'Urban settlements face serious seasonal flood risks.',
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
        'Existing law allows limited medical exceptions. A proposed reform was still under discussion in December 2026.',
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
      summary: 'The 2023 human rights report states that the law provides no legal gender recognition process.',
      source: { name: 'US Department of State Human Rights Report', url: 'https://2021-2025.state.gov/wp-content/uploads/2024/03/528267-SIERRA-LEONE-2023-HUMAN-RIGHTS-REPORT.pdf#page=25' },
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
        'The Act includes cannabis in its definitions and makes possession of a drug without lawful authority an offence.',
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
      summary: 'Sierra Leone requires foreign nationals residing beyond short-term visa validity to obtain a residence permit. Immigration authorities include dependants and family members among registrants.',
      source: { name: 'Awoko reporting on Sierra Leone Immigration Department', url: 'https://awokonewspapersl.com/immigration-departments-unisa-sesay-explains-mandatory-foreign-national-registration-under-new-digital-permit-system/' },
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
      name: 'CIA World Factbook · Sierra Leone',
      url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/africa/sl.json',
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
      name: 'Reproductive health law · Sierra Leone',
      url: 'https://pmnch.who.int/news-and-events/news/item/10-12-2026-beyond-the-clinic-door-sierra-leone-s-young-people-call-for-access-dignity-and-the-safe-motherhood-bill',
    },
    {
      name: 'Sierra Leone National Drugs Control Act · section 8',
      url: 'https://portal.mohs.gov.sl/wp-content/uploads/2021/03/2008-national-drugs-control-act.pdf',
    },
  ],
};
