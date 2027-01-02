import type { Politics } from '../../types';
import photo0 from './portraits/nikenike-vurobaravu.jpg';
import photo1 from './portraits/jotham-napat.jpg';

export const politics: Politics = {
  system: 'Parliamentary republic',
  systemDefinition:
    'An electoral college chooses the president. Parliament elects the prime minister and can withdraw confidence.',
  headOfState: {
    title: 'President',
    name: 'Nikenike Vurobaravu',
    since: '2022',
    bio: 'Vurobaravu held diplomatic posts, including as Vanuatu’s first resident high commissioner to Fiji.',
    wiki: 'https://en.wikipedia.org/wiki/Nikenike_Vurobaravu',
    portrait: photo0,
    portraitCredit: 'DFAT / Sarah Friend, CC BY 4.0',
  },
  headOfGovernment: {
    title: 'Prime Minister',
    name: 'Jotham Napat',
    since: '2025',
    bio: 'Napat worked as a meteorologist and chaired Vanuatu’s National Disaster Committee in 2015.',
    wiki: 'https://en.wikipedia.org/wiki/Jotham_Napat',
    portrait: photo1,
    portraitCredit: 'Sarah Friend, CC BY 4.0',
    party: 'Leaders Party of Vanuatu',
  },
  parliament: {
    name: 'Parliament',
    seats: 52,
    lastElection: '2025-01-16',
    nextElection: 'Date unconfirmed',
    source: {
      name: 'Legislative results · Vanuatu',
      url: 'https://data.ipu.org/parliament/VU/VU-LC01/election/VU-LC01-E20250116/',
    },
    parties: [
      {
        short: 'LPV',
        name: 'Leaders Party of Vanuatu (LPV)',
        seats: 9,
        color: '#924838',
        spectrum: 0,
        ideology: 'Leaders Party of Vanuatu (LPV) held 9 of 52 seats in the reported result.',
        inGovernment: false,
      },
      {
        short: 'VP',
        name: "Vanua'aku Pati (VP)",
        seats: 7,
        color: '#355f85',
        spectrum: -1,
        ideology:
          'The party grew out of the independence movement and was formerly known as the New Hebrides National Party.',
        inGovernment: false,
      },
      {
        short: 'IG',
        name: 'Iauko Group (IG)',
        seats: 6,
        color: '#589065',
        spectrum: 0,
        ideology: 'Iauko Group (IG) held 6 of 52 seats in the reported result.',
        inGovernment: false,
      },
      {
        short: 'UMP',
        name: 'Union of Moderate Parties (UMP)',
        seats: 6,
        color: '#b58133',
        spectrum: 0,
        ideology:
          'Founded by Maxime Carlot Korman, the party emerged from the more conservative francophone political camp.',
        inGovernment: false,
      },
      {
        short: 'RDP',
        name: 'Rural Development Party (RDP)',
        seats: 6,
        color: '#865971',
        spectrum: 0,
        ideology: 'Rural Development Party (RDP) held 6 of 52 seats in the reported result.',
        inGovernment: false,
      },
      {
        short: 'GJPJPG',
        name: 'Graon mo Jastis Pati (Land and Justice Party, GJP)',
        seats: 5,
        color: '#619998',
        spectrum: 0,
        ideology:
          'The traditionalist party advocates indigenous land rights and greater political participation by young people.',
        inGovernment: false,
      },
      {
        short: 'RMC',
        name: 'Reunification Movement for Change (RMC)',
        seats: 5,
        color: '#75624d',
        spectrum: 0,
        ideology: 'The movement was formed in 2012 through a split from the Union of Moderate Parties.',
        inGovernment: false,
      },
      {
        short: 'GC',
        name: 'Vanuatu Green Confederation Party (GC)',
        seats: 1,
        color: '#938f84',
        spectrum: 0,
        ideology: 'Vanuatu Green Confederation Party (GC) held 1 of 52 seats in the reported result.',
        inGovernment: false,
      },
      {
        short: 'NUP',
        name: 'National United Party (NUP)',
        seats: 1,
        color: '#a96642',
        spectrum: 0,
        ideology: 'National United Party (NUP) held 1 of 52 seats in the reported result.',
        inGovernment: false,
      },
      {
        short: 'Laverwo Party',
        name: 'Laverwo Party',
        seats: 1,
        color: '#655b91',
        spectrum: 0,
        ideology: 'Laverwo Party held 1 of 52 seats in the reported result.',
        inGovernment: false,
      },
      {
        short: 'VPDP',
        name: 'Vanuatu Progressive Development Party (VPDP)',
        seats: 1,
        color: '#9f5b77',
        spectrum: 0,
        ideology: 'The party was founded in 2011 by Robert Bohn Sikol and Peter Mowa.',
        inGovernment: false,
      },
      {
        short: 'NM',
        name: 'Namarakieana Movement',
        seats: 1,
        color: '#924838',
        spectrum: 0,
        ideology: 'Namarakieana Movement held 1 of 52 seats in the reported result.',
        inGovernment: false,
      },
      {
        short: 'NM 13',
        name: 'Nagriamel Movement',
        seats: 1,
        color: '#355f85',
        spectrum: 0,
        ideology:
          'The movement originated as an indigenous land-rights campaign led by Jimmy Stevens before independence.',
        inGovernment: false,
      },
      {
        short: 'NCM',
        name: 'Ngwasoanda Custom Movement (NCM)',
        seats: 1,
        color: '#589065',
        spectrum: 0,
        ideology:
          'The movement participated in the 2025 election in Vanuatu, after which its elected member affiliated with the Leaders Party.',
        inGovernment: false,
      },
      {
        short: 'Independents',
        name: 'Independents',
        seats: 1,
        color: '#b58133',
        spectrum: 0,
        ideology: 'Independents held 1 of 52 seats in the reported result.',
        inGovernment: false,
      },
    ],
  },
  power: {
    holders: [
      {
        name: 'President',
        role: 'Head of state',
        detail:
          'An electoral college chooses the president. Parliament elects the prime minister and can withdraw confidence.',
      },
      {
        name: 'Prime Minister',
        role: 'Head of government',
        detail: 'Leads the executive and coordinates the work of ministers.',
      },
      {
        name: 'Parliament',
        role: 'Legislature',
        detail: 'A coalition formed after the snap election.',
      },
      {
        name: 'Court of Appeal',
        role: 'Judiciary',
        detail: 'Hears appeals and interprets the law within its jurisdiction.',
      },
    ],
    source: {
      name: 'Government · Vanuatu',
      url: 'https://en.wikipedia.org/wiki/Politics_of_Vanuatu',
    },
  },
  ideas: [
    {
      title: 'Custom land',
      text: 'Land is held by customary owners under the constitution.',
    },
    {
      title: 'Coalitions',
      text: 'A fragmented parliament makes confidence votes important to the survival of a cabinet.',
    },
    {
      title: 'Climate diplomacy',
      text: 'Vanuatu led the initiative for an international court opinion on states’ climate obligations.',
    },
    {
      title: 'Executive authority',
      text: 'An electoral college chooses the president. Parliament elects the prime minister and can withdraw confidence.',
    },
    {
      title: 'Representation',
      text: 'A coalition formed after the snap election.',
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
        'The Penal Code allows a defence for termination for good medical reasons. A UNFPA review describes this as including risks to life or health.',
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
      status: 'banned',
      summary: 'Section 116 of the Penal Code makes aiding suicide an offence.',
      source: { name: 'Penal or criminal code', url: 'https://parliament.gov.vu/index.php/bills-laws/archive/509/file' },
      confidence: 'estimate',
    },
    {
      topic: 'Drug possession',
      status: 'banned',
      summary: 'The Dangerous Drugs Act criminalises unlawful possession of cannabis, including for personal use.',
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
      summary: 'Residence visa applicants may include dependent children, subject to category exceptions. Close family visas are available for qualifying relatives.',
      source: { name: 'Vanuatu Immigration Department', url: 'https://immigration.gov.vu/wp-content/uploads/2023/09/APPLICATION_FOR_RESIDENCY_VISA.pdf' },
      confidence: 'estimate',
    },
    {
      topic: 'Death penalty',
      status: 'banned',
      summary: 'Capital punishment has been abolished for all crimes.',
      confidence: 'estimate',
    },
  ],
  lawSources: [
    {
      name: 'World Factbook · Vanuatu',
      url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/australia-oceania/nh.json',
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
      name: 'Vanuatu · Abortion',
      url: 'https://pacific.unfpa.org/sites/default/files/pub-pdf/vanuatu_policy_and_legislative_review_170822.pdf',
    },
    {
      name: 'Vanuatu · Gender self-identification',
      url: 'https://2021-2025.state.gov/reports/2023-country-reports-on-human-rights-practices/vanuatu/',
    },
    {
      name: 'Vanuatu · Drug possession',
      url: 'https://courts.gov.vu/court-activity/judgments/2854',
    },
  ],
};
