import type { Politics } from '../../types';
import photo0 from './portraits/surangel-whipps-jr.jpg';

export const politics: Politics = {
  system: 'Presidential republic',
  systemDefinition: 'Voters elect the president separately from the two houses of the national legislature.',
  headOfState: {
    title: 'President',
    name: 'Surangel Whipps Jr.',
    since: '2021',
    bio: 'Whipps served in Palau’s Senate from 2009 to 2016 before being elected president.',
    wiki: 'https://en.wikipedia.org/wiki/Surangel_Whipps_Jr.',
    portrait: photo0,
    portraitCredit: 'Government House, Department of the Prime Minister and Cabinet, CC0',
  },
  headOfGovernment: {
    title: 'President',
    name: 'Surangel Whipps Jr.',
    since: '2021',
    bio: 'Whipps served in Palau’s Senate from 2009 to 2016 before being elected president.',
    wiki: 'https://en.wikipedia.org/wiki/Surangel_Whipps_Jr.',
    portrait: photo0,
    portraitCredit: 'Government House, Department of the Prime Minister and Cabinet, CC0',
    party: 'Independent',
  },
  parliament: {
    name: 'House of Delegates',
    seats: 16,
    lastElection: '2024-11-05',
    nextElection: 'Date unconfirmed',
    source: {
      name: 'Legislative results · Palau',
      url: 'https://data.ipu.org/parliament/PW/PW-LC01/election/PW-LC01-E20241105/',
    },
    parties: [
      {
        short: 'N',
        name: 'Nonpartisan members',
        seats: 16,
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
        detail: 'Voters elect the president separately from the two houses of the national legislature.',
      },
      {
        name: 'House of Delegates',
        role: 'Legislature',
        detail: 'Senators and delegates were elected on a nonpartisan basis.',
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
      name: 'Government · Palau',
      url: 'https://en.wikipedia.org/wiki/Politics_of_Palau',
    },
  },
  ideas: [
    {
      title: 'Marine protection',
      text: 'Protected waters and fishing access shape the use of offshore resources.',
    },
    {
      title: 'Free association',
      text: 'The United States has defence responsibilities under a bilateral compact.',
    },
    {
      title: 'Visitors',
      text: 'Tourism supports local businesses and puts pressure on sensitive lagoons.',
    },
    {
      title: 'Executive authority',
      text: 'Voters elect the president separately from the two houses of the national legislature.',
    },
    {
      title: 'Representation',
      text: 'Senators and delegates were elected on a nonpartisan basis.',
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
      status: 'banned',
      summary: 'The UN country team reports that abortion is criminalised with no legal exceptions.',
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
      summary: 'Possession of even a small amount of an illegal drug can result in a fine or imprisonment.',
      source: { name: 'UK FCDO', url: 'https://www.gov.uk/foreign-travel-advice/palau/safety-and-security' },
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
      summary: 'Citizenship is principally by descent. Naturalisation is limited to applicants with a parent of recognised Palauan ancestry.',
      source: { name: 'Palau National Code', url: 'https://ministryofhrctd.pw/wp-content/uploads/2021/11/13-PNCA-1.pdf' },
      confidence: 'estimate',
    },
    {
      topic: 'Family reunification',
      status: 'restricted',
      summary: 'A dependent visa may be issued to spouses and children under 21 of foreign nationals holding a valid work permit or other visa. Its validity is tied to the sponsor\'s visa.',
      source: { name: 'Palau Division of Immigration', url: 'https://bcbp.pw/?page_id=165' },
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
      name: 'World Factbook · Palau',
      url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/australia-oceania/ps.json',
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
      name: 'Palau · Abortion',
      url: 'https://digitallibrary.un.org/record/4103189/files/A_HRC_WG.6_52_PLW_2-EN.pdf',
    },
  ],
};
