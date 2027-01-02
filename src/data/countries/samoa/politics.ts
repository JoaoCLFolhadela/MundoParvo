import type { Politics } from '../../types';
import photo0 from './portraits/tuimalealiifano-vaaletoa-sualauvi-ii.jpg';
import photo1 from './portraits/laaulialemalietoa-leuatea-polataivao-fosi-schmidt.jpg';

export const politics: Politics = {
  system: 'Parliamentary republic',
  systemDefinition:
    'Parliament elects the head of state. The prime minister leads a cabinet supported by a parliamentary majority.',
  headOfState: {
    title: 'Head of State',
    name: 'Tuimalealiʻifano Vaʻaletoʻa Sualauvi II',
    since: '2017',
    bio: 'Tuimalealiʻifano worked as a lawyer and held positions in Samoa’s Attorney-General’s Office before becoming head of state.',
    wiki: 'https://en.wikipedia.org/wiki/Tuimalealiifano_Vaaletoa_Sualauvi_II',
    portrait: photo0,
    portraitCredit: 'Government House, Department of the Prime Minister and Cabinet, CC0',
  },
  headOfGovernment: {
    title: 'Prime Minister',
    name: 'Laʻaulialemalietoa Leuatea Polātaʻivao Fosi Schmidt',
    since: '2025',
    bio: 'Schmidt served as Samoa’s minister of agriculture and fisheries before becoming prime minister.',
    wiki: "https://en.wikipedia.org/wiki/La'aulialemalietoa_Leuatea_Polataivao_Fosi_Schmidt",
    portrait: photo1,
    portraitCredit: 'Mel Adams/DFAT, CC BY 4.0',
    party: 'Faʻatuatua i le Atua Samoa ua Tasi',
  },
  parliament: {
    name: 'Legislative Assembly (initial result before petitions)',
    seats: 51,
    lastElection: '2025-08-29',
    nextElection: 'Date unconfirmed',
    source: {
      name: 'Legislative results · Samoa',
      url: 'https://samoacapitalradio.co.nz/samoa/eng-fast-party-secures-a-clear-parliamentary-majority-of-30-seats-in-parliament-after-official-count/',
    },
    parties: [
      {
        short: 'FAST',
        name: 'FAST',
        seats: 30,
        color: '#924838',
        spectrum: 0,
        ideology:
          'The party emerged from a split in Samoa’s Human Rights Protection Party and formed government after the 2021 election.',
        inGovernment: true,
      },
      {
        short: 'HRPP',
        name: 'HRPP',
        seats: 14,
        color: '#355f85',
        spectrum: 0,
        ideology: 'The party dominated Samoan politics for decades before losing power in 2021.',
        inGovernment: false,
      },
      {
        short: 'SUP',
        name: 'Samoa Uniting Party',
        seats: 3,
        color: '#589065',
        spectrum: 0,
        ideology: 'Samoa Uniting Party held 3 of 51 seats in the reported result.',
        inGovernment: false,
      },
      {
        short: 'Independents',
        name: 'Independents',
        seats: 4,
        color: '#b58133',
        spectrum: 0,
        ideology: 'Independents held 4 of 51 seats in the reported result.',
        inGovernment: false,
      },
    ],
  },
  power: {
    holders: [
      {
        name: 'Head of State',
        role: 'Head of state',
        detail:
          'Parliament elects the head of state. The prime minister leads a cabinet supported by a parliamentary majority.',
      },
      {
        name: 'Prime Minister',
        role: 'Head of government',
        detail: 'Leads the executive and coordinates the work of ministers.',
      },
      {
        name: 'Legislative Assembly (initial result before petitions)',
        role: 'Legislature',
        detail:
          'FAST won 30 of the initial 51 seats in the snap election. Subsequent petitions and by-elections changed the composition.',
      },
      {
        name: 'Court of Appeal',
        role: 'Judiciary',
        detail: 'Hears appeals and interprets the law within its jurisdiction.',
      },
    ],
    source: {
      name: 'Government · Samoa',
      url: 'https://en.wikipedia.org/wiki/Politics_of_Samoa',
    },
  },
  ideas: [
    {
      title: 'Village government',
      text: 'Village councils and chiefly titles connect local governance with national politics.',
    },
    {
      title: 'Representation',
      text: 'Reserved arrangements seek to secure a minimum share of women in parliament.',
    },
    {
      title: 'Labour migration',
      text: 'Seasonal work overseas brings remittances and can reduce the workforce available to villages.',
    },
    {
      title: 'Executive authority',
      text: 'Parliament elects the head of state. The prime minister leads a cabinet supported by a parliamentary majority.',
    },
    {
      title: 'Representation',
      text: 'FAST won 30 of the initial 51 seats in the snap election. Subsequent petitions and by-elections changed the composition.',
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
        'The WHO policy database records lawful grounds including saving the woman’s life, preserving physical health, preserving mental health.',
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
      summary: 'ILGA lists legal gender recognition as unavailable, with no self-identification procedure.',
      source: { name: 'ILGA World Database', url: 'https://database.ilga.org/samoa-lgbti' },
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
      summary: 'Possession of illicit or dangerous drugs, including cannabis, is an offence according to Samoa Police.',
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
      summary: 'The Factbook reports a naturalisation residence requirement of 5 years. Additional conditions apply.',
      confidence: 'estimate',
    },
    {
      topic: 'Family reunification',
      status: 'restricted',
      summary: 'Family reunion or support is a temporary resident visa category. Marriage or partnership alone does not automatically confer residence.',
      source: { name: 'Samoa Immigration Act 2020', url: 'https://www.ag.gov.ws/wp-content/uploads/2024/02/Immigration-Act-2020.pdf' },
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
      name: 'World Factbook · Samoa',
      url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/australia-oceania/ws.json',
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
      name: 'Samoa · Abortion',
      url: 'https://abortion-policies.srhr.org/country/samoa/',
    },
    {
      name: 'Samoa · Drug possession',
      url: 'https://www.samoapolice.ws/your-safety/alcohol-drugs/',
    },
  ],
};
