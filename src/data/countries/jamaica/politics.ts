import type { Politics } from '../../types';
import photo0 from './portraits/charles-iii.jpg';
import photo1 from './portraits/andrew-holness.jpg';

export const politics: Politics = {
  system: 'Constitutional monarchy',
  systemDefinition:
    'The governor-general represents the king and appoints a prime minister who commands the confidence of the elected House.',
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
    name: 'Andrew Holness',
    since: '3 March 2016',
    bio: 'A former education minister, he first served as prime minister in 2011 and returned in 2016.',
    portrait: photo1,
    portraitCredit: 'U.S. Department of State, Public domain',
    wiki: 'https://en.wikipedia.org/wiki/Andrew_Holness',
    party: 'Jamaica Labour Party',
  },
  parliament: {
    name: 'House of Representatives',
    seats: 63,
    lastElection: 'September 2025',
    nextElection: 'By 2030',
    source: {
      name: 'Election results · 2025 Jamaican general election',
      url: 'https://en.wikipedia.org/wiki/2025_Jamaican_general_election',
    },
    parties: [
      {
        short: 'JLP',
        name: 'Jamaica Labour Party',
        seats: 35,
        ideology: 'Centre-right',
        spectrum: 1,
        inGovernment: true,
        color: '#924838',
      },
      {
        short: 'PNP',
        name: 'People’s National Party',
        seats: 28,
        ideology: 'Social democracy',
        spectrum: -1,
        inGovernment: false,
        color: '#355f85',
      },
      {
        short: 'JPP',
        name: 'Jamaica Progressive Party',
        seats: 0,
        ideology: 'Minor party',
        spectrum: 0,
        inGovernment: false,
        color: '#589065',
      },
      {
        short: 'UIC',
        name: 'United Independents’ Congress',
        seats: 0,
        ideology: 'Limited government',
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
          'The governor-general represents the king and appoints a prime minister who commands the confidence of the elected House.',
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
        detail: 'Appointed senators review bills passed by the House.',
      },
      {
        name: 'Court of Appeal',
        role: 'Judiciary',
        detail: 'Hears appeals from the lower courts.',
      },
    ],
    source: {
      name: 'CIA World Factbook · Jamaica',
      url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/central-america-n-caribbean/jm.json',
    },
  },
  ideas: [
    {
      title: 'Republic',
      text: 'Debate over replacing the monarch also raises the question of how to choose a president.',
    },
    {
      title: 'Violence',
      text: 'Policing and prevention compete for attention in communities affected by gangs.',
    },
    {
      title: 'Debt',
      text: 'Successive governments have pursued lower public debt.',
    },
    {
      title: 'Tourism',
      text: 'Resorts bring foreign exchange while coastal communities seek a larger share of earnings.',
    },
    {
      title: 'Diaspora',
      text: 'Remittances link family budgets to earnings in North America and Britain.',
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
      summary: 'The Offences Against the Person Act criminalises unlawful termination.',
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
      summary: 'The 2023 human rights report found no legal process for changing gender markers on official documents.',
      source: { name: 'US Department of State Human Rights Report', url: 'https://2021-2025.state.gov/wp-content/uploads/2024/02/528267_JAMAICA-2023-HUMAN-RIGHTS-REPORT.pdf#page=25' },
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
      summary: 'Small amounts of cannabis attract a ticket rather than a criminal conviction.',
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
      summary:
        'The Factbook lists a residence requirement for naturalisation of 4 out of the previous 5 years. Other conditions apply.',
      confidence: 'estimate',
    },
    {
      topic: 'Family reunification',
      status: 'restricted',
      summary: 'Foreign nationals who are not working may seek an extension of stay as a dependant of a spouse or parent who works in Jamaica.',
      source: { name: 'Jamaica Passport, Immigration and Citizenship Agency', url: 'https://www.pica.gov.jm/immigration/extension-of-stays' },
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
      name: 'CIA World Factbook · Jamaica',
      url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/central-america-n-caribbean/jm.json',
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
      name: 'Cannabis in Jamaica',
      url: 'https://en.wikipedia.org/wiki/Cannabis_in_Jamaica',
    },
    {
      name: 'World Federation of Right to Die Societies',
      url: 'https://wfrtds.org/world-map/',
    },
  ],
};
