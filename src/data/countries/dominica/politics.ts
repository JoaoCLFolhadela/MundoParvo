import type { Politics } from '../../types';
import photo0 from './portraits/sylvanie-burton.jpg';
import photo1 from './portraits/roosevelt-skerrit.jpg';

export const politics: Politics = {
  system: 'Parliamentary republic',
  systemDefinition: 'Parliament elects a largely ceremonial president. The prime minister leads the cabinet.',
  headOfState: {
    title: 'President',
    name: 'Sylvanie Burton',
    since: '2023',
    bio: 'Burton previously worked in the public service, including as permanent secretary in the environment ministry.',
    wiki: 'https://en.wikipedia.org/wiki/Sylvanie_Burton',
    portrait: photo0,
    portraitCredit: 'U.S. Embassy Bridgetown, Public domain',
  },
  headOfGovernment: {
    title: 'Prime Minister',
    name: 'Roosevelt Skerrit',
    since: '2004',
    bio: 'Skerrit taught before entering parliament as the representative for Vieille Case in 2000.',
    wiki: 'https://en.wikipedia.org/wiki/Roosevelt_Skerrit',
    portrait: photo1,
    portraitCredit: '[mjones], CC BY-SA 3.0',
    party: 'Dominica Labour Party',
  },
  parliament: {
    name: 'House of Assembly (elected seats)',
    seats: 21,
    lastElection: '2026-12-16',
    nextElection: 'Date unconfirmed',
    source: {
      name: 'Legislative results · Dominica',
      url: 'https://data.ipu.org/parliament/DM/DM-LC01/election/DM-LC01-E20261216/',
    },
    parties: [
      {
        short: 'DLP',
        name: 'Dominica Labour Party (DLP)',
        seats: 16,
        color: '#924838',
        spectrum: -1,
        ideology: 'The party has long been associated with labour politics and has governed Dominica since 2000.',
        inGovernment: true,
      },
      {
        short: 'UWP',
        name: 'United Workers Party (UWP)',
        seats: 4,
        color: '#355f85',
        spectrum: 0,
        ideology: 'The party emerged in 1964 as an alliance of groups opposed to the Saint Lucia Labour Party.',
        inGovernment: false,
      },
      {
        short: 'Independents',
        name: 'Independents',
        seats: 1,
        color: '#589065',
        spectrum: 0,
        ideology: 'Independents held 1 of 21 seats in the reported result.',
        inGovernment: false,
      },
    ],
    composition: 'complete',
  },
  power: {
    holders: [
      {
        name: 'President',
        role: 'Head of state',
        detail: 'Parliament elects a largely ceremonial president. The prime minister leads the cabinet.',
      },
      {
        name: 'Prime Minister',
        role: 'Head of government',
        detail: 'Leads the executive and coordinates the work of ministers.',
      },
      {
        name: 'House of Assembly (elected seats)',
        role: 'Legislature',
        detail: 'Dominica Labour Party won 16 seats, United Workers Party 4 and independents 1.',
      },
      {
        name: 'Eastern Caribbean Supreme Court',
        role: 'Judiciary',
        detail: 'Hears appeals and interprets the law within its jurisdiction.',
      },
    ],
    source: {
      name: 'Government · Dominica',
      url: 'https://en.wikipedia.org/wiki/Politics_of_Dominica',
    },
  },
  ideas: [
    {
      title: 'Storm recovery',
      text: 'Rebuilding after Hurricane Maria brought stronger construction standards into focus.',
    },
    {
      title: 'Energy',
      text: 'Geothermal development could reduce dependence on imported fuel.',
    },
    {
      title: 'Kalinago Territory',
      text: 'The elected Kalinago Council has a distinct role in managing communal land.',
    },
    {
      title: 'Executive authority',
      text: 'Parliament elects a largely ceremonial president. The prime minister leads the cabinet.',
    },
    {
      title: 'Representation',
      text: 'Dominica Labour Party won 16 seats, United Workers Party 4 and independents 1.',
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
      summary:
        'Abortion remains criminalised. In July 2026 the High Court ordered exceptions beyond saving the woman’s life, including rape, incest and severe fatal fetal abnormality. Legislative changes are pending.',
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
      status: 'banned',
      summary: 'The 2023 human rights report found no legal process for changing gender markers on official documents.',
      source: { name: 'US Department of State Human Rights Report', url: 'https://2021-2025.state.gov/wp-content/uploads/2024/02/528267-DOMINICA-2023-HUMAN-RIGHTS-REPORT.pdf#page=14' },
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
        'The 2020 amendment exempts possession of up to 28 g of cannabis or cannabis resin. Larger quantities remain unlawful.',
      confidence: 'estimate',
    },
    {
      topic: 'Face coverings',
      status: 'unverified',
      summary: 'The 2026 Carnival Order requires masked participants to register and display a number tag. Masks may be worn only between 8 a.m. and 6 p.m. on Carnival days.',
      source: { name: 'Dominica Carnival Order 2026', url: 'https://natureisle.news/wp-content/uploads/2026/02/Carnival-Order-2026.pdf' },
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
      status: 'unverified',
      summary: 'The current rules on family reunification have not been verified.',
      confidence: 'estimate',
    },
    {
      topic: 'Death penalty',
      status: 'legal',
      summary: 'Capital punishment remains in law. This does not indicate how often it is used.',
      confidence: 'estimate',
    },
  ],
  lawSources: [
    {
      name: 'World Factbook · Dominica',
      url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/central-america-n-caribbean/do.json',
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
      name: 'Dominica · Abortion',
      url: 'https://hbto.euclid.int/country/?c=dm',
    },
    {
      name: 'Dominica · Drug possession',
      url: 'https://www.news.gov.dm/news/news-items/decriminalization-of-possession-and-use-of-1-ounce-of-marijuana',
    },
  ],
};
