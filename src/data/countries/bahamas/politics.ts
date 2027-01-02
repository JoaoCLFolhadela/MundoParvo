import type { Politics } from '../../types';
import photo0 from '../jamaica/portraits/charles-iii.jpg';
import photo1 from './portraits/philip-davis.jpg';

export const politics: Politics = {
  system: 'Constitutional monarchy',
  systemDefinition:
    'A governor-general represents the monarch and appoints the leader able to command a majority in the House.',
  headOfState: {
    title: 'King',
    name: 'Charles III',
    since: '2022',
    bio: 'He succeeded Elizabeth II in September 2022. A governor-general represents him in the Bahamas.',
    portrait: photo0,
    portraitCredit: 'White House, Public domain',
    wiki: 'https://en.wikipedia.org/wiki/Charles_III',
  },
  headOfGovernment: {
    title: 'Prime Minister',
    name: 'Philip Davis',
    since: '2021',
    bio: 'A lawyer who represented Cat Island, he previously served as deputy prime minister. His party retained a majority in 2026.',
    portrait: photo1,
    portraitCredit: 'Palácio do Planalto from Brasilia, Brasil, CC BY 2.0',
    wiki: 'https://en.wikipedia.org/wiki/Philip_Davis_(Bahamian_politician)',
    party: 'Progressive Liberal Party',
  },
  parliament: {
    name: 'House of Assembly · 2026 election',
    seats: 41,
    lastElection: 'May 2026',
    nextElection: '2031 expected',
    source: {
      name: 'Legislature · 2026 Bahamian general election',
      url: 'https://en.wikipedia.org/wiki/2026_Bahamian_general_election',
    },
    parties: [
      {
        short: 'PLP',
        name: 'Progressive Liberal Party',
        seats: 33,
        ideology: 'Centre-left, social development',
        spectrum: -1,
        inGovernment: true,
        color: '#924838',
      },
      {
        short: 'FNM',
        name: 'Free National Movement',
        seats: 8,
        ideology: 'Market-oriented reform',
        spectrum: 1,
        inGovernment: false,
        color: '#355f85',
      },
      {
        short: 'COI',
        name: 'Coalition of Independents',
        seats: 0,
        ideology: 'National sovereignty',
        spectrum: 0,
        inGovernment: false,
        color: '#589065',
      },
      {
        short: 'Ind',
        name: 'Independents',
        seats: 0,
        ideology: 'Unaffiliated candidates',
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
        detail: 'A governor-general represents the monarch and appoints the leader able to command a majority in the House.',
      },
      {
        name: 'Prime Minister',
        role: 'Head of government',
        detail: 'Leads the cabinet and coordinates the work of ministers.',
      },
      {
        name: 'House of Assembly · 2026 election',
        role: 'Legislature',
        detail: 'The elected chamber debates legislation and scrutinises government spending.',
      },
      {
        name: 'Senate',
        role: 'Institutional role',
        detail: 'Appointed members review legislation.',
      },
      {
        name: 'Judicial Committee of the Privy Council',
        role: 'Judiciary',
        detail: 'Hears appeals from the lower courts.',
      },
    ],
    source: {
      name: 'CIA World Factbook · Bahamas',
      url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/central-america-n-caribbean/bf.json',
    },
  },
  ideas: [
    {
      title: 'Island services',
      text: 'Small settlements face high costs for clinics and schools.',
    },
    {
      title: 'Storm recovery',
      text: 'Building standards affect the cost of rebuilding.',
    },
    {
      title: 'Tourism',
      text: 'Cruise traffic strains infrastructure in Nassau.',
    },
    {
      title: 'Citizenship',
      text: 'Parents face different rules for passing nationality to children.',
    },
    {
      title: 'Electricity',
      text: 'Imported fuel makes power costs vulnerable to global prices.',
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
      summary: 'Limited grounds include saving the pregnant person’s life.',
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
      summary: 'The 2023 human rights report states that the law did not allow changes to gender markers on official documents.',
      source: { name: 'US Department of State Human Rights Report', url: 'https://2021-2025.state.gov/reports/2023-country-reports-on-human-rights-practices/thebahamas/' },
      confidence: 'estimate',
    },
    {
      topic: 'Assisted dying',
      status: 'banned',
      summary: 'The Penal Code makes abetting another person’s suicide an offence whether or not the suicide is completed.',
      source: { name: 'Bahamas Penal Code', url: 'https://laws.bahamas.gov.bs/cms/images/LEGISLATION/PRINCIPAL/1873/1873-0015/1873-0015_1.pdf' },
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
      summary: 'The Factbook lists a residence requirement for naturalisation of 6-9 years. Other conditions apply.',
      confidence: 'estimate',
    },
    {
      topic: 'Family reunification',
      status: 'restricted',
      summary: 'Annual residence is available to qualifying spouses or dependants of Bahamian citizens or permit holders. A resident spouse permit may be issued to a Bahamian citizen\'s spouse.',
      source: { name: 'Bahamas High Commission London', url: 'https://www.bahamashclondon.net/information-on-residence/' },
      confidence: 'estimate',
    },
    {
      topic: 'Death penalty',
      status: 'legal',
      summary: 'Capital punishment remains in law. This classification does not establish recent use.',
      confidence: 'estimate',
    },
  ],
  lawSources: [
    {
      name: 'CIA World Factbook · Bahamas',
      url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/central-america-n-caribbean/bf.json',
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
      name: 'Cannabis in Bahamas',
      url: 'https://en.wikipedia.org/wiki/Cannabis_in_Bahamas',
    },
    {
      name: 'World Federation of Right to Die Societies',
      url: 'https://wfrtds.org/world-map/',
    },
  ],
};
