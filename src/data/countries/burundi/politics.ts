import type { Politics } from '../../types';
import photo0 from './portraits/evariste-ndayishimiye.jpg';
import photo1 from './portraits/nestor-ntahontuye.jpg';

export const politics: Politics = {
  system: 'Presidential republic',
  systemDefinition:
    'The president directs national policy. The prime minister coordinates the government under the president.',
  headOfState: {
    title: 'President',
    name: 'Évariste Ndayishimiye',
    since: '2020',
    bio: 'A former army officer and ruling-party secretary general, he was elected president in 2020 with 68.7% of the vote.',
    portrait: photo0,
    portraitCredit: 'Lukasz Kobus / European Commission, CC BY 4.0',
    wiki: 'https://en.wikipedia.org/wiki/Évariste_Ndayishimiye',
  },
  headOfGovernment: {
    title: 'Prime Minister',
    name: 'Nestor Ntahontuye',
    since: '2025',
    bio: 'A public finance specialist, he previously served as minister of finance. He was appointed prime minister in August 2025.',
    portrait: photo1,
    portraitCredit: 'Xuthoria, CC BY-SA 4.0',
    wiki: 'https://en.wikipedia.org/wiki/Nestor_Ntahontuye',
    party: 'CNDD-FDD',
  },
  parliament: {
    name: 'National Assembly',
    seats: 111,
    lastElection: 'June 2025',
    nextElection: '2030 expected',
    source: {
      name: 'Inter-Parliamentary Union · Burundi election',
      url: 'https://data.ipu.org/parliament/BI/BI-LC01/election/BI-LC01-E20250605/',
    },
    parties: [
      {
        short: 'CNDD-FDD',
        name: 'National Council for the Defence of Democracy – Forces for the Defence of Democracy',
        seats: 100,
        ideology: 'Nationalist governing party',
        spectrum: 0,
        inGovernment: true,
        color: '#924838',
      },
      {
        short: 'Co-opted',
        name: 'Co-opted members',
        seats: 11,
        ideology: 'Additional members for constitutional representation rules',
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
        detail: 'The president directs national policy. The prime minister coordinates the government under the president.',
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
        name: 'Senate',
        role: 'Institutional role',
        detail: 'The Senate reviews legislation and approves the prime minister’s appointment.',
      },
      {
        name: 'Constitutional Court',
        role: 'Judiciary',
        detail: 'Hears appeals under the national judicial system.',
      },
    ],
    source: {
      name: 'Burundi · Office of the Prime Minister',
      url: 'https://primature.gov.bi/wp-content/uploads/2026/04/biographie_se_premier_ministre_burundi.pdf',
    },
  },
  ideas: [
    {
      title: 'Fuel',
      text: 'Foreign currency shortages can disrupt fuel supplies.',
    },
    {
      title: 'Food',
      text: 'High prices put pressure on households.',
    },
    {
      title: 'Representation',
      text: 'Ethnic and gender quotas shape the composition of Parliament.',
    },
    {
      title: 'Trade',
      text: 'Relations with neighbouring countries affect cross-border commerce.',
    },
    {
      title: 'Coffee',
      text: 'Export earnings depend on production and world prices.',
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
        'A physician may intervene to prevent otherwise unavoidable death or serious permanent injury to health under specified safeguards.',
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
      summary: 'ILGA reports no legal procedure for recognising a transgender identity; changing documents to reflect it may expose a person to forgery charges.',
      source: { name: 'ILGA World Database', url: 'https://database.ilga.org/legal-gender-recognition' },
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
        'The ministerial list includes cannabis resin and extracts. Penal Code article 506 prohibits possession of classified drugs except under prescribed conditions.',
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
      summary: 'Burundi\'s immigration law includes the spouse and legal dependants of a foreigner authorized to stay among eligible family members.',
      source: { name: 'Burundi National Assembly, Law No. 25 of 2021', url: 'https://assemblee.bi/wp-content/uploads/2024/01/n%C2%B025-du-5-novembre-2021.pdf' },
      confidence: 'estimate',
    },
    {
      topic: 'Death penalty',
      status: 'banned',
      summary: 'Abolished for all crimes.',
      confidence: 'estimate',
    },
  ],
  lawSources: [
    {
      name: 'CIA World Factbook · Burundi',
      url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/africa/by.json',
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
      name: 'Reproductive health law · Burundi',
      url: 'https://glac-juris.africa/wp-content/uploads/2026/01/Burundi-Code-2017-penal.pdf#page=105',
    },
    {
      name: 'Burundi Official Gazette · ministerial order on controlled substances',
      url: 'https://amategeko.gov.bi/wp-content/uploads/2021/03/BOB_1quater-2021.pdf',
    },
  ],
};
