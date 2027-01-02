import type { Politics } from '../../types';
import photo0 from './portraits/tupou-vi.jpg';
import photo1 from './portraits/fatafehi-fakafanua.jpg';

export const politics: Politics = {
  system: 'Semi-constitutional monarchy',
  systemDefinition:
    'The assembly nominates the prime minister for appointment by the king. Nobles elect a separate group of representatives.',
  headOfState: {
    title: 'King',
    name: 'Tupou VI',
    since: '2012',
    bio: 'Tupou VI served as Tonga’s prime minister from 2000 to 2006 and later as high commissioner to Australia.',
    wiki: 'https://en.wikipedia.org/wiki/Tupou_VI',
    portrait: photo0,
    portraitCredit: 'Government House, Department of the Prime Minister and Cabinet, CC0',
  },
  headOfGovernment: {
    title: 'Prime Minister',
    name: 'Fatafehi Fakafānua',
    since: '2025',
    bio: 'Fakafānua served as speaker of Tonga’s Legislative Assembly from 2012 to 2014 and again from 2017 to 2025.',
    wiki: 'https://en.wikipedia.org/wiki/Fatafehi_Fakaf%C4%81nua',
    portrait: photo1,
    portraitCredit: 'Daniel Walding /DFAT, CC BY 4.0',
    party: 'Independent',
  },
  parliament: {
    name: 'Legislative Assembly',
    seats: 26,
    lastElection: '2025-11-20',
    nextElection: 'Date unconfirmed',
    source: {
      name: 'Legislative results · Tonga',
      url: 'https://data.ipu.org/parliament/TO/TO-LC01/election/TO-LC01-E20251120',
    },
    parties: [
      {
        short: 'P',
        name: 'People’s representatives',
        seats: 17,
        color: '#924838',
        spectrum: 0,
        ideology: 'Voters elect these members in territorial constituencies.',
        inGovernment: false,
      },
      {
        short: 'N',
        name: 'Nobles’ representatives',
        seats: 9,
        color: '#355f85',
        spectrum: 0,
        ideology: 'The nobles elect these representatives from their own ranks.',
        inGovernment: false,
      },
    ],
    composition: 'nonpartisan',
  },
  power: {
    holders: [
      {
        name: 'King',
        role: 'Head of state',
        detail:
          'The assembly nominates the prime minister for appointment by the king. Nobles elect a separate group of representatives.',
      },
      {
        name: 'Prime Minister',
        role: 'Head of government',
        detail: 'Leads the executive and coordinates the work of ministers.',
      },
      {
        name: 'Legislative Assembly',
        role: 'Legislature',
        detail: "The assembly has 17 people's representatives and 9 nobles' representatives.",
      },
      {
        name: 'Court of Appeal',
        role: 'Judiciary',
        detail: 'Hears appeals and interprets the law within its jurisdiction.',
      },
    ],
    source: {
      name: 'Government · Tonga',
      url: 'https://en.wikipedia.org/wiki/Politics_of_Tonga',
    },
  },
  ideas: [
    {
      title: 'Royal authority',
      text: 'The monarch retains constitutional powers alongside the elected government.',
    },
    {
      title: 'Representation',
      text: 'Nobles and ordinary voters elect separate groups of representatives.',
    },
    {
      title: 'Disaster planning',
      text: 'The 2022 eruption disrupted communications and water supplies.',
    },
    {
      title: 'Executive authority',
      text: 'The assembly nominates the prime minister for appointment by the king. Nobles elect a separate group of representatives.',
    },
    {
      title: 'Representation',
      text: "The assembly has 17 people's representatives and 9 nobles' representatives.",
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
        'The Criminal Offences Act criminalises abortion. A UNFPA review notes that general necessity principles can permit termination to save the woman’s life.',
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
      summary: 'Outright International reports no legal mechanism for gender recognition for transgender people.',
      source: { name: 'Regional legal research', url: 'https://outrightinternational.org/our-work/pacific/tonga' },
      confidence: 'estimate',
    },
    {
      topic: 'Assisted dying',
      status: 'banned',
      summary: 'Section 101 of the Criminal Offences Act makes assisting another person to commit suicide an offence.',
      source: { name: 'Penal or criminal code', url: 'https://ago.gov.to/cms/images/LEGISLATION/PRINCIPAL/1924/1924-0010/CriminalOffencesAct_2.pdf' },
      confidence: 'estimate',
    },
    {
      topic: 'Drug possession',
      status: 'banned',
      summary: 'The Illicit Drugs Control Act makes unlawful possession an offence. Penalties depend on the class and quantity of the drug.',
      source: { name: 'Tonga Attorney General', url: 'https://ago.gov.to/cms/images/LEGISLATION/PRINCIPAL/2003/2003-0007/IllicitDrugsControlAct_3.pdf' },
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
      summary: 'An applicant for a permit to enter and reside may request inclusion of an accompanying spouse and children.',
      source: { name: 'Tonga Immigration Regulations', url: 'https://ago.gov.to/cms/images/LEGISLATION/SUBORDINATE/2502/2502-0001/ImmigrationRegulations_3.pdf' },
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
      name: 'World Factbook · Tonga',
      url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/australia-oceania/tn.json',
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
      name: 'Tonga · Abortion',
      url: 'https://pacific.unfpa.org/sites/default/files/pub-pdf/tonga_policy_and_legislative_review_final.pdf',
    },
  ],
};
