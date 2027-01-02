import type { Politics } from '../../types';
import photo0 from '../united-states/portraits/trump.jpg';
import photo1 from './portraits/jenniffer-gonzalez-colon.jpg';

export const politics: Politics = {
  system: 'US territory with elected territorial government',
  systemDefinition:
    'Residents elect a governor and a bicameral legislature. The US federal government retains authority over territorial status.',
  headOfState: {
    title: 'US President',
    name: 'Donald Trump',
    since: '2025',
    bio: 'Trump served a first presidential term from 2017 to 2021.',
    wiki: 'https://en.wikipedia.org/wiki/Donald_Trump',
    portrait: photo0,
    portraitCredit: 'Daniel Torok (White House), Public domain',
  },
  headOfGovernment: {
    title: 'Governor',
    name: 'Jenniffer González-Colón',
    since: '2025',
    bio: 'González-Colón served as Puerto Rico’s resident commissioner in the US Congress from 2017 to 2025.',
    wiki: 'https://en.wikipedia.org/wiki/Jenniffer_Gonz%C3%A1lez-Col%C3%B3n',
    portrait: photo1,
    portraitCredit: 'PoliticsPR20, Public domain',
    party: 'New Progressive Party',
  },
  parliament: {
    name: 'House of Representatives',
    seats: 53,
    lastElection: '2024-11-05',
    nextElection: 'Date unconfirmed',
    source: {
      name: 'Legislative results · Puerto Rico',
      url: 'https://www.mcvpr.com/newsroom/publications/2024_Certified_PR_Election_Results',
    },
    parties: [
      {
        short: 'NPP',
        name: 'New Progressive Party',
        seats: 36,
        color: '#924838',
        spectrum: 0,
        ideology: 'The party advocates Puerto Rican statehood within the United States.',
        inGovernment: true,
      },
      {
        short: 'PDP',
        name: 'Popular Democratic Party',
        seats: 13,
        color: '#355f85',
        spectrum: 0,
        ideology:
          'Founded by Luis Muñoz Marín, the party has historically supported Puerto Rico’s commonwealth status.',
        inGovernment: false,
      },
      {
        short: 'Proyecto Dignidad',
        name: 'Proyecto Dignidad',
        seats: 1,
        color: '#589065',
        spectrum: 2,
        ideology: 'The party emphasises socially conservative positions and Christian values in Puerto Rican politics.',
        inGovernment: false,
      },
      {
        short: 'PRIP',
        name: 'Puerto Rican Independence Party',
        seats: 3,
        color: '#b58133',
        spectrum: -2,
        ideology:
          'Founded in 1946, the party advocates independence for Puerto Rico and supports social-democratic policies.',
        inGovernment: false,
      },
    ],
  },
  power: {
    holders: [
      {
        name: 'US President',
        role: 'Head of state',
        detail:
          'Residents elect a governor and a bicameral legislature. The US federal government retains authority over territorial status.',
      },
      {
        name: 'Governor',
        role: 'Head of government',
        detail: 'Directs the territorial executive and proposes a budget to the legislature.',
      },
      {
        name: 'House of Representatives',
        role: 'Legislature',
        detail:
          'New Progressive Party won majorities in both chambers. Additional minority seats were allocated after certification.',
      },
      {
        name: 'Supreme Court of Puerto Rico',
        role: 'Judiciary',
        detail: 'Hears appeals and interprets the law within its jurisdiction.',
      },
    ],
    source: {
      name: 'Government · Puerto Rico',
      url: 'https://en.wikipedia.org/wiki/Politics_of_Puerto_Rico',
    },
  },
  ideas: [
    {
      title: 'Political status',
      text: 'Statehood, independence and forms of association compete in debates over the island’s future.',
    },
    {
      title: 'Debt',
      text: 'A federal oversight board has broad powers over fiscal plans and budgets.',
    },
    {
      title: 'Electricity',
      text: 'Hurricane damage and outages have made grid reliability a central political issue.',
    },
    {
      title: 'Executive authority',
      text: 'Residents elect a governor and a bicameral legislature. The US federal government retains authority over territorial status.',
    },
    {
      title: 'Representation',
      text: 'New Progressive Party won majorities in both chambers. Additional minority seats were allocated after certification.',
    },
  ],
  laws: [
    {
      topic: 'Same-sex marriage',
      status: 'legal',
      summary: 'Same-sex couples can marry under local law.',
      confidence: 'estimate',
    },
    {
      topic: 'Abortion',
      status: 'legal',
      summary:
        'Abortion is available without a statutory gestational limit according to the provider law guide. Patients under 15 require parental consent.',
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
      status: 'unverified',
      summary: 'The current rules on gender self-identification have not been verified.',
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
      status: 'restricted',
      summary:
        'Medical cannabis is permitted under licence. Unauthorised possession of controlled substances is punishable under Title 24, section 2404.',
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
      status: 'unverified',
      summary: 'The current rules on citizenship have not been verified.',
      confidence: 'estimate',
    },
    {
      topic: 'Family reunification',
      status: 'unverified',
      summary: 'The current rules on family reunification have not been verified.',
      confidence: 'estimate',
    },
    {
      topic: 'Death penalty',
      status: 'restricted',
      summary:
        'The territorial constitution prohibits capital punishment. Federal law can apply in federal prosecutions.',
      confidence: 'estimate',
    },
  ],
  lawSources: [
    {
      name: 'World Factbook · Puerto Rico',
      url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/central-america-n-caribbean/rq.json',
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
      name: 'Puerto Rico · Abortion',
      url: 'https://www.abortionfinder.org/abortion-guides-by-state/abortion-in-puerto-rico',
    },
    {
      name: 'Puerto Rico · Drug possession',
      url: 'https://law.justia.com/codes/puerto-rico/title-twenty-four/part-v/chapter-111/subchapter-iv/2404/',
    },
  ],
};
