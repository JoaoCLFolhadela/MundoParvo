import type { Politics } from '../../types';
import photo0 from './portraits/wesley-simina.jpg';

export const politics: Politics = {
  system: 'Federal republic',
  systemDefinition:
    'Congress elects the president from among its four state-wide senators. The four states have separate legislatures.',
  headOfState: {
    title: 'President',
    name: 'Wesley Simina',
    since: '2023',
    bio: 'Simina served as speaker of Congress from 2015 to 2023 and previously as governor of Chuuk.',
    wiki: 'https://en.wikipedia.org/wiki/Wesley_Simina',
    portrait: photo0,
    portraitCredit: 'Government of the Federated States of the Micronesia, Public domain',
  },
  headOfGovernment: {
    title: 'President',
    name: 'Wesley Simina',
    since: '2023',
    bio: 'Simina served as speaker of Congress from 2015 to 2023 and previously as governor of Chuuk.',
    wiki: 'https://en.wikipedia.org/wiki/Wesley_Simina',
    portrait: photo0,
    portraitCredit: 'Government of the Federated States of the Micronesia, Public domain',
    party: 'Nonpartisan',
  },
  parliament: {
    name: 'Congress of the Federated States of Micronesia',
    seats: 14,
    lastElection: '2025-03-04',
    nextElection: 'Date unconfirmed',
    source: {
      name: 'Legislative results · Micronesia',
      url: 'https://data.ipu.org/parliament/FM/FM-LC01/election/FM-LC01-E20250304/',
    },
    parties: [
      {
        short: 'N',
        name: 'Nonpartisan members',
        seats: 14,
        color: '#924838',
        spectrum: 0,
        ideology: 'Members compete as individuals rather than on formal party lists.',
        inGovernment: false,
      },
    ],
    composition: 'nonpartisan',
  },
  power: {
    holders: [
      {
        name: 'President',
        role: 'Head of state',
        detail:
          'Congress elects the president from among its four state-wide senators. The four states have separate legislatures.',
      },
      {
        name: 'Congress of the Federated States of Micronesia',
        role: 'Legislature',
        detail: 'Members elected in 2025 serve in a nonpartisan Congress.',
      },
      {
        name: 'Supreme Court of Micronesia',
        role: 'Judiciary',
        detail: 'Hears appeals and interprets the law within its jurisdiction.',
      },
      {
        name: 'Cabinet',
        role: 'Executive departments',
        detail: 'Ministers direct individual departments under the president.',
      },
    ],
    source: {
      name: 'Government · Micronesia',
      url: 'https://en.wikipedia.org/wiki/Politics_of_Micronesia',
    },
  },
  ideas: [
    {
      title: 'Free association',
      text: 'A compact with the United States covers defence and financial assistance.',
    },
    {
      title: 'Federalism',
      text: 'Four state governments retain substantial authority over local affairs.',
    },
    {
      title: 'Fisheries',
      text: 'Access fees from tuna fleets support public budgets.',
    },
    {
      title: 'Executive authority',
      text: 'Congress elects the president from among its four state-wide senators. The four states have separate legislatures.',
    },
    {
      title: 'Representation',
      text: 'Members elected in 2025 serve in a nonpartisan Congress.',
    },
  ],
  laws: [
    {
      topic: 'Same-sex marriage',
      status: 'banned',
      summary: 'Domestic marriage law does not provide for same-sex couples.',
      confidence: 'estimate',
    },
    {
      topic: 'Abortion',
      status: 'restricted',
      summary: 'The UN country team reports that abortion is criminalised except where the mother’s life is at risk.',
      confidence: 'estimate',
    },
    {
      topic: "Women's rights",
      status: 'legal',
      summary: 'Women have the right to vote in legislative elections. This entry covers voting rights only.',
      confidence: 'estimate',
    },
    {
      topic: 'Gender self-identification',
      status: 'restricted',
      summary:
        'The US State Department’s 2023 human rights report records no legal procedure for changing gender markers on official documents.',
      confidence: 'estimate',
    },
    {
      topic: 'Assisted dying',
      status: 'unverified',
      summary: 'The current rules on assisted dying have not been verified.',
      confidence: 'estimate',
    },
    {
      topic: 'Drug possession',
      status: 'banned',
      summary: 'Knowing possession of controlled substances is unlawful unless authorized, including by valid prescription. A court may defer judgment for some first offences.',
      source: { name: 'WIPO Lex, FSM Code', url: 'https://www.wipo.int/wipolex/en/legislation/details/8202' },
      confidence: 'estimate',
    },
    {
      topic: 'Face coverings',
      status: 'unverified',
      summary: 'The current rules on face coverings have not been verified.',
      confidence: 'estimate',
    },
    {
      topic: 'Citizenship',
      status: 'restricted',
      summary: 'The Factbook reports a naturalisation residence requirement of 5 years. Additional conditions apply.',
      confidence: 'estimate',
    },
    {
      topic: 'Family reunification',
      status: 'restricted',
      summary: 'A noncitizen spouse of an FSM citizen may receive a spouse permit on proof of marriage. Separate dependent permits are provided under immigration regulations.',
      source: { name: 'FSM Immigration Regulations', url: 'https://www.fsmlaw.org/fsm/regulations/IMMIGRATION.pdf' },
      confidence: 'estimate',
    },
    {
      topic: 'Death penalty',
      status: 'banned',
      summary: 'Capital punishment has been abolished for all crimes.',
      confidence: 'estimate',
    },
  ],
  lawSources: [
    {
      name: 'World Factbook · Micronesia',
      url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/australia-oceania/fm.json',
    },
    {
      name: 'Wikipedia',
      url: 'https://en.wikipedia.org/wiki/Same-sex_marriage',
    },
    {
      name: 'Wikipedia',
      url: 'https://en.wikipedia.org/wiki/Capital_punishment_by_country',
    },
    {
      name: 'Micronesia · Abortion',
      url: 'https://upr-info.org/sites/default/files/country-document/2026-01/A_HRC_WG.6_51_FSM_3_E.pdf',
    },
    {
      name: 'Micronesia · Gender self-identification',
      url: 'https://2021-2025.state.gov/reports/2023-country-reports-on-human-rights-practices/micronesia/',
    },
  ],
};
