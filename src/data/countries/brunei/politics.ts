import type { Politics } from '../../types';
import photo0 from './portraits/hassanal-bolkiah.jpg';

export const politics: Politics = {
  system: 'Absolute monarchy',
  systemDefinition: 'The sultan heads the executive, appoints ministers and selects the Legislative Council.',
  headOfState: {
    title: 'Sultan and Prime Minister',
    name: 'Hassanal Bolkiah',
    since: '1967',
    bio: 'He succeeded his father as sultan in 1967. He has also held the premiership since independence in 1984.',
    portrait: photo0,
    portraitCredit: 'Chin Yu Chu / Pangalau, CC BY-SA 2.0',
    wiki: 'https://en.wikipedia.org/wiki/Hassanal_Bolkiah',
  },
  headOfGovernment: {
    title: 'Sultan and Prime Minister',
    name: 'Hassanal Bolkiah',
    since: '1967',
    bio: 'He succeeded his father as sultan in 1967. He has also held the premiership since independence in 1984.',
    portrait: photo0,
    portraitCredit: 'Chin Yu Chu / Pangalau, CC BY-SA 2.0',
    wiki: 'https://en.wikipedia.org/wiki/Hassanal_Bolkiah',
    party: 'House of Bolkiah',
  },
  parliament: {
    name: 'Legislative Council · appointed members',
    seats: 34,
    lastElection: 'No direct election',
    nextElection: 'No election scheduled',
    source: {
      name: 'Legislature · Legislative Council of Brunei',
      url: 'https://en.wikipedia.org/wiki/Legislative_Council_of_Brunei',
    },
    parties: [
      {
        short: 'App',
        name: 'Appointed members',
        seats: 34,
        ideology: 'Members serve by appointment, without competing party lists.',
        spectrum: 0,
        inGovernment: false,
        color: '#924838',
      },
    ],
    composition: 'appointed',
  },
  power: {
    holders: [
      {
        name: 'Sultan and Prime Minister',
        role: 'Head of state',
        detail: 'The sultan heads the executive, appoints ministers and selects the Legislative Council.',
      },
      {
        name: 'Legislative Council · appointed members',
        role: 'Legislature',
        detail: 'Members debate the budget and advise the sultan.',
      },
      {
        name: 'Privy Council',
        role: 'Institutional role',
        detail: 'Advises the sultan on constitutional matters and honours.',
      },
      {
        name: 'Court of Appeal',
        role: 'Judiciary',
        detail: 'Hears appeals from the lower courts.',
      },
    ],
    source: {
      name: 'CIA World Factbook · Brunei',
      url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/east-n-southeast-asia/bx.json',
    },
  },
  ideas: [
    {
      title: 'Oil revenue',
      text: 'Hydrocarbons finance public services.',
    },
    {
      title: 'Employment',
      text: 'Private firms compete with government careers.',
    },
    {
      title: 'Food security',
      text: 'Local rice production reduces reliance on imports.',
    },
    {
      title: 'Forests',
      text: 'Conservation commitments influence land use in Temburong.',
    },
    {
      title: 'Law',
      text: 'Civil and religious courts operate side by side.',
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
      summary: 'An exception applies where necessary to save the pregnant person’s life.',
      confidence: 'estimate',
    },
    {
      topic: "Women's rights",
      status: 'restricted',
      summary: 'No national legislative vote is held for either women or men.',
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
      summary: 'The Factbook lists a residence requirement for naturalisation of 12 years. Other conditions apply.',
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
      status: 'restricted',
      summary: 'Retained in law, with a longstanding halt to executions.',
      confidence: 'estimate',
    },
  ],
  lawSources: [
    {
      name: 'CIA World Factbook · Brunei',
      url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/east-n-southeast-asia/bx.json',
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
      name: 'Cannabis in Brunei',
      url: 'https://en.wikipedia.org/wiki/Cannabis_in_Brunei',
    },
    {
      name: 'World Federation of Right to Die Societies',
      url: 'https://wfrtds.org/world-map/',
    },
  ],
};
