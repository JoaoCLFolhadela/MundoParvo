import type { Politics } from '../../types';
import photo0 from './portraits/patrick-herminie.jpg';

export const politics: Politics = {
  system: 'Presidential republic',
  systemDefinition: 'The president is elected directly and heads the cabinet. A separately elected assembly passes laws.',
  headOfState: {
    title: 'President',
    name: 'Patrick Herminie',
    since: '2025',
    bio: 'A physician, he served as speaker of the National Assembly. He won the 2025 presidential runoff.',
    portrait: photo0,
    portraitCredit: 'State House, CC BY 4.0',
    wiki: 'https://en.wikipedia.org/wiki/Patrick_Herminie',
  },
  headOfGovernment: {
    title: 'President',
    name: 'Patrick Herminie',
    since: '2025',
    bio: 'A physician, he served as speaker of the National Assembly. He won the 2025 presidential runoff.',
    portrait: photo0,
    portraitCredit: 'State House, CC BY 4.0',
    wiki: 'https://en.wikipedia.org/wiki/Patrick_Herminie',
    party: 'United Seychelles',
  },
  parliament: {
    name: 'National Assembly · 2025 election',
    seats: 34,
    lastElection: 'September 2025',
    nextElection: '2030 expected',
    source: {
      name: 'Legislature · 2025 Seychellois general election',
      url: 'https://en.wikipedia.org/wiki/2025_Seychellois_general_election',
    },
    parties: [
      {
        short: 'US',
        name: 'United Seychelles',
        seats: 19,
        ideology: 'Social democracy',
        spectrum: -1,
        inGovernment: true,
        color: '#924838',
      },
      {
        short: 'LDS',
        name: 'Linyon Demokratik Seselwa',
        seats: 15,
        ideology: 'Liberal coalition',
        spectrum: 0,
        inGovernment: false,
        color: '#355f85',
      },
      {
        short: 'SUM',
        name: 'Seychelles United Movement',
        seats: 0,
        ideology: 'Political reform',
        spectrum: 0,
        inGovernment: false,
        color: '#589065',
      },
      {
        short: 'LNS',
        name: 'Lalyans Nouvo Sesel',
        seats: 0,
        ideology: 'Opposition alliance',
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
        detail: 'The president is elected directly and heads the cabinet. A separately elected assembly passes laws.',
      },
      {
        name: 'National Assembly · 2025 election',
        role: 'Legislature',
        detail: 'The elected chamber debates legislation and scrutinises government spending.',
      },
      {
        name: 'Vice President',
        role: 'Institutional role',
        detail: 'Assists the president and succeeds in the event of a vacancy.',
      },
      {
        name: 'Court of Appeal',
        role: 'Judiciary',
        detail: 'Hears appeals from the lower courts.',
      },
    ],
    source: {
      name: 'CIA World Factbook · Seychelles',
      url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/africa/se.json',
    },
  },
  ideas: [
    {
      title: 'Fisheries',
      text: 'Tuna catches sustain processing jobs and export earnings.',
    },
    {
      title: 'Housing',
      text: 'Steep slopes limit sites for construction.',
    },
    {
      title: 'Conservation',
      text: 'Marine zoning affects fishing grounds.',
    },
    {
      title: 'Tourism',
      text: 'Visitor numbers influence water demand and waste collection.',
    },
    {
      title: 'Imports',
      text: 'Food prices reflect freight costs and exchange rates.',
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
      summary: 'The Termination of Pregnancy Act permits specified health and other grounds.',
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
      status: 'banned',
      summary: 'Abolished for all crimes.',
      confidence: 'estimate',
    },
  ],
  lawSources: [
    {
      name: 'CIA World Factbook · Seychelles',
      url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/africa/se.json',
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
      name: 'Cannabis in Seychelles',
      url: 'https://en.wikipedia.org/wiki/Cannabis_in_Seychelles',
    },
    {
      name: 'World Federation of Right to Die Societies',
      url: 'https://wfrtds.org/world-map/',
    },
  ],
};
