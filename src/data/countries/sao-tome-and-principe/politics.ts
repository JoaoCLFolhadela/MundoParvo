import type { Politics } from '../../types';
import photo0 from './portraits/carlos-vila-nova.jpg';
import photo1 from './portraits/americo-dos-ramos.jpg';

export const politics: Politics = {
  system: 'Semi-presidential republic',
  systemDefinition:
    'The elected president appoints a prime minister in light of parliamentary results. Príncipe has regional autonomy.',
  headOfState: {
    title: 'President',
    name: 'Carlos Vila Nova',
    since: '2021',
    bio: 'Vila Nova held the public works and infrastructure portfolios in earlier governments.',
    wiki: 'https://en.wikipedia.org/wiki/Carlos_Vila_Nova',
    portrait: photo0,
    portraitCredit: 'ITU Pictures, CC BY 2.0',
  },
  headOfGovernment: {
    title: 'Prime Minister',
    name: 'Américo dos Ramos',
    since: '2025',
    bio: 'Ramos previously served as São Tomé and Príncipe’s finance minister.',
    wiki: 'https://en.wikipedia.org/wiki/Am%C3%A9rico_dos_Ramos',
    portrait: photo1,
    portraitCredit: '首相官邸, CC BY 4.0',
    party: 'Independent Democratic Action',
  },
  parliament: {
    name: 'National Assembly',
    seats: 55,
    lastElection: '2026-09-27',
    nextElection: 'Date unconfirmed',
    source: {
      name: 'Legislative results · São Tomé and Príncipe',
      url: 'https://unoca.unmissions.org/sites/default/files/2026-12/S_2026_944%20F.pdf',
    },
    parties: [
      {
        short: 'MLSTP-PSD',
        name: 'MLSTP-PSD',
        seats: 24,
        color: '#924838',
        spectrum: -2,
        ideology:
          'The former single ruling party evolved into a centre-left social-democratic party after the introduction of multiparty elections.',
        inGovernment: false,
      },
      {
        short: 'ADI',
        name: 'ADI',
        seats: 23,
        color: '#355f85',
        spectrum: 0,
        ideology:
          'Patrice Trovoada’s party has been a major force in São Tomé and Príncipe’s competitive multiparty politics.',
        inGovernment: false,
      },
      {
        short: 'MCI-PS/PUN',
        name: 'MCI-PS/PUN',
        seats: 6,
        color: '#589065',
        spectrum: -2,
        ideology: 'The party identifies with socialist politics and was founded by dissidents from the MLSTP-PSD.',
        inGovernment: false,
      },
      {
        short: 'Basta',
        name: 'Basta',
        seats: 2,
        color: '#b58133',
        spectrum: 0,
        ideology: 'Basta held 2 of 55 seats in the reported result.',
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
          'The elected president appoints a prime minister in light of parliamentary results. Príncipe has regional autonomy.',
      },
      {
        name: 'Prime Minister',
        role: 'Head of government',
        detail: 'Leads the executive and coordinates the work of ministers.',
      },
      {
        name: 'National Assembly',
        role: 'Legislature',
        detail:
          'ADI won 23 seats. MLSTP-PSD won the most seats. Américo dos Ramos was reappointed prime minister in November 2026.',
      },
      {
        name: 'Supreme Court',
        role: 'Judiciary',
        detail: 'Hears appeals and interprets the law within its jurisdiction.',
      },
    ],
    source: {
      name: 'Government · São Tomé and Príncipe',
      url: 'https://en.wikipedia.org/wiki/Politics_of_S%C3%A3o_Tom%C3%A9_and_Pr%C3%ADncipe',
    },
  },
  ideas: [
    {
      title: 'Príncipe autonomy',
      text: 'The smaller island has its own regional government and assembly.',
    },
    {
      title: 'Cocoa',
      text: 'Producers seek better export returns through quality and certification.',
    },
    {
      title: 'Power supply',
      text: 'Reliance on imported fuel makes electricity costs sensitive to shipping and prices.',
    },
    {
      title: 'Executive authority',
      text: 'The elected president appoints a prime minister in light of parliamentary results. Príncipe has regional autonomy.',
    },
    {
      title: 'Representation',
      text: 'ADI won 23 seats. MLSTP-PSD won the most seats. Américo dos Ramos was reappointed prime minister in November 2026.',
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
        'The WHO policy database records lawful grounds including saving the woman’s life, preserving physical health, preserving mental health, rape, fetal impairment.',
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
      summary: 'The Penal Code criminalizes unauthorized possession and personal use of controlled drugs, with reduced penalties for personal consumption.',
      source: { name: 'São Tomé and Príncipe Penal Code', url: 'https://cipstp.st/wp-content/uploads/2025/03/Lei-no62012-CODIGO-PENAL-stp.pdf' },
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
      summary: 'The foreigners law provides for family reunification with qualifying relatives and recognizes de facto partners, subject to statutory requirements.',
      source: { name: 'São Tomé and Príncipe foreigners law', url: 'https://www.smf.st/resource/upload/fileLegislacao/regimejuridico.pdf' },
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
      name: 'World Factbook · São Tomé and Príncipe',
      url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/africa/tp.json',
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
      name: 'São Tomé and Príncipe · Abortion',
      url: 'https://abortion-policies.srhr.org/country/sao-tome-and-principe/',
    },
    {
      name: 'São Tomé and Príncipe · Gender self-identification',
      url: 'https://2021-2025.state.gov/reports/2023-country-reports-on-human-rights-practices/sao-tome-and-principe/',
    },
  ],
};
