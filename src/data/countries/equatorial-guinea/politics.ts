import type { Politics } from '../../types';
import photo0 from './portraits/teodoro-obiang-nguema-mbasogo.jpg';
import photo1 from './portraits/manuel-osa-nsue-nsua.jpg';

export const politics: Politics = {
  system: 'Presidential republic',
  systemDefinition: 'The president appoints the prime minister and cabinet and retains broad executive powers.',
  headOfState: {
    title: 'President',
    name: 'Teodoro Obiang Nguema Mbasogo',
    since: '1979',
    bio: 'Obiang took power in 1979 after serving as a military officer and governor of Bioko.',
    wiki: 'https://en.wikipedia.org/wiki/Teodoro_Obiang_Nguema_Mbasogo',
    portrait: photo0,
    portraitCredit: 'U.S. Department of State, Public domain',
  },
  headOfGovernment: {
    title: 'Prime Minister',
    name: 'Manuel Osa Nsue Nsua',
    since: '2024',
    bio: 'Osa led Equatorial Guinea’s national bank from 2012 until his appointment as prime minister.',
    wiki: 'https://en.wikipedia.org/wiki/Manuel_Osa_Nsue_Nsua',
    portrait: photo1,
    portraitCredit: 'Cabinet Public Relations Office of the Cabinet Secretariat, CC BY 4.0',
    party: 'Democratic Party of Equatorial Guinea',
  },
  parliament: {
    name: 'Chamber of Deputies',
    seats: 100,
    lastElection: '2022-11-20',
    nextElection: 'Date unconfirmed',
    source: {
      name: 'Legislative results · Equatorial Guinea',
      url: 'https://data.ipu.org/parliament/GQ/GQ-LC01/election/GQ-LC01-E20221120/',
    },
    parties: [
      {
        short: 'P',
        name: 'PDGE and allied lists',
        seats: 100,
        color: '#924838',
        spectrum: 0,
        ideology: 'PDGE and allied lists held 100 of 100 seats in the reported result.',
        inGovernment: false,
      },
    ],
    composition: 'single-party',
  },
  power: {
    holders: [
      {
        name: 'President',
        role: 'Head of state',
        detail: 'The president appoints the prime minister and cabinet and retains broad executive powers.',
      },
      {
        name: 'Prime Minister',
        role: 'Head of government',
        detail: 'Leads the executive and coordinates the work of ministers.',
      },
      {
        name: 'Chamber of Deputies',
        role: 'Legislature',
        detail: 'The PDGE and its allies won all seats in the Chamber of Deputies.',
      },
      {
        name: 'Supreme Court of Justice',
        role: 'Judiciary',
        detail: 'Hears appeals and interprets the law within its jurisdiction.',
      },
    ],
    source: {
      name: 'Government · Equatorial Guinea',
      url: 'https://en.wikipedia.org/wiki/Politics_of_Equatorial_Guinea',
    },
  },
  ideas: [
    {
      title: 'Oil revenue',
      text: 'Petroleum income shapes public spending and investment.',
    },
    {
      title: 'Mainland administration',
      text: 'The transfer of the capital to Ciudad de la Paz shifts government functions toward Río Muni.',
    },
    {
      title: 'Languages',
      text: 'Spanish connects public institutions across several language communities.',
    },
    {
      title: 'Executive authority',
      text: 'The president appoints the prime minister and cabinet and retains broad executive powers.',
    },
    {
      title: 'Representation',
      text: 'The PDGE and its allies won all seats in the Chamber of Deputies.',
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
        'The WHO policy database records lawful grounds including saving the woman’s life, preserving the woman’s health.',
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
      status: 'unverified',
      summary: 'The current rules on gender self-identification have not been verified.',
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
      summary: 'Decree-Law 3/1993 criminalises unauthorised possession and use of narcotic or psychotropic substances.',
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
      summary: 'The law provides for family-reunification residence authorization for eligible relatives of a foreign resident. Its duration matches the sponsor\'s residence authorization.',
      source: { name: 'Equatorial Guinea Organic Law 3/2010, Refworld', url: 'https://www.refworld.org/sites/default/files/2025-05/ge-loi-organique-2010-droit-des-etrangers-esp.pdf' },
      confidence: 'estimate',
    },
    {
      topic: 'Death penalty',
      status: 'restricted',
      summary: 'Capital punishment is retained only for exceptional offences.',
      confidence: 'estimate',
    },
  ],
  lawSources: [
    {
      name: 'World Factbook · Equatorial Guinea',
      url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/africa/ek.json',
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
      name: 'Equatorial Guinea · Abortion',
      url: 'https://abortion-policies.srhr.org/country/equatorial-guinea/',
    },
    {
      name: 'Equatorial Guinea · Drug possession',
      url: 'https://sherloc.unodc.org/cld/en/legislation/gnq/decree-law_no._31993_of_15_september_prohibiting_the_production_sale_use_and_illicit_trafficking_of_drugs_/article_4/dec_law_3.html',
    },
  ],
};
