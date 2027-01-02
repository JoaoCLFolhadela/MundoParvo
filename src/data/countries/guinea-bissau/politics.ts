import type { Politics } from '../../types';
import photo0 from './portraits/horta-inta-a-na-man.jpg';
import photo1 from './portraits/ilidio-vieira-te.jpg';

export const politics: Politics = {
  system: 'Military-led transitional government',
  systemDefinition:
    'Military officers took power in November 2025. The transitional president appointed a prime minister.',
  headOfState: {
    title: 'Transitional President',
    name: 'Horta Inta-A Na Man',
    since: '2025',
    bio: 'Inta-A commanded a presidential guard battalion before becoming Guinea-Bissau’s transitional president.',
    wiki: 'https://en.wikipedia.org/wiki/Horta_Inta-A',
    portrait: photo0,
    portraitCredit: 'Abakar B, CC0',
  },
  headOfGovernment: {
    title: 'Prime Minister',
    name: 'Ilídio Vieira Té',
    since: '2025',
    bio: 'Té trained in law and served as Guinea-Bissau’s finance minister before becoming prime minister.',
    wiki: 'https://en.wikipedia.org/wiki/Il%C3%ADdio_Vieira_T%C3%A9',
    portrait: photo1,
    portraitCredit: 'Xuthoria, CC BY-SA 4.0',
    party: 'Party for Social Renewal',
  },
  parliament: {
    name: "National People's Assembly (2023 result, assembly dissolved)",
    seats: 102,
    lastElection: '2023-06-04',
    nextElection: 'Date unconfirmed',
    source: {
      name: 'Legislative results · Guinea-Bissau',
      url: 'https://data.ipu.org/parliament/gw/GW-LC02/election/GW-LC01-E20230604/',
    },
    parties: [
      {
        short: 'IAPC',
        name: 'Inclusive Alliance Platform/Terra Coalition',
        seats: 54,
        color: '#924838',
        spectrum: -2,
        ideology:
          'The Terra Ranka alliance brought together several parties led by the African Party for the Independence of Guinea and Cape Verde.',
        inGovernment: false,
      },
      {
        short: 'MDAG',
        name: 'Movement for Democratic Alternation (MADEM G.15)',
        seats: 29,
        color: '#355f85',
        spectrum: 0,
        ideology:
          'The movement emerged from divisions within the PAIGC and participated in the 2019 presidential contest.',
        inGovernment: false,
      },
      {
        short: 'PRS',
        name: 'Party for Social Renewal (PRS)',
        seats: 12,
        color: '#589065',
        spectrum: -1,
        ideology:
          'Founded in 1981, the party became an important opposition force after the introduction of multiparty politics.',
        inGovernment: false,
      },
      {
        short: 'BWP',
        name: 'Bissau-Guinean Workers’ Party',
        seats: 6,
        color: '#b58133',
        spectrum: 0,
        ideology: 'Bissau-Guinean Workers’ Party held 6 of 102 seats in the reported result.',
        inGovernment: false,
      },
      {
        short: 'APU-PDGB',
        name: 'Assembly of the People United - Democratic Party of Guinea-Bissau (APU-PDGB)',
        seats: 1,
        color: '#865971',
        spectrum: 0,
        ideology:
          'The party brought together the Assembly of the People United and the Democratic Party of Guinea-Bissau.',
        inGovernment: false,
      },
    ],
  },
  power: {
    holders: [
      {
        name: 'Transitional President',
        role: 'Head of state',
        detail: 'Military officers took power in November 2025. The transitional president appointed a prime minister.',
      },
      {
        name: 'Prime Minister',
        role: 'Head of government',
        detail: 'Leads the executive and coordinates the work of ministers.',
      },
      {
        name: "National People's Assembly (2023 result, assembly dissolved)",
        role: 'Legislature',
        detail: 'The 2023 election results predate the dissolution of the assembly and the 2025 military takeover.',
      },
      {
        name: 'Supreme Court',
        role: 'Judiciary',
        detail: 'Hears appeals and interprets the law within its jurisdiction.',
      },
    ],
    source: {
      name: 'Government · Guinea-Bissau',
      url: 'https://en.wikipedia.org/wiki/Politics_of_Guinea-Bissau',
    },
  },
  ideas: [
    {
      title: 'Civilian rule',
      text: 'Military interventions have repeatedly disrupted elected institutions.',
    },
    {
      title: 'Cashews',
      text: 'Farm incomes depend heavily on the export price of raw nuts.',
    },
    {
      title: 'Island services',
      text: 'Residents of the Bijagós depend on boats for access to mainland services.',
    },
    {
      title: 'Executive authority',
      text: 'Military officers took power in November 2025. The transitional president appointed a prime minister.',
    },
    {
      title: 'Representation',
      text: 'The 2023 election results predate the dissolution of the assembly and the 2025 military takeover.',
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
      status: 'legal',
      summary:
        'The government reports that abortion requires the woman’s consent, an appropriate clinical facility and a qualified professional.',
      confidence: 'estimate',
    },
    {
      topic: "Women's rights",
      status: 'restricted',
      summary: 'The Constitution provides equality, but the Civil Code identifies the husband as head of the family. A 2011 law prohibits female genital mutilation.',
      source: { name: 'African Development Bank', url: 'https://www.afdb.org/sites/default/files/documents/projects-and-operations/cdn_guineabissau_revised_final.pdf' },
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
      summary: 'The 1993 drug law penalises unauthorised possession and use.',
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
      status: 'unverified',
      summary: 'The current rules on family reunification have not been verified.',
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
      name: 'World Factbook · Guinea-Bissau',
      url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/africa/pu.json',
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
      name: 'Guinea-Bissau · Abortion',
      url: 'https://achpr.au.int/sites/default/files/files/2026-09/engguine-bissau-combined-periodic-report-1988-2025.pdf',
    },
    {
      name: 'Guinea-Bissau · Gender self-identification',
      url: 'https://2021-2025.state.gov/reports/2023-country-reports-on-human-rights-practices/guinea-bissau/',
    },
    {
      name: 'Guinea-Bissau · Drug possession',
      url: 'https://sherloc.unodc.org/cld/es/legislation/gnb/decret-loi_no._176_relative_aux_stupefiants/articles_1-16/decloi_1_76.html',
    },
  ],
};
