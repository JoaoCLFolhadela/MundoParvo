import type { Politics } from '../../types';
import photo0 from './portraits/azali-assoumani.jpg';

export const politics: Politics = {
  system: 'Presidential republic',
  systemDefinition: 'The president leads the Union government. Each of the three islands has its own governor.',
  headOfState: {
    title: 'President',
    name: 'Azali Assoumani',
    since: '2016',
    bio: 'Assoumani trained at Morocco’s Royal Military Academy and served as chief of staff of the Comorian army.',
    wiki: 'https://en.wikipedia.org/wiki/Azali_Assoumani',
    portrait: photo0,
    portraitCredit: 'U.S. Department of State, Public domain',
  },
  headOfGovernment: {
    title: 'President',
    name: 'Azali Assoumani',
    since: '2016',
    bio: 'Assoumani trained at Morocco’s Royal Military Academy and served as chief of staff of the Comorian army.',
    wiki: 'https://en.wikipedia.org/wiki/Azali_Assoumani',
    portrait: photo0,
    portraitCredit: 'U.S. Department of State, Public domain',
    party: 'Convention for the Renewal of the Comoros',
  },
  parliament: {
    name: 'Assembly of the Union',
    seats: 33,
    lastElection: '2025-01-12',
    nextElection: 'Date unconfirmed',
    source: {
      name: 'Legislative results · Comoros',
      url: 'https://data.ipu.org/parliament/KM/KM-LC01/election/KM-LC01-E20250112',
    },
    parties: [
      {
        short: 'CRC',
        name: 'Convention for the Renewal of the Comoros (CRC)',
        seats: 31,
        color: '#924838',
        spectrum: 0,
        ideology: 'Azali Assoumani founded the party in 2018, following his return to the presidency.',
        inGovernment: true,
      },
      {
        short: 'PARI',
        name: 'Party for the Reform of Institutions (PARI)',
        seats: 1,
        color: '#355f85',
        spectrum: 0,
        ideology: 'Party for the Reform of Institutions (PARI) held 1 of 33 seats in the reported result.',
        inGovernment: false,
      },
      {
        short: 'Independents',
        name: 'Independents',
        seats: 1,
        color: '#589065',
        spectrum: 0,
        ideology: 'Independents held 1 of 33 seats in the reported result.',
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
        detail: 'The president leads the Union government. Each of the three islands has its own governor.',
      },
      {
        name: 'Assembly of the Union',
        role: 'Legislature',
        detail: 'Convention for the Renewal of the Comoros won 31 of 33 seats.',
      },
      {
        name: 'Supreme Court',
        role: 'Judiciary',
        detail: 'Hears appeals and interprets the law within its jurisdiction.',
      },
      {
        name: 'Cabinet',
        role: 'Executive departments',
        detail: 'Ministers direct individual departments under the president.',
      },
    ],
    source: {
      name: 'Government · Comoros',
      url: 'https://en.wikipedia.org/wiki/Politics_of_Comoros',
    },
  },
  ideas: [
    {
      title: 'Island autonomy',
      text: 'The balance between the Union government and the individual islands has changed under successive constitutions.',
    },
    {
      title: 'Mayotte',
      text: 'Comoros claims the island, which France administers.',
    },
    {
      title: 'Inter-island travel',
      text: 'Shipping links shape the cost of moving food and passengers among the islands.',
    },
    {
      title: 'Executive authority',
      text: 'The president leads the Union government. Each of the three islands has its own governor.',
    },
    {
      title: 'Representation',
      text: 'Convention for the Renewal of the Comoros won 31 of 33 seats.',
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
      summary: 'The WHO policy database records lawful grounds including saving the woman’s life.',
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
      status: 'restricted',
      summary:
        'The US State Department’s 2023 human rights report records no legal procedure for changing gender markers on official documents.',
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
      status: 'banned',
      summary: 'Illicit possession is a criminal offence under the 2020 Penal Code. Drug offences can lead to imprisonment and heavy fines.',
      source: { name: 'UK FCDO', url: 'https://www.gov.uk/foreign-travel-advice/comoros/safety-and-security' },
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
      summary: 'The Factbook reports a naturalisation residence requirement of 10 years. Additional conditions apply.',
      confidence: 'estimate',
    },
    {
      topic: 'Family reunification',
      status: 'restricted',
      summary: 'IOM reports family reunification is limited to holders of diplomatic or service visas, including qualifying spouses and relatives.',
      source: { name: 'IOM Migration Governance Indicators', url: 'https://publications.iom.int/system/files/pdf/MGI-Comoros-2021_0.pdf' },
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
      name: 'World Factbook · Comoros',
      url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/africa/cn.json',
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
      name: 'Comoros · Abortion',
      url: 'https://abortion-policies.srhr.org/country/comoros/',
    },
    {
      name: 'Comoros · Gender self-identification',
      url: 'https://2021-2025.state.gov/reports/2023-country-reports-on-human-rights-practices/comoros/',
    },
  ],
};
