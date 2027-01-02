import type { Politics } from '../../types';
import photo0 from './portraits/isaias-afwerki.jpg';

export const politics: Politics = {
  system: 'One-party presidential republic',
  systemDefinition:
    'The president leads both the government and the sole permitted political party. National elections have not taken place since independence.',
  headOfState: {
    title: 'President',
    name: 'Isaias Afwerki',
    since: '1993',
    bio: 'Isaias led the Eritrean People’s Liberation Front during the struggle for independence.',
    wiki: 'https://en.wikipedia.org/wiki/Isaias_Afwerki',
    portrait: photo0,
    portraitCredit: 'Kremlin.ru, CC BY 4.0',
  },
  headOfGovernment: {
    title: 'President',
    name: 'Isaias Afwerki',
    since: '1993',
    bio: 'Isaias led the Eritrean People’s Liberation Front during the struggle for independence.',
    wiki: 'https://en.wikipedia.org/wiki/Isaias_Afwerki',
    portrait: photo0,
    portraitCredit: 'Kremlin.ru, CC BY 4.0',
    party: "People's Front for Democracy and Justice",
  },
  parliament: {
    name: 'National Assembly (inactive)',
    seats: 150,
    lastElection: 'None since independence',
    nextElection: 'Date unconfirmed',
    source: {
      name: 'Legislative results · Eritrea',
      url: 'https://data.ipu.org/parliament/ER/ER-LC01/',
    },
    parties: [
      {
        short: 'T',
        name: 'Transitional assembly seats',
        seats: 150,
        color: '#924838',
        spectrum: 0,
        ideology: 'The assembly has not convened regularly since 2002.',
        inGovernment: false,
      },
    ],
    composition: 'appointed',
  },
  power: {
    holders: [
      {
        name: 'President',
        role: 'Head of state',
        detail:
          'The president leads both the government and the sole permitted political party. National elections have not taken place since independence.',
      },
      {
        name: 'National Assembly (inactive)',
        role: 'Legislature',
        detail: 'There has been no national parliamentary election since independence.',
      },
      {
        name: 'High Court',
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
      name: 'Government · Eritrea',
      url: 'https://en.wikipedia.org/wiki/Politics_of_Eritrea',
    },
  },
  ideas: [
    {
      title: 'National service',
      text: 'The duration of compulsory service affects education, work and migration.',
    },
    {
      title: 'Public life',
      text: 'The ruling front controls national political organisation.',
    },
    {
      title: 'Red Sea ports',
      text: 'Massawa and Assab connect the highlands to regional shipping routes.',
    },
    {
      title: 'Executive authority',
      text: 'The president leads both the government and the sole permitted political party. National elections have not taken place since independence.',
    },
    {
      title: 'Representation',
      text: 'There has been no national parliamentary election since independence.',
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
        'The Transitional Penal Code exempts abortion for rape, incest or a grave threat to the woman’s life or health, subject to medical certification.',
      confidence: 'estimate',
    },
    {
      topic: "Women's rights",
      status: 'restricted',
      summary: 'Women have legal rights, but the World Bank identifies differences from men in laws governing economic opportunity, including marriage.',
      source: { name: 'World Bank Women, Business and the Law', url: 'https://documents1.worldbank.org/curated/en/099949506302210218/pdf/IDU-4582aaa1-ed83-48c6-bf79-3b3875fafe4b.pdf' },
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
      summary: 'Article 280 of the Penal Code criminalises intentionally assisting or inciting another person to commit suicide in specified circumstances.',
      source: { name: 'Eritrea Penal Code', url: 'https://eriatlas.com/laws/penal-code/article/280/' },
      confidence: 'estimate',
    },
    {
      topic: 'Drug possession',
      status: 'banned',
      summary: 'Possessing illegal drugs can result in imprisonment and heavy fines.',
      source: { name: 'Global Affairs Canada', url: 'https://travel.gc.ca/destinations/eritrea' },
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
      summary: 'The Factbook reports a naturalisation residence requirement of 20 years. Additional conditions apply.',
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
      status: 'restricted',
      summary: 'The law retains capital punishment, but executions have long been suspended in practice.',
      confidence: 'estimate',
    },
  ],
  lawSources: [
    {
      name: 'World Factbook · Eritrea',
      url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/africa/er.json',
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
      name: 'Eritrea · Abortion',
      url: 'https://hbto.euclid.int/country/?c=er',
    },
    {
      name: 'Eritrea · Gender self-identification',
      url: 'https://2021-2025.state.gov/reports/2023-country-reports-on-human-rights-practices/eritrea/',
    },
  ],
};
