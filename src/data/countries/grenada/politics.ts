import type { Politics } from '../../types';
import photo0 from '../jamaica/portraits/charles-iii.jpg';
import photo1 from './portraits/dickon-mitchell.jpg';

export const politics: Politics = {
  system: 'Parliamentary constitutional monarchy',
  systemDefinition:
    'The governor-general represents the Crown and appoints the prime minister who commands a parliamentary majority.',
  headOfState: {
    title: 'King',
    name: 'Charles III',
    since: '2022',
    bio: 'Charles served as Prince of Wales from 1958 until his accession in 2022 and trained in the Royal Navy.',
    wiki: 'https://en.wikipedia.org/wiki/Charles_III',
    portrait: photo0,
    portraitCredit: 'White House, Public domain',
  },
  headOfGovernment: {
    title: 'Prime Minister',
    name: 'Dickon Mitchell',
    since: '2022',
    bio: 'Mitchell worked as an attorney before becoming leader of the National Democratic Congress in 2021.',
    wiki: 'https://en.wikipedia.org/wiki/Dickon_Mitchell',
    portrait: photo1,
    portraitCredit: 'SportsMax TV, CC BY 3.0',
    party: 'National Democratic Congress',
  },
  parliament: {
    name: 'House of Representatives',
    seats: 15,
    lastElection: '2026-11-05',
    nextElection: 'Date unconfirmed',
    source: {
      name: 'Legislative results · Grenada',
      url: 'https://data.ipu.org/parliament/GD/GD-LC01/election/GD-LC01-E20261105',
    },
    parties: [
      {
        short: 'NDC',
        name: 'National Democratic Congress (NDC)',
        seats: 14,
        color: '#924838',
        spectrum: -1,
        ideology: 'Founded in 1987, the party is a centre-left alternative to Grenada’s New National Party.',
        inGovernment: true,
      },
      {
        short: 'NNP',
        name: 'New National Party (NNP)',
        seats: 1,
        color: '#355f85',
        spectrum: 0,
        ideology:
          'The party was formed in 1984 through a merger of three parties and has generally taken a centre-right position.',
        inGovernment: false,
      },
    ],
    composition: 'complete',
  },
  power: {
    holders: [
      {
        name: 'King',
        role: 'Head of state',
        detail:
          'The governor-general represents the Crown and appoints the prime minister who commands a parliamentary majority.',
      },
      {
        name: 'Cécile La Grenade',
        role: 'Governor-General',
        detail: 'Represents the monarch and carries out constitutional duties on the advice of ministers.',
      },
      {
        name: 'Prime Minister',
        role: 'Head of government',
        detail: 'Leads the executive and coordinates the work of ministers.',
      },
      {
        name: 'House of Representatives',
        role: 'Legislature',
        detail: 'National Democratic Congress won 14 seats and New National Party 1.',
      },
      {
        name: 'Eastern Caribbean Supreme Court',
        role: 'Judiciary',
        detail: 'Hears appeals and interprets the law within its jurisdiction.',
      },
    ],
    source: {
      name: 'Government · Grenada',
      url: 'https://en.wikipedia.org/wiki/Politics_of_Grenada',
    },
  },
  ideas: [
    {
      title: 'Hurricane resilience',
      text: 'Carriacou and Petite Martinique face the cost of rebuilding after Hurricane Beryl.',
    },
    {
      title: 'Agriculture',
      text: 'Storm damage to nutmeg trees can affect incomes for years.',
    },
    {
      title: 'Tourism',
      text: 'Resorts compete with other uses of coastal land.',
    },
    {
      title: 'Executive authority',
      text: 'The governor-general represents the Crown and appoints the prime minister who commands a parliamentary majority.',
    },
    {
      title: 'Representation',
      text: 'National Democratic Congress won 14 seats and New National Party 1.',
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
        'The Criminal Code permits good-faith medical or surgical treatment of a pregnant woman even if it causes abortion. Unlawful abortion is punishable.',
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
      summary: 'The Criminal Code contains an offence of abetting another person’s suicide.',
      source: { name: 'Grenada Criminal Code', url: 'https://images.procon.org/wp-content/uploads/sites/50/grenadacriminalcode.pdf' },
      confidence: 'estimate',
    },
    {
      topic: 'Drug possession',
      status: 'restricted',
      summary:
        'The 2026 amendment decriminalised up to 56 g of cannabis or 15 g of cannabis resin. Public use remains subject to restrictions.',
      confidence: 'estimate',
    },
    {
      topic: 'Face coverings',
      status: 'unverified',
      summary: 'Carnival rules prohibit wearing masks or dominoes in public during Carnival. Police have said the rules are applied with discretion according to circumstances.',
      source: { name: 'Grenada Carnival Rules', url: 'https://www.nowgrenada.com/wp-content/uploads/2017/07/Carnival-Rules-2.pdf' },
      confidence: 'estimate',
    },
    {
      topic: 'Citizenship',
      status: 'restricted',
      summary:
        'The Factbook reports a naturalisation residence requirement of 7 years for persons from a non-Caribbean state and 4 years for a person from a Caribbean state. Additional conditions apply.',
      confidence: 'estimate',
    },
    {
      topic: 'Family reunification',
      status: 'restricted',
      summary: 'Under the Caribbean Community Skilled Nationals Act, spouses and dependent family members of qualifying nationals have freedom of movement during the principal\'s permission, subject to the Act.',
      source: { name: 'Grenada Parliament', url: 'https://grenadaparliament.gd/wp-content/uploads/2021/08/Cap39B-CARIBBEAN-COMMUNITY-SKILLED-NATIONALS-ACT.pdf' },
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
      name: 'World Factbook · Grenada',
      url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/central-america-n-caribbean/gj.json',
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
      name: 'Grenada · Abortion',
      url: 'https://hbto.euclid.int/country/?c=gd',
    },
    {
      name: 'Grenada · Gender self-identification',
      url: 'https://2021-2025.state.gov/reports/2023-country-reports-on-human-rights-practices/grenada/',
    },
    {
      name: 'Grenada · Drug possession',
      url: 'https://grenadaparliament.gd/wp-content/uploads/2026/02/Act-No.-1-of-2026-Drug-Abuse-Prevention-and-Control-Amendment-Act-2026.pdf',
    },
  ],
};
