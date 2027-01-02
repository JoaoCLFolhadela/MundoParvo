import type { Politics } from '../../types';
import photo0 from '../jamaica/portraits/charles-iii.jpg';
import photo1 from './portraits/gaston-browne.jpg';

export const politics: Politics = {
  system: 'Parliamentary constitutional monarchy',
  systemDefinition:
    'A governor-general represents the monarch. The prime minister leads a cabinet responsible to the elected house.',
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
    name: 'Gaston Browne',
    since: '2014',
    bio: 'Browne worked as a banker and businessman before entering parliament in 1999.',
    wiki: 'https://en.wikipedia.org/wiki/Gaston_Browne',
    portrait: photo1,
    portraitCredit: 'Ian Jones, CC BY 2.0',
    party: 'Antigua and Barbuda Labour Party',
  },
  parliament: {
    name: 'House of Representatives (elected seats)',
    seats: 17,
    lastElection: '2026-04-30',
    nextElection: 'Date unconfirmed',
    source: {
      name: 'Legislative results · Antigua and Barbuda',
      url: 'https://data.ipu.org/parliament/AG/AG-LC01/election/AG-LC01-E20260430/',
    },
    parties: [
      {
        short: 'ABLP',
        name: 'Antigua and Barbuda Labour Party (ABLP)',
        seats: 15,
        color: '#924838',
        spectrum: -2,
        ideology: 'The party developed from Antigua’s labour movement and advocates social-democratic policies.',
        inGovernment: true,
      },
      {
        short: 'UPP',
        name: 'United Progressive Party (UPP)',
        seats: 1,
        color: '#355f85',
        spectrum: -1,
        ideology: 'Founded in 1992, the party combines centre-left politics with calls for governance reform.',
        inGovernment: false,
      },
      {
        short: 'BPM',
        name: "Barbuda People's Movement (BPM)",
        seats: 1,
        color: '#589065',
        spectrum: 0,
        ideology: 'The party campaigns for greater autonomy for Barbuda within the federation.',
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
          'A governor-general represents the monarch. The prime minister leads a cabinet responsible to the elected house.',
      },
      {
        name: 'Rodney Williams',
        role: 'Governor-General',
        detail: 'Represents the monarch and carries out constitutional duties on the advice of ministers.',
      },
      {
        name: 'Prime Minister',
        role: 'Head of government',
        detail: 'Leads the executive and coordinates the work of ministers.',
      },
      {
        name: 'House of Representatives (elected seats)',
        role: 'Legislature',
        detail: 'Antigua and Barbuda Labour Party won 15 of 17 elected seats.',
      },
      {
        name: 'Eastern Caribbean Supreme Court',
        role: 'Judiciary',
        detail: 'Hears appeals and interprets the law within its jurisdiction.',
      },
    ],
    source: {
      name: 'Government · Antigua and Barbuda',
      url: 'https://en.wikipedia.org/wiki/Politics_of_Antigua_and_Barbuda',
    },
  },
  ideas: [
    {
      title: 'Barbuda land rights',
      text: 'Collective tenure and resort development compete on Barbuda.',
    },
    {
      title: 'Water supply',
      text: 'Dry spells increase the cost of supplying households with desalinated water.',
    },
    {
      title: 'Republic debate',
      text: 'Proposals to replace the monarch would require constitutional change.',
    },
    {
      title: 'Executive authority',
      text: 'A governor-general represents the monarch. The prime minister leads a cabinet responsible to the elected house.',
    },
    {
      title: 'Representation',
      text: 'Antigua and Barbuda Labour Party won 15 of 17 elected seats.',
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
        'The Offences Against the Person Act criminalises abortion. The Infant Life (Preservation) Act permits it in good faith to preserve the woman’s life.',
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
      summary: 'The 2023 human rights report found no legal process for changing gender markers on official documents.',
      source: { name: 'US Department of State Human Rights Report', url: 'https://2021-2025.state.gov/wp-content/uploads/2024/02/528267_ANTIGUA-AND-BARBUDA-2023-HUMAN-RIGHTS-REPORT.pdf#page=12' },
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
      status: 'restricted',
      summary:
        'Possession of up to 15 g of cannabis is exempt from criminal liability under the 2018 amendment. Public smoking remains an offence.',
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
      summary: 'A citizen\'s spouse may apply for a residence permit after one year of marriage; residence remains subject to immigration law.',
      source: { name: 'Antigua and Barbuda Immigration and Passport Act', url: 'https://laws.gov.ag/wp-content/uploads/2019/03/Immigration-and-Passport-Act-no.-6-2014.pdf' },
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
      name: 'World Factbook · Antigua and Barbuda',
      url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/central-america-n-caribbean/ac.json',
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
      name: 'Antigua and Barbuda · Abortion',
      url: 'https://hbto.euclid.int/country/?c=ag',
    },
    {
      name: 'Antigua and Barbuda · Drug possession',
      url: 'https://health.gov.ag/wp-content/uploads/2020/10/No.-3-of-2018-Misuse-of-Drugs-Amendment-Act-2018.pdf',
    },
  ],
};
