import type { Politics } from '../../types';
import photo0 from './portraits/thongloun-sisoulith.jpg';
import photo1 from './portraits/saleumxay-kommasith.jpg';

export const politics: Politics = {
  system: 'One-party republic',
  systemDefinition: 'The party sets policy and the National Assembly elects the president and approves the prime minister.',
  headOfState: {
    title: 'President',
    name: 'Thongloun Sisoulith',
    since: '2021',
    bio: 'A former foreign minister and prime minister, he became party general secretary in 2021. The National Assembly elected him president that year.',
    portrait: photo0,
    portraitCredit: 'Office of the President of Russia, CC BY 4.0',
    wiki: 'https://en.wikipedia.org/wiki/Thongloun_Sisoulith',
  },
  headOfGovernment: {
    title: 'Prime Minister',
    name: 'Saleumxay Kommasith',
    since: '2026',
    bio: 'A career diplomat, he represented Laos at the United Nations. He served as foreign minister and deputy prime minister before taking office in October 2026.',
    portrait: photo1,
    portraitCredit: '首相官邸ホームページ, CC BY 4.0',
    wiki: 'https://en.wikipedia.org/wiki/Saleumxay_Kommasith',
    party: 'Lao People’s Revolutionary Party',
  },
  parliament: {
    name: 'National Assembly · 2026 election',
    seats: 175,
    lastElection: 'February 2026',
    nextElection: '2031 expected',
    source: {
      name: 'Legislature · 2026 Laotian parliamentary election',
      url: 'https://en.wikipedia.org/wiki/2026_Laotian_parliamentary_election',
    },
    parties: [
      {
        short: 'LPRP',
        name: 'Lao People’s Revolutionary Party',
        seats: 169,
        ideology: 'Marxist-Leninist ruling party',
        spectrum: -2,
        inGovernment: true,
        color: '#924838',
      },
      {
        short: 'Ind',
        name: 'Independents',
        seats: 6,
        ideology: 'Approved candidates outside the party',
        spectrum: 0,
        inGovernment: false,
        color: '#355f85',
      },
    ],
    composition: 'single-party',
  },
  power: {
    holders: [
      {
        name: 'President',
        role: 'Head of state',
        detail: 'The party sets policy and the National Assembly elects the president and approves the prime minister.',
      },
      {
        name: 'Prime Minister',
        role: 'Head of government',
        detail: 'Leads the cabinet and coordinates the work of ministers.',
      },
      {
        name: 'National Assembly · 2026 election',
        role: 'Legislature',
        detail: 'The elected chamber debates legislation and scrutinises government spending.',
      },
      {
        name: 'Party Politburo',
        role: 'Institutional role',
        detail: 'Sets strategic priorities across government.',
      },
      {
        name: 'People’s Supreme Court',
        role: 'Judiciary',
        detail: 'Hears appeals from the lower courts.',
      },
    ],
    source: {
      name: 'CIA World Factbook · Laos',
      url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/east-n-southeast-asia/la.json',
    },
  },
  ideas: [
    {
      title: 'River power',
      text: 'Who gains from electricity exports and who pays for resettlement?',
    },
    {
      title: 'Debt',
      text: 'Foreign currency repayments compete with public spending.',
    },
    {
      title: 'Rail',
      text: 'The rail link to China changes which towns can reach export markets.',
    },
    {
      title: 'Unexploded ordnance',
      text: 'Clearance decisions determine which fields can be farmed safely.',
    },
    {
      title: 'Forests',
      text: 'Plantation concessions can overlap with village land.',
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
      summary: 'Limited exceptions apply under medical rules.',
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
      summary: 'The 2023 human rights report states that individuals could not change gender markers on official documents.',
      source: { name: 'US Department of State Human Rights Report', url: 'https://2021-2025.state.gov/wp-content/uploads/2024/02/528267_LAOS-2023-HUMAN-RIGHTS-REPORT.pdf#page=29' },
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
      summary: 'The Factbook lists a residence requirement for naturalisation of 10 years. Other conditions apply.',
      confidence: 'estimate',
    },
    {
      topic: 'Family reunification',
      status: 'restricted',
      summary: 'Laos issues a spouse visa to foreign nationals legally married to Lao citizens. Labour visas also cover family members of qualifying workers.',
      source: { name: 'Lao Department of Immigration', url: 'https://immigration.gov.la/en/visas/' },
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
      name: 'CIA World Factbook · Laos',
      url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/east-n-southeast-asia/la.json',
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
      name: 'Cannabis in Laos',
      url: 'https://en.wikipedia.org/wiki/Cannabis_in_Laos',
    },
    {
      name: 'World Federation of Right to Die Societies',
      url: 'https://wfrtds.org/world-map/',
    },
  ],
};
