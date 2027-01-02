import type { Politics } from '../../types';
import photo0 from '../jamaica/portraits/charles-iii.jpg';
import photo1 from './portraits/godwin-friday.jpg';

export const politics: Politics = {
  system: 'Parliamentary constitutional monarchy',
  systemDefinition:
    'The monarch is represented by a governor-general. An elected majority supports the prime minister.',
  headOfState: {
    title: 'King',
    name: 'Charles III',
    since: '2022',
    bio: 'Charles served as Prince of Wales from 1958 until his accession in 2022 and trained in the Royal Navy.',
    wiki: 'https://en.wikipedia.org/wiki/Charles_III',
    portrait: photo0,
    portraitCredit: 'White House, Public domain',
  },
  headOfGovernment: {
    title: 'Prime Minister',
    name: 'Godwin Friday',
    since: '2025',
    bio: 'Friday represented the Northern Grenadines in parliament and served as opposition leader before becoming prime minister.',
    wiki: 'https://en.wikipedia.org/wiki/Godwin_Friday',
    portrait: photo1,
    portraitCredit: 'Lula Oficial, CC BY-SA 4.0',
    party: 'New Democratic Party',
  },
  parliament: {
    name: 'House of Assembly (elected seats)',
    seats: 15,
    lastElection: '2025-11-27',
    nextElection: 'Date unconfirmed',
    source: {
      name: 'Legislative results · Saint Vincent and the Grenadines',
      url: 'https://election.gov.vc/',
    },
    parties: [
      {
        short: 'NDP',
        name: 'New Democratic Party',
        seats: 14,
        color: '#924838',
        spectrum: 0,
        ideology:
          'Founded in 1975, the party has generally supported a market-oriented economy and served in government from 1984 to 2001.',
        inGovernment: true,
      },
      {
        short: 'ULP',
        name: 'Unity Labour Party',
        seats: 1,
        color: '#355f85',
        spectrum: -2,
        ideology:
          'The party was formed in 1994 through a merger of the Labour Party and the Movement for National Unity.',
        inGovernment: false,
      },
    ],
    composition: 'complete',
  },
  power: {
    holders: [
      {
        name: 'King',
        role: 'Head of state',
        detail: 'The monarch is represented by a governor-general. An elected majority supports the prime minister.',
      },
      {
        name: 'Stanley Kendrick John',
        role: 'Governor-General',
        detail: 'Represents the monarch and carries out constitutional duties on the advice of ministers.',
      },
      {
        name: 'Prime Minister',
        role: 'Head of government',
        detail: 'Leads the executive and coordinates the work of ministers.',
      },
      {
        name: 'House of Assembly (elected seats)',
        role: 'Legislature',
        detail: 'New Democratic Party won 14 of 15 elected seats and Unity Labour Party 1.',
      },
      {
        name: 'Eastern Caribbean Supreme Court',
        role: 'Judiciary',
        detail: 'Hears appeals and interprets the law within its jurisdiction.',
      },
    ],
    source: {
      name: 'Government · Saint Vincent and the Grenadines',
      url: 'https://en.wikipedia.org/wiki/Politics_of_Saint_Vincent_and_the_Grenadines',
    },
  },
  ideas: [
    {
      title: 'Volcano recovery',
      text: 'The 2021 eruption displaced residents and damaged farms in the north.',
    },
    {
      title: 'Inter-island links',
      text: 'Ferries connect the Grenadines to public services in Kingstown.',
    },
    {
      title: 'Farm incomes',
      text: 'Producers have diversified beyond the former dependence on banana exports.',
    },
    {
      title: 'Executive authority',
      text: 'The monarch is represented by a governor-general. An elected majority supports the prime minister.',
    },
    {
      title: 'Representation',
      text: 'New Democratic Party won 14 of 15 elected seats and Unity Labour Party 1.',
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
        'The Criminal Code permits abortion in an approved facility for risk to life or health, serious disability in the child, rape or incest.',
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
      source: { name: 'US Department of State Human Rights Report', url: 'https://2021-2025.state.gov/reports/2023-country-reports-on-human-rights-practices/saint-vincent-and-the-grenadines/' },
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
      summary: 'Recreational cannabis possession remains an offence, although small amounts have a reduced penalty. Patients with valid medical authorization may possess prescribed cannabis.',
      source: { name: 'Saint Vincent Medicinal Cannabis Authority', url: 'https://mca.vc/wp-content/uploads/2021/03/Consumer-Information-Cannabis.pdf' },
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
      summary: 'The Factbook reports a naturalisation residence requirement of 7 years. Additional conditions apply.',
      confidence: 'estimate',
    },
    {
      topic: 'Family reunification',
      status: 'restricted',
      summary: 'Qualifying CARICOM nationals moving under enhanced free movement arrangements may include spouses and eligible dependants when registering, with proof of relationship.',
      source: { name: 'Saint Vincent and the Grenadines Ministry of Foreign Affairs', url: 'https://www.foreign.gov.vc/foreign/images/PDFDocuments/CSME-FAQ.pdf' },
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
      name: 'World Factbook · Saint Vincent and the Grenadines',
      url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/central-america-n-caribbean/vc.json',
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
      name: 'Saint Vincent and the Grenadines · Abortion',
      url: 'https://hbto.euclid.int/country/?c=vc',
    },
  ],
};
