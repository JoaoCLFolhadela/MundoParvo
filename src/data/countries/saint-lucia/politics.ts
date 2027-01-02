import type { Politics } from '../../types';
import photo0 from '../jamaica/portraits/charles-iii.jpg';
import photo1 from './portraits/philip-j-pierre.jpg';

export const politics: Politics = {
  system: 'Parliamentary constitutional monarchy',
  systemDefinition:
    'The governor-general represents the monarch. The prime minister normally leads the largest group in the elected house.',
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
    name: 'Philip J. Pierre',
    since: '2021',
    bio: 'Pierre worked as an economist and held ministerial posts including tourism and commerce before becoming prime minister.',
    wiki: 'https://en.wikipedia.org/wiki/Philip_J._Pierre',
    portrait: photo1,
    portraitCredit: 'U.S. Department of State, Public domain',
    party: 'Saint Lucia Labour Party',
  },
  parliament: {
    name: 'House of Assembly (elected seats)',
    seats: 17,
    lastElection: '2025-12-01',
    nextElection: 'Date unconfirmed',
    source: {
      name: 'Legislative results · Saint Lucia',
      url: 'https://data.ipu.org/parliament/LC/LC-LC01/election/LC-LC01-E20251201/',
    },
    parties: [
      {
        short: 'SLP',
        name: 'Saint Lucia Labour Party (SLP)',
        seats: 14,
        color: '#924838',
        spectrum: -1,
        ideology:
          'The party was founded in 1950 and is associated with the labour movement and social-democratic policies.',
        inGovernment: true,
      },
      {
        short: 'UWP',
        name: 'United Workers Party (UWP)',
        seats: 1,
        color: '#355f85',
        spectrum: 0,
        ideology: 'The party emerged in 1964 as an alliance of groups opposed to the Saint Lucia Labour Party.',
        inGovernment: false,
      },
      {
        short: 'Independents',
        name: 'Independents',
        seats: 2,
        color: '#589065',
        spectrum: 0,
        ideology: 'Independents held 2 of 17 seats in the reported result.',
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
          'The governor-general represents the monarch. The prime minister normally leads the largest group in the elected house.',
      },
      {
        name: 'Felix Finisterre',
        role: 'Acting Governor-General',
        detail: 'Represents the monarch and carries out constitutional duties on the advice of ministers.',
      },
      {
        name: 'Prime Minister',
        role: 'Head of government',
        detail: 'Leads the executive and coordinates the work of ministers.',
      },
      {
        name: 'House of Assembly (elected seats)',
        role: 'Legislature',
        detail: 'Saint Lucia Labour Party won 14 seats, United Workers Party 1 and independents 2.',
      },
      {
        name: 'Eastern Caribbean Supreme Court',
        role: 'Judiciary',
        detail: 'Hears appeals and interprets the law within its jurisdiction.',
      },
    ],
    source: {
      name: 'Government · Saint Lucia',
      url: 'https://en.wikipedia.org/wiki/Politics_of_Saint_Lucia',
    },
  },
  ideas: [
    {
      title: 'Constitution',
      text: 'Debate over a republic concerns how a local head of state would be selected.',
    },
    {
      title: 'Tourism',
      text: 'Hotel employment and access to beaches are linked to decisions on new resorts.',
    },
    {
      title: 'Transport',
      text: 'Roads through steep valleys are vulnerable to landslides.',
    },
    {
      title: 'Executive authority',
      text: 'The governor-general represents the monarch. The prime minister normally leads the largest group in the elected house.',
    },
    {
      title: 'Representation',
      text: 'Saint Lucia Labour Party won 14 seats, United Workers Party 1 and independents 2.',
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
        'The Criminal Code permits termination up to 12 weeks with two practitioners’ approval for risk to life, grave permanent harm to physical or mental health, rape or incest.',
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
      summary: 'Section 94 of the Criminal Code makes aiding and abetting suicide an offence, even if the suicide is not completed.',
      source: { name: 'Penal or criminal code', url: 'https://cdn.nestjs.wipolex.wji.prd.web1.wipo.int/wipolex/en/legislation/details/2799' },
      confidence: 'estimate',
    },
    {
      topic: 'Drug possession',
      status: 'restricted',
      summary:
        'The Drugs Prevention of Misuse Act exempts possession of 30 g or less of cannabis or cannabis resin. Other controlled drugs remain unlawful without authorisation.',
      confidence: 'estimate',
    },
    {
      topic: 'Face coverings',
      status: 'restricted',
      summary: 'The Criminal Code penalizes wearing a mask in public, with exceptions for medical reasons, carnival and public performances. Wearing one with intent to commit a crime carries a separate penalty.',
      source: { name: 'Saint Lucia Criminal Code, section 521', url: 'https://www.attorneygeneralchambers.com/laws-of-saint-lucia/criminal-code/section-521' },
      confidence: 'estimate',
    },
    {
      topic: 'Citizenship',
      status: 'restricted',
      summary: 'The Factbook reports a naturalisation residence requirement of 8 years. Additional conditions apply.',
      confidence: 'estimate',
    },
    {
      topic: 'Family reunification',
      status: 'restricted',
      summary: 'Permanent residents and CARICOM citizens may qualify for family reunification under immigration rules.',
      source: { name: 'IOM Migration Governance Indicators', url: 'https://publications.iom.int/system/files/pdf/pub2024-057-el_mgi-saint-lucia.pdf' },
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
      name: 'World Factbook · Saint Lucia',
      url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/central-america-n-caribbean/st.json',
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
      name: 'Saint Lucia · Abortion',
      url: 'https://hbto.euclid.int/country/?c=lc',
    },
    {
      name: 'Saint Lucia · Gender self-identification',
      url: 'https://2021-2025.state.gov/reports/2023-country-reports-on-human-rights-practices/saint-lucia/',
    },
    {
      name: 'Saint Lucia · Drug possession',
      url: 'https://www.attorneygeneralchambers.com/laws-of-saint-lucia/drugs-prevention-of-misuse-act/section-8a',
    },
  ],
};
