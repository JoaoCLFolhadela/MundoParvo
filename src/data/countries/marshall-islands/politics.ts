import type { Politics } from '../../types';
import photo0 from './portraits/hilda-heine.jpg';

export const politics: Politics = {
  system: 'Parliamentary republic',
  systemDefinition:
    'The Nitijela elects the president from its membership. The president chooses ministers from among legislators.',
  headOfState: {
    title: 'President',
    name: 'Hilda Heine',
    since: '2024',
    bio: 'Heine worked in education and served as education minister before first becoming president in 2016.',
    wiki: 'https://en.wikipedia.org/wiki/Hilda_Heine',
    portrait: photo0,
    portraitCredit: 'Chewy C. Lin / Office of the President and Cabinet of the Marshall Islands, Public domain',
  },
  headOfGovernment: {
    title: 'President',
    name: 'Hilda Heine',
    since: '2024',
    bio: 'Heine worked in education and served as education minister before first becoming president in 2016.',
    wiki: 'https://en.wikipedia.org/wiki/Hilda_Heine',
    portrait: photo0,
    portraitCredit: 'Chewy C. Lin / Office of the President and Cabinet of the Marshall Islands, Public domain',
    party: 'Independent',
  },
  parliament: {
    name: 'Nitijela',
    seats: 33,
    lastElection: '2023-11-20',
    nextElection: 'Date unconfirmed',
    source: {
      name: 'Legislative results · Marshall Islands',
      url: 'https://data.ipu.org/parliament/MH/MH-LC01/election/MH-LC01-E20231120/',
    },
    parties: [
      {
        short: 'N',
        name: 'Nonpartisan members',
        seats: 33,
        color: '#924838',
        spectrum: 0,
        ideology: 'Members compete as individuals rather than on formal party lists.',
        inGovernment: false,
      },
    ],
    composition: 'nonpartisan',
  },
  power: {
    holders: [
      {
        name: 'President',
        role: 'Head of state',
        detail:
          'The Nitijela elects the president from its membership. The president chooses ministers from among legislators.',
      },
      {
        name: 'Nitijela',
        role: 'Legislature',
        detail: 'Members were elected on a nonpartisan basis in November 2023.',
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
      name: 'Government · Marshall Islands',
      url: 'https://en.wikipedia.org/wiki/Politics_of_Marshall_Islands',
    },
  },
  ideas: [
    {
      title: 'Nuclear legacy',
      text: 'Communities displaced by US nuclear testing seek compensation and safe resettlement.',
    },
    {
      title: 'Free association',
      text: 'A compact provides US defence commitments and financial support.',
    },
    {
      title: 'Atoll protection',
      text: 'Coastal defences and freshwater supplies are central to climate adaptation.',
    },
    {
      title: 'Executive authority',
      text: 'The Nitijela elects the president from its membership. The president chooses ministers from among legislators.',
    },
    {
      title: 'Representation',
      text: 'Members were elected on a nonpartisan basis in November 2023.',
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
      status: 'unverified',
      summary: 'The current rules on assisted dying have not been verified.',
      confidence: 'estimate',
    },
    {
      topic: 'Drug possession',
      status: 'banned',
      summary: 'The Narcotic Drugs Act prohibits possession of prohibited drugs except as authorized, including medical use.',
      source: { name: 'Marshall Islands Judiciary', url: 'https://rmicourts.org/wp-content/uploads/2020/12/PL-2020-12-Prohibited-Drugs-Prohibition-And-Control-Amendment-Act-2020.pdf' },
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
      summary: 'A G-1 General Visa allows qualifying dependants of people legally working or stationed in the Marshall Islands to reside with them. It does not authorize employment.',
      source: { name: 'Marshall Islands Division of Immigration', url: 'https://rmiimmigration.org/live-work-permits/' },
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
      name: 'World Factbook · Marshall Islands',
      url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/australia-oceania/rm.json',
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
      name: 'Marshall Islands · Abortion',
      url: 'https://abortion-policies.srhr.org/country/marshall-islands/',
    },
    {
      name: 'Marshall Islands · Gender self-identification',
      url: 'https://2021-2025.state.gov/reports/2023-country-reports-on-human-rights-practices/marshall-islands/',
    },
  ],
};
