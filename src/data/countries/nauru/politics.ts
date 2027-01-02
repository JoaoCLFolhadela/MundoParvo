import type { Politics } from '../../types';
import photo0 from './portraits/david-adeang.jpg';

export const politics: Politics = {
  system: 'Parliamentary republic',
  systemDefinition: 'Parliament elects a member as president, who appoints a cabinet of other members.',
  headOfState: {
    title: 'President',
    name: 'David Adeang',
    since: '2023',
    bio: 'Adeang trained as a lawyer and previously served as Nauru’s speaker and finance minister.',
    wiki: 'https://en.wikipedia.org/wiki/David_Adeang',
    portrait: photo0,
    portraitCredit: 'Naikaku Sōri Daijin Kantei, CC BY 4.0',
  },
  headOfGovernment: {
    title: 'President',
    name: 'David Adeang',
    since: '2023',
    bio: 'Adeang trained as a lawyer and previously served as Nauru’s speaker and finance minister.',
    wiki: 'https://en.wikipedia.org/wiki/David_Adeang',
    portrait: photo0,
    portraitCredit: 'Naikaku Sōri Daijin Kantei, CC BY 4.0',
    party: 'Independent',
  },
  parliament: {
    name: 'Parliament',
    seats: 19,
    lastElection: '2025-10-11',
    nextElection: 'Date unconfirmed',
    source: {
      name: 'Legislative results · Nauru',
      url: 'https://data.ipu.org/parliament/NR/NR-LC01/election/NR-LC01-E20251011/',
    },
    parties: [
      {
        short: 'N',
        name: 'Nonpartisan members',
        seats: 19,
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
        detail: 'Parliament elects a member as president, who appoints a cabinet of other members.',
      },
      {
        name: 'Parliament',
        role: 'Legislature',
        detail: 'Members are elected as independents.',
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
      name: 'Government · Nauru',
      url: 'https://en.wikipedia.org/wiki/Politics_of_Nauru',
    },
  },
  ideas: [
    {
      title: 'Phosphate',
      text: 'Rehabilitation of mined land would expand options for housing and farming.',
    },
    {
      title: 'Offshore processing',
      text: 'Australia’s asylum processing arrangements affect employment and public revenue.',
    },
    {
      title: 'Water',
      text: 'Drought increases reliance on desalination and rainwater storage.',
    },
    {
      title: 'Executive authority',
      text: 'Parliament elects a member as president, who appoints a cabinet of other members.',
    },
    {
      title: 'Representation',
      text: 'Members are elected as independents.',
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
        'The Crimes Act permits abortion to save the woman’s life or preserve physical health. Other abortions are criminalised.',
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
      summary:
        'The Illicit Drugs Control Act penalises unauthorised possession. The 2024 amendment changed penalties for cannabis possession.',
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
      status: 'unverified',
      summary: 'The current rules on citizenship have not been verified.',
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
      status: 'banned',
      summary: 'Capital punishment has been abolished for all crimes.',
      confidence: 'estimate',
    },
  ],
  lawSources: [
    {
      name: 'World Factbook · Nauru',
      url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/australia-oceania/nr.json',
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
      name: 'Nauru · Abortion',
      url: 'https://upr-info.org/sites/default/files/country-document/2026-01/TCC_CCI_UPR51_NRU_E_Main.pdf',
    },
    {
      name: 'Nauru · Drug possession',
      url: 'https://ronlaw.gov.nr/assets/docs/acts/2024/Illicit%20Drugs%20Control%20%28Amendment%29%20Act%202024.pdf',
    },
  ],
};
