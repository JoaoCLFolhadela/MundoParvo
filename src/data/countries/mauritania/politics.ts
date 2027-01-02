import type { Politics } from '../../types';
import photo0 from './portraits/mohamed-ould-cheikh-el-ghazouani.jpg';
import photo1 from './portraits/moktar-ould-djay.jpg';

export const politics: Politics = {
  system: 'Presidential republic',
  systemDefinition:
    'The president appoints a prime minister to direct government action. The National Assembly passes legislation.',
  headOfState: {
    title: 'President',
    name: 'Mohamed Ould Cheikh El Ghazouani',
    since: '2019',
    bio: 'A former army chief and defence minister, he became president in 2019. He was re-elected in 2024 with 56.12% of the vote.',
    portrait: photo0,
    portraitCredit: 'The White House, Public domain',
    wiki: 'https://en.wikipedia.org/wiki/Mohamed_Ould_Cheikh_El_Ghazouani',
  },
  headOfGovernment: {
    title: 'Prime Minister',
    name: 'Moktar Ould Djay',
    since: '2024',
    bio: 'A former finance minister and presidential chief of staff, he became prime minister in August 2024. He was reappointed in October 2026.',
    portrait: photo1,
    portraitCredit: 'Madar - مدار, CC BY 3.0',
    wiki: 'https://en.wikipedia.org/wiki/Mokhtar_Ould_Djay',
    party: 'El Insaf',
  },
  parliament: {
    name: 'National Assembly',
    seats: 176,
    lastElection: 'May 2023',
    nextElection: '2028 expected',
    source: {
      name: 'Inter-Parliamentary Union · Mauritania election',
      url: 'https://data.ipu.org/parliament/MR/MR-LC01/election/MR-LC01-E20230513/',
    },
    parties: [
      {
        short: 'Insaf',
        name: 'El Insaf',
        seats: 107,
        ideology: 'Presidential governing party',
        spectrum: 0,
        inGovernment: true,
        color: '#924838',
      },
      {
        short: 'Tewassoul',
        name: 'National Rally for Reform and Development',
        seats: 11,
        ideology: 'Islamist opposition',
        spectrum: 1,
        inGovernment: false,
        color: '#355f85',
      },
      {
        short: 'Hope',
        name: 'Hope Mauritania',
        seats: 7,
        ideology: 'Political party',
        spectrum: 0,
        inGovernment: false,
        color: '#589065',
      },
      {
        short: 'AND',
        name: 'National Democratic Alliance',
        seats: 6,
        ideology: 'Political party',
        spectrum: 0,
        inGovernment: false,
        color: '#b58133',
      },
      {
        short: 'Karama',
        name: 'El Karama',
        seats: 5,
        ideology: 'Political party',
        spectrum: 0,
        inGovernment: false,
        color: '#865971',
      },
      {
        short: 'Others',
        name: 'Other parties',
        seats: 40,
        ideology: 'Seats won by other parties',
        spectrum: 0,
        inGovernment: false,
        color: '#619998',
      },
    ],
  },
  power: {
    holders: [
      {
        name: 'President',
        role: 'Head of state',
        detail:
          'The president appoints a prime minister to direct government action. The National Assembly passes legislation.',
      },
      {
        name: 'Prime Minister',
        role: 'Head of government',
        detail: 'Coordinates government business and the work of ministers.',
      },
      {
        name: 'National Assembly',
        role: 'Legislature',
        detail: 'Members debate legislation and the budget.',
      },
      {
        name: 'Constitutional Council',
        role: 'Institutional role',
        detail: 'Reviews the constitutionality of legislation and oversees electoral disputes.',
      },
      {
        name: 'Supreme Court',
        role: 'Judiciary',
        detail: 'Hears appeals under the national judicial system.',
      },
    ],
    source: {
      name: 'Australian DFAT · Mauritania heads of government',
      url: 'https://www.dfat.gov.au/geo/heads-of-government/mauritania',
    },
  },
  ideas: [
    {
      title: 'Mining',
      text: 'Iron ore exports are important to government revenue.',
    },
    {
      title: 'Fishing',
      text: 'Access agreements influence the value retained from fisheries.',
    },
    {
      title: 'Migration',
      text: 'Border policy affects workers and people seeking refuge.',
    },
    {
      title: 'Desert water',
      text: 'Urban growth increases demand for scarce water.',
    },
    {
      title: 'Land rights',
      text: 'Slavery’s legacy and unequal access to land remain political concerns.',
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
      summary: 'The reproductive health law provides a life-saving exception on specialist prescription.',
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
      summary: 'The 2022 human rights report states that people could not change gender markers on legal documents.',
      source: { name: 'US Department of State Human Rights Report', url: 'https://2021-2025.state.gov/wp-content/uploads/2023/02/415610_MAURITANIA-2022-HUMAN-RIGHTS-REPORT.pdf#page=24' },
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
      status: 'banned',
      summary:
        'French official travel guidance identifies cannabis as a controlled drug and warns that possession can lead to prosecution.',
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
      summary: 'The minister has discretion to authorize family reunification under the Aliens Control Act; IOM reports no clear procedure.',
      source: { name: 'IOM Migration Governance Indicators', url: 'https://publications.iom.int/system/files/pdf/mgi_mauritania_2019.pdf' },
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
      name: 'CIA World Factbook · Mauritania',
      url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/africa/mr.json',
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
      name: 'World Federation of Right to Die Societies',
      url: 'https://wfrtds.org/world-map/',
    },
    {
      name: 'Reproductive health law · Mauritania',
      url: 'https://hbto.euclid.int/country/?c=mr',
    },
    {
      name: 'France Diplomatie · Mauritania local law',
      url: 'https://www.diplomatie.gouv.fr/fr/information-par-pays/mauritanie/conseils-aux-voyageurs-informations-utiles',
    },
  ],
};
