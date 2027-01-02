import type { Politics } from '../../types';
import photo0 from './portraits/serdar-berdimuhamedow.jpg';

export const politics: Politics = {
  system: 'Presidential republic',
  systemDefinition:
    'The president directs the government and appoints ministers. A separate People’s Council has extensive constitutional powers.',
  headOfState: {
    title: 'President',
    name: 'Serdar Berdimuhamedow',
    since: '2022',
    bio: 'Berd Berdimuhamedow was a deputy chairman of the Cabinet of Ministers before becoming president in 2022.',
    wiki: 'https://en.wikipedia.org/wiki/Serdar_Berdimuhamedow',
    portrait: photo0,
    portraitCredit: 'Cabinet Public Relations Office of the Cabinet Secretariat, CC BY 4.0',
  },
  headOfGovernment: {
    title: 'President',
    name: 'Serdar Berdimuhamedow',
    since: '2022',
    bio: 'Berd Berdimuhamedow was a deputy chairman of the Cabinet of Ministers before becoming president in 2022.',
    wiki: 'https://en.wikipedia.org/wiki/Serdar_Berdimuhamedow',
    portrait: photo0,
    portraitCredit: 'Cabinet Public Relations Office of the Cabinet Secretariat, CC BY 4.0',
    party: 'Democratic Party of Turkmenistan',
  },
  parliament: {
    name: 'Mejlis',
    seats: 125,
    lastElection: '2023-03-26',
    nextElection: 'Date unconfirmed',
    source: {
      name: 'Legislative results · Turkmenistan',
      url: 'https://data.ipu.org/parliament/TM/TM-LC01/election/TM-LC01-E20230326/',
    },
    parties: [
      {
        short: 'DPT',
        name: 'Democratic Party of Turkmenistan (DPT)',
        seats: 65,
        color: '#924838',
        spectrum: 0,
        ideology:
          'The former Communist Party of the Turkmen SSR became the ruling Democratic Party after independence.',
        inGovernment: true,
      },
      {
        short: 'GT',
        name: 'Groups of citizens of Turkmenistan',
        seats: 28,
        color: '#355f85',
        spectrum: 0,
        ideology: 'Groups of citizens of Turkmenistan held 28 of 125 seats in the reported result.',
        inGovernment: false,
      },
      {
        short: 'Agrarian Party',
        name: 'Agrarian Party',
        seats: 24,
        color: '#589065',
        spectrum: 0,
        ideology: 'The party was established in 2014 to represent agricultural interests.',
        inGovernment: false,
      },
      {
        short: 'PIE',
        name: 'Party of Industrialists and Entrepreneurs',
        seats: 8,
        color: '#b58133',
        spectrum: 0,
        ideology: 'The party was founded in 2012 to represent private businesses and entrepreneurs.',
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
          'The president directs the government and appoints ministers. A separate People’s Council has extensive constitutional powers.',
      },
      {
        name: 'Mejlis',
        role: 'Legislature',
        detail: 'Democratic Party of Turkmenistan won 65 seats.',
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
      name: 'Government · Turkmenistan',
      url: 'https://en.wikipedia.org/wiki/Politics_of_Turkmenistan',
    },
  },
  ideas: [
    {
      title: 'Neutrality',
      text: 'Permanent neutrality is a central principle of foreign policy.',
    },
    {
      title: 'Gas exports',
      text: 'Pipeline routes determine access to overseas customers.',
    },
    {
      title: 'Irrigation',
      text: 'Cotton and wheat farming depend on water diverted from regional rivers.',
    },
    {
      title: 'Executive authority',
      text: 'The president directs the government and appoints ministers. A separate People’s Council has extensive constitutional powers.',
    },
    {
      title: 'Representation',
      text: 'Democratic Party of Turkmenistan won 65 seats.',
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
        'The WHO policy database records lawful grounds including preserving the woman’s health, economic or social reasons.',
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
      source: { name: 'ILGA World Database', url: 'https://database.ilga.org/turkmenistan-lgbti' },
      confidence: 'estimate',
    },
    {
      topic: 'Assisted dying',
      status: 'unverified',
      summary: 'Article 106 of the Criminal Code penalises inducing another person to commit suicide or attempt it.',
      source: { name: 'Penal or criminal code', url: 'https://radseclexis.stimson.org/wp-content/uploads/2026/03/Criminal-Code-of-Turkmenistan-English.pdf' },
      confidence: 'estimate',
    },
    {
      topic: 'Drug possession',
      status: 'restricted',
      summary: 'Unauthorized possession of small amounts without intent to sell may incur an administrative fine or detention. Repeat offences can be criminal.',
      source: { name: 'Turkmenistan Ministry of Justice', url: 'https://minjust.gov.tm/ru/hukuk/merkezi/hukuk/768' },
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
      summary: 'The government reports that family visas may be issued on request to reunite with migrants, for the duration of the migrant\'s stay.',
      source: { name: 'Turkmenistan government review, UN ESCAP', url: 'https://www.unescap.org/sites/default/d8files/event-documents/Turkmenistan_Voluntary%20GCM%20Review_ENG.pdf' },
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
      name: 'World Factbook · Turkmenistan',
      url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/central-asia/tx.json',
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
      name: 'Turkmenistan · Abortion',
      url: 'https://abortion-policies.srhr.org/country/turkmenistan/',
    },
  ],
};
