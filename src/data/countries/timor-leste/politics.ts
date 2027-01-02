import type { Politics } from '../../types';
import photo0 from './portraits/jose-ramos-horta.jpg';
import photo1 from './portraits/xanana-gusmao.jpg';

export const politics: Politics = {
  system: 'Semi-presidential republic',
  systemDefinition:
    'The president appoints the prime minister following parliamentary elections. The cabinet runs everyday government.',
  headOfState: {
    title: 'President',
    name: 'José Ramos-Horta',
    since: '2022',
    bio: 'Ramos-Horta served as a spokesman for the East Timorese resistance and shared the 1996 Nobel Peace Prize.',
    wiki: 'https://en.wikipedia.org/wiki/Jos%C3%A9_Ramos-Horta',
    portrait: photo0,
    portraitCredit: 'timor-leste.gov.tl, Public domain',
  },
  headOfGovernment: {
    title: 'Prime Minister',
    name: 'Xanana Gusmão',
    since: '2023',
    bio: 'Gusmão led the East Timorese resistance and served as the country’s first president from 2002 to 2007.',
    wiki: 'https://en.wikipedia.org/wiki/Xanana_Gusm%C3%A3o',
    portrait: photo1,
    portraitCredit: '首相官邸ホームページ, CC BY 4.0',
    party: 'National Congress for Timorese Reconstruction',
  },
  parliament: {
    name: 'National Parliament',
    seats: 65,
    lastElection: '2023-05-21',
    nextElection: 'Date unconfirmed',
    source: {
      name: 'Legislative results · Timor-Leste',
      url: 'https://pt.tatoli.tl/2023/06/05/tribunal-de-recurso-valida-resultados-eleitorais/',
    },
    parties: [
      {
        short: 'CNRT',
        name: 'CNRT',
        seats: 31,
        color: '#924838',
        spectrum: 0,
        ideology:
          'Xanana Gusmão’s party has played a central role in post-independence Timor-Leste’s coalition politics.',
        inGovernment: true,
      },
      {
        short: 'FRETILIN',
        name: 'FRETILIN',
        seats: 19,
        color: '#355f85',
        spectrum: -2,
        ideology:
          'The left-wing nationalist movement led Timor-Leste’s independence struggle against Indonesian occupation.',
        inGovernment: false,
      },
      {
        short: 'Democratic Party',
        name: 'Democratic Party',
        seats: 6,
        color: '#589065',
        spectrum: 0,
        ideology:
          'The party emerged from a split in the Social Democratic Party in 2001 and has participated in coalition governments.',
        inGovernment: true,
      },
      {
        short: 'KHUNTO',
        name: 'KHUNTO',
        seats: 5,
        color: '#b58133',
        spectrum: 0,
        ideology: 'The party has roots in the martial arts group Korka and advocates national development and unity.',
        inGovernment: false,
      },
      {
        short: 'PLP',
        name: 'PLP',
        seats: 4,
        color: '#865971',
        spectrum: 0,
        ideology: 'Former president Taur Matan Ruak founded the party in 2015.',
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
          'The president appoints the prime minister following parliamentary elections. The cabinet runs everyday government.',
      },
      {
        name: 'Prime Minister',
        role: 'Head of government',
        detail: 'Leads the executive and coordinates the work of ministers.',
      },
      {
        name: 'National Parliament',
        role: 'Legislature',
        detail: 'National Congress for Timorese Reconstruction won 31 seats.',
      },
      {
        name: 'Court of Appeal',
        role: 'Judiciary',
        detail: 'Hears appeals and interprets the law within its jurisdiction.',
      },
    ],
    source: {
      name: 'Government · Timor-Leste',
      url: 'https://en.wikipedia.org/wiki/Politics_of_Timor-Leste',
    },
  },
  ideas: [
    {
      title: 'Petroleum Fund',
      text: 'Withdrawals from oil savings finance a large share of public spending.',
    },
    {
      title: 'Maritime resources',
      text: 'The location of processing facilities matters for jobs and infrastructure.',
    },
    {
      title: 'Rural access',
      text: 'Mountain roads connect coffee-growing communities to ports and markets.',
    },
    {
      title: 'Executive authority',
      text: 'The president appoints the prime minister following parliamentary elections. The cabinet runs everyday government.',
    },
    {
      title: 'Representation',
      text: 'National Congress for Timorese Reconstruction won 31 seats.',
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
      status: 'banned',
      summary: 'Article 144 of the Penal Code criminalises inciting or assisting suicide when it is attempted or completed.',
      source: { name: 'Penal or criminal code', url: 'https://www.mj.gov.tl/jornal/lawsTL/RDTL-Law/RDTL-Decree-Laws/Decree%20Law%2019-2009.pdf' },
      confidence: 'estimate',
    },
    {
      topic: 'Drug possession',
      status: 'banned',
      summary:
        'Illicit possession for personal use is punishable by up to six months in prison or a fine under article 26. Occasional users may be exempted from punishment.',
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
      summary: 'Article 70 recognizes reunification for specified relatives of Timorese citizens and qualifying foreign residents; applicants require valid residence authorization where applicable.',
      source: { name: 'Timor-Leste Law on Migration and Asylum', url: 'https://migracao.gov.tl/pdf/LIA%202017%20English.pdf' },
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
      name: 'World Factbook · Timor-Leste',
      url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/east-n-southeast-asia/tt.json',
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
      name: 'Timor-Leste · Abortion',
      url: 'https://abortion-policies.srhr.org/country/timor-leste/',
    },
    {
      name: 'Timor-Leste · Gender self-identification',
      url: 'https://2021-2025.state.gov/reports/2023-country-reports-on-human-rights-practices/timor-leste/',
    },
    {
      name: 'Timor-Leste · Drug possession',
      url: 'https://mj.gov.tl/jornal/public/docs/2017/traducao/Traducao_Lei_Combate_Droga%20final_1.pdf',
    },
  ],
};
