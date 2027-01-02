import type { Politics } from '../../types';
import photo0 from './portraits/taneti-maamau.jpg';

export const politics: Politics = {
  system: 'Presidential republic',
  systemDefinition: 'Parliament nominates presidential candidates from its membership and voters choose among them.',
  headOfState: {
    title: 'President',
    name: 'Taneti Maamau',
    since: '2016',
    bio: 'Maamau left Kiribati’s public service in 2002 and won a parliamentary seat for Onotoa.',
    wiki: 'https://en.wikipedia.org/wiki/Taneti_Maamau',
    portrait: photo0,
    portraitCredit: 'Department of Foreign Affairs and Trade (DFAT)/Sarah Hodges, CC BY 4.0',
  },
  headOfGovernment: {
    title: 'President',
    name: 'Taneti Maamau',
    since: '2016',
    bio: 'Maamau left Kiribati’s public service in 2002 and won a parliamentary seat for Onotoa.',
    wiki: 'https://en.wikipedia.org/wiki/Taneti_Maamau',
    portrait: photo0,
    portraitCredit: 'Department of Foreign Affairs and Trade (DFAT)/Sarah Hodges, CC BY 4.0',
    party: 'Tobwaan Kiribati Party',
  },
  parliament: {
    name: 'Maneaba ni Maungatabu',
    seats: 45,
    lastElection: '2024-08-14 / 2024-08-19',
    nextElection: 'Date unconfirmed',
    source: {
      name: 'Legislative results · Kiribati',
      url: 'https://data.ipu.org/parliament/ki/KI-LC01/election/KI-LC01-E20240814',
    },
    parties: [
      {
        short: 'TKP',
        name: 'Tobwaan Kiribati Party',
        seats: 33,
        color: '#924838',
        spectrum: 0,
        ideology:
          'The party is associated with President Taneti Maamau and favours strengthening diplomatic ties with China.',
        inGovernment: true,
      },
      {
        short: 'BKM',
        name: 'Boutokaan Kiribati Moa',
        seats: 8,
        color: '#355f85',
        spectrum: 0,
        ideology: 'The party emerged as an opposition alliance to the government of President Taneti Maamau.',
        inGovernment: false,
      },
      {
        short: 'Others',
        name: 'Others',
        seats: 3,
        color: '#589065',
        spectrum: 0,
        ideology: 'Others held 3 of 45 seats in the reported result.',
        inGovernment: false,
      },
      {
        short: 'B',
        name: 'Banaban representative',
        seats: 1,
        color: '#b58133',
        spectrum: 0,
        ideology: 'The Rabi Council selects a representative for the Banaban community.',
        inGovernment: false,
      },
    ],
  },
  power: {
    holders: [
      {
        name: 'President',
        role: 'Head of state',
        detail: 'Parliament nominates presidential candidates from its membership and voters choose among them.',
      },
      {
        name: 'Maneaba ni Maungatabu',
        role: 'Legislature',
        detail: 'The parliamentary election took place in two rounds in August 2024.',
      },
      {
        name: 'Court of Appeal',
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
      name: 'Government · Kiribati',
      url: 'https://en.wikipedia.org/wiki/Politics_of_Kiribati',
    },
  },
  ideas: [
    {
      title: 'Sea level',
      text: 'Saltwater intrusion threatens freshwater lenses beneath the atolls.',
    },
    {
      title: 'Tuna',
      text: 'Fishing licences are a major source of government income.',
    },
    {
      title: 'Outer islands',
      text: 'Distance complicates health care, transport and schooling beyond Tarawa.',
    },
    {
      title: 'Executive authority',
      text: 'Parliament nominates presidential candidates from its membership and voters choose among them.',
    },
    {
      title: 'Representation',
      text: 'The parliamentary election took place in two rounds in August 2024.',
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
      status: 'unverified',
      summary: 'The current rules on gender self-identification have not been verified.',
      confidence: 'estimate',
    },
    {
      topic: 'Assisted dying',
      status: 'banned',
      summary: 'The Penal Code makes aiding, counselling or procuring another person’s suicide or attempt a felony.',
      source: { name: 'Penal or criminal code', url: 'https://sherloc.unodc.org/cld/uploads/res/document/kir/penal-code_html/Kiribati_Penal_Code.pdf' },
      confidence: 'estimate',
    },
    {
      topic: 'Drug possession',
      status: 'banned',
      summary: 'The Dangerous Drugs Ordinance criminalizes possession of cannabis. Other controlled drugs require lawful authority for possession.',
      source: { name: 'Kiribati Dangerous Drugs Amendment Act', url: 'https://www.paclii.org/ki/legis/num_act/dda2001260.pdf' },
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
      summary: 'Partners and children under 20 may be included in some visa applications; dependants of work or student visa applicants must apply separately.',
      source: { name: 'Kiribati Immigration Procedures', url: 'https://mfa.gov.ki/wp-content/uploads/2020/11/Immigration-Procedures-2020.pdf' },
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
      name: 'World Factbook · Kiribati',
      url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/australia-oceania/kr.json',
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
      name: 'Kiribati · Abortion',
      url: 'https://abortion-policies.srhr.org/country/kiribati/',
    },
  ],
};
