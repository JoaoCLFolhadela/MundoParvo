import type { Politics } from '../../types';
import photo0 from './portraits/charles-iii.jpg';
import photo1 from './portraits/johnny-briceno.jpg';

export const politics: Politics = {
  system: 'Constitutional monarchy',
  systemDefinition:
    'The governor-general represents the king. Cabinet relies on the support of the elected House of Representatives.',
  headOfState: {
    title: 'King',
    name: 'Charles III',
    since: '8 September 2022',
    bio: 'He succeeded Elizabeth II. A governor-general represents the monarch in each Commonwealth realm outside the United Kingdom.',
    portrait: photo0,
    portraitCredit: 'White House, Public domain',
    wiki: 'https://en.wikipedia.org/wiki/Charles_III',
  },
  headOfGovernment: {
    title: 'Prime Minister',
    name: 'Johnny Briceño',
    since: '12 November 2020',
    bio: 'He represented Orange Walk Central and served as deputy prime minister before leading the PUP to victory.',
    portrait: photo1,
    portraitCredit: 'Palácio do Planalto from Brasilia, Brasil, CC BY 2.0',
    wiki: 'https://en.wikipedia.org/wiki/Johnny_Briceño',
    party: 'People’s United Party',
  },
  parliament: {
    name: 'House of Representatives',
    seats: 31,
    lastElection: 'March 2025',
    nextElection: 'By 2030',
    source: {
      name: 'Election results · 2025 Belizean general election',
      url: 'https://en.wikipedia.org/wiki/2025_Belizean_general_election',
    },
    parties: [
      {
        short: 'PUP',
        name: 'People’s United Party',
        seats: 26,
        ideology: 'Centre-left',
        spectrum: -1,
        inGovernment: true,
        color: '#924838',
      },
      {
        short: 'UDP–TP',
        name: 'United Democratic Party – Tracy Panton',
        seats: 3,
        ideology: 'Opposition faction at the election',
        spectrum: 0,
        inGovernment: false,
        color: '#355f85',
      },
      {
        short: 'UDP–S',
        name: 'United Democratic Party – Shyne',
        seats: 2,
        ideology: 'Opposition faction at the election',
        spectrum: 0,
        inGovernment: false,
        color: '#589065',
      },
      {
        short: 'BJM',
        name: 'Belizeans Justice Movement',
        seats: 0,
        ideology: 'Minor party',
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
          'The governor-general represents the king. Cabinet relies on the support of the elected House of Representatives.',
      },
      {
        name: 'Prime Minister',
        role: 'Head of government',
        detail: 'Leads the cabinet and coordinates the work of ministers.',
      },
      {
        name: 'House of Representatives',
        role: 'Legislature',
        detail: 'The elected chamber debates legislation and scrutinises government spending.',
      },
      {
        name: 'Senate',
        role: 'Institutional role',
        detail: 'Members appointed on advice from government, opposition and civil society review bills.',
      },
      {
        name: 'Caribbean Court of Justice',
        role: 'Judiciary',
        detail: 'Belize uses this regional court as its final court of appeal.',
      },
    ],
    source: {
      name: 'CIA World Factbook · Belize',
      url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/central-america-n-caribbean/bh.json',
    },
  },
  ideas: [
    {
      title: 'Territory',
      text: 'The dispute with Guatemala has gone before the International Court of Justice.',
    },
    {
      title: 'Reef protection',
      text: 'Fishing and tourism both depend on healthy coral.',
    },
    {
      title: 'Maya land',
      text: 'Customary land tenure remains a major issue in Toledo District.',
    },
    {
      title: 'Disaster planning',
      text: 'Hurricanes shape building standards and evacuation planning.',
    },
    {
      title: 'Language',
      text: 'Schools teach in English in a country where many families use Kriol or Spanish at home.',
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
      summary: 'The Criminal Code permits termination on specified health and fetal grounds.',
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
      summary: 'Private possession of up to ten grams of cannabis is decriminalised under specified conditions.',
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
      summary: 'A resident can apply for a dependent permit for an immediate family member if adequate accommodation can be provided.',
      source: { name: 'Belize Immigration Department', url: 'https://immigration.gov.bz/permits/dependent-permit/' },
      confidence: 'estimate',
    },
    {
      topic: 'Death penalty',
      status: 'legal',
      summary: 'Capital punishment remains in law. This does not indicate the frequency of executions.',
      confidence: 'estimate',
    },
  ],
  lawSources: [
    {
      name: 'CIA World Factbook · Belize',
      url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/central-america-n-caribbean/bh.json',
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
      name: 'Cannabis in Belize',
      url: 'https://en.wikipedia.org/wiki/Cannabis_in_Belize',
    },
    {
      name: 'World Federation of Right to Die Societies',
      url: 'https://wfrtds.org/world-map/',
    },
  ],
};
