import type { Politics } from '../../types';
import photo0 from './portraits/adama-barrow.jpg';

export const politics: Politics = {
  system: 'Presidential republic',
  systemDefinition: 'The elected president heads the executive and appoints ministers. The National Assembly passes laws.',
  headOfState: {
    title: 'President',
    name: 'Adama Barrow',
    since: '2017',
    bio: 'A former property businessman, he won the 2016 election and took office in 2017. He secured a third term in December 2026 with 39.3% of the vote.',
    portrait: photo0,
    portraitCredit: 'Марсель Бадышкин, CC BY 4.0',
    wiki: 'https://en.wikipedia.org/wiki/Adama_Barrow',
  },
  headOfGovernment: {
    title: 'President',
    name: 'Adama Barrow',
    since: '2017',
    bio: 'A former property businessman, he won the 2016 election and took office in 2017. He secured a third term in December 2026 with 39.3% of the vote.',
    portrait: photo0,
    portraitCredit: 'Марсель Бадышкин, CC BY 4.0',
    wiki: 'https://en.wikipedia.org/wiki/Adama_Barrow',
    party: 'National People’s Party',
  },
  parliament: {
    name: 'National Assembly',
    seats: 58,
    lastElection: 'April 2022',
    nextElection: '2027 expected',
    source: {
      name: 'Inter-Parliamentary Union · Gambia election',
      url: 'https://data.ipu.org/parliament/GM/GM-LC01/election/GM-LC01-E20220409/',
    },
    parties: [
      {
        short: 'NPP',
        name: 'National People’s Party',
        seats: 18,
        ideology: 'Presidential development agenda',
        spectrum: 0,
        inGovernment: true,
        color: '#924838',
      },
      {
        short: 'UDP',
        name: 'United Democratic Party',
        seats: 15,
        ideology: 'Democratic reform',
        spectrum: 0,
        inGovernment: false,
        color: '#355f85',
      },
      {
        short: 'NRP',
        name: 'National Reconciliation Party',
        seats: 4,
        ideology: 'National reconciliation',
        spectrum: 0,
        inGovernment: false,
        color: '#589065',
      },
      {
        short: 'APRC',
        name: 'Alliance for Patriotic Re-Orientation and Construction',
        seats: 2,
        ideology: 'Supporters of former president Jammeh',
        spectrum: 0,
        inGovernment: false,
        color: '#b58133',
      },
      {
        short: 'PDOIS',
        name: 'People’s Democratic Organisation for Independence and Socialism',
        seats: 2,
        ideology: 'Socialist and democratic reform',
        spectrum: -2,
        inGovernment: false,
        color: '#865971',
      },
      {
        short: 'Ind',
        name: 'Independents',
        seats: 12,
        ideology: 'Unaffiliated candidates',
        spectrum: 0,
        inGovernment: false,
        color: '#619998',
      },
      {
        short: 'App',
        name: 'Presidential appointees',
        seats: 5,
        ideology: 'Members appointed by the president',
        spectrum: 0,
        inGovernment: false,
        color: '#75624d',
      },
    ],
  },
  power: {
    holders: [
      {
        name: 'President',
        role: 'Head of state',
        detail: 'The elected president heads the executive and appoints ministers. The National Assembly passes laws.',
      },
      {
        name: 'National Assembly',
        role: 'Legislature',
        detail: 'Members debate legislation and the budget.',
      },
      {
        name: 'Vice President',
        role: 'Institutional role',
        detail: 'Assists the president and acts in the event of a vacancy.',
      },
      {
        name: 'Supreme Court',
        role: 'Judiciary',
        detail: 'Hears appeals under the national judicial system.',
      },
    ],
    source: {
      name: 'Australian DFAT · Gambia heads of government',
      url: 'https://www.dfat.gov.au/geo/heads-of-government/gambia',
    },
  },
  ideas: [
    {
      title: 'Term limits',
      text: 'Attempts to introduce presidential term limits have stalled.',
    },
    {
      title: 'Migration',
      text: 'Youth unemployment shapes decisions to leave by sea.',
    },
    {
      title: 'Debt',
      text: 'Debt servicing competes with public investment.',
    },
    {
      title: 'Groundnuts',
      text: 'Farmers depend on rainfall and access to export markets.',
    },
    {
      title: 'Electricity',
      text: 'Reliable supply remains important to households and businesses.',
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
      summary:
        'The 2025 Criminal Offences Act includes exceptions for threats to life, rape, incest and certain fetal conditions.',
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
      summary: 'The 2022 human rights report found no legal process for changing gender markers on official documents.',
      source: { name: 'US Department of State Human Rights Report', url: 'https://2021-2025.state.gov/reports/2022-country-reports-on-human-rights-practices/the-gambia/' },
      confidence: 'estimate',
    },
    {
      topic: 'Assisted dying',
      status: 'banned',
      summary: 'The 2025 Criminal Offences Act includes an offence of aiding suicide.',
      source: { name: 'Criminal Offences Act 2025', url: 'https://faolex.fao.org/docs/pdf/gam246694.pdf' },
      confidence: 'estimate',
    },
    {
      topic: 'Drug possession',
      status: 'banned',
      summary: 'The Drug Control Act lists cannabis and cannabis resin. Possession without a valid licence is an offence.',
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
      summary: 'The Immigration Act provides for dependants\' names to be endorsed on an immigrant\'s residential permit, giving them permit status.',
      source: { name: 'Gambia Immigration Act', url: 'https://security-legislation.gm/wp-content/uploads/2022/05/IMMIGRATION-ACT-2.pdf' },
      confidence: 'estimate',
    },
    {
      topic: 'Death penalty',
      status: 'restricted',
      summary:
        'The 2025 reforms removed the death penalty for murder and treason. Armed forces and anti-terrorism laws still provide for it.',
      confidence: 'estimate',
    },
  ],
  lawSources: [
    {
      name: 'CIA World Factbook · The Gambia',
      url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/africa/ga.json',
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
      name: 'Gambia National Human Rights Commission · death penalty',
      url: 'https://www.gm-nhrc.org/download-file/e21bcd91-5058-11f1-afa6-02a8a26af761',
    },
    {
      name: 'Reproductive health law · Gambia',
      url: 'https://www.law.cornell.edu/gender-justice/resource/Criminal_Offenses_Act_of_2025_Gambia',
    },
    {
      name: 'Gambia Drug Control Act · section 35 and schedules',
      url: 'https://security-legislation.gm/wp-content/uploads/2022/06/DROG-CONTROL-ACT.pdf',
    },
  ],
};
