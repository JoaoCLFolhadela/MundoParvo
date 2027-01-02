import type { Politics } from '../../types';
import photo0 from './portraits/ismail-omar-guelleh.jpg';
import photo1 from './portraits/abdoulkader-kamil-mohamed.jpg';

export const politics: Politics = {
  system: 'Presidential republic',
  systemDefinition:
    'The president appoints the prime minister and directs the executive. The National Assembly passes laws.',
  headOfState: {
    title: 'President',
    name: 'Ismaïl Omar Guelleh',
    since: '1999',
    bio: 'He succeeded Hassan Gouled Aptidon in 1999. He was re-elected for a sixth term in 2026 with an official 97.81% of the vote.',
    portrait: photo0,
    portraitCredit: 'Robert D. Ward, Public domain',
    wiki: 'https://en.wikipedia.org/wiki/Ismaïl_Omar_Guelleh',
  },
  headOfGovernment: {
    title: 'Prime Minister',
    name: 'Abdoulkader Kamil Mohamed',
    since: '2013',
    bio: 'He previously held the energy and natural resources portfolio. He became prime minister in 2013.',
    portrait: photo1,
    portraitCredit: "The President's Office, Maldives, CC BY 4.0",
    wiki: 'https://en.wikipedia.org/wiki/Abdoulkader_Kamil_Mohamed',
    party: 'Union for the Presidential Majority',
  },
  parliament: {
    name: 'National Assembly',
    seats: 65,
    lastElection: 'February 2023',
    nextElection: '2028 expected',
    source: {
      name: 'Inter-Parliamentary Union · Djibouti election',
      url: 'https://data.ipu.org/parliament/dj/DJ-LC01/election/DJ-LC01-E20230224/',
    },
    parties: [
      {
        short: 'UMP',
        name: 'Union for the Presidential Majority',
        seats: 58,
        ideology: 'Presidential coalition',
        spectrum: 0,
        inGovernment: true,
        color: '#924838',
      },
      {
        short: 'UDJ',
        name: 'Union for Democracy and Justice',
        seats: 7,
        ideology: 'Opposition party',
        spectrum: 0,
        inGovernment: false,
        color: '#355f85',
      },
      {
        short: 'MRD',
        name: 'Movement for Democratic Renewal and Development',
        seats: 0,
        ideology: 'Opposition party boycotting elections',
        spectrum: 0,
        inGovernment: false,
        color: '#589065',
      },
      {
        short: 'ARD',
        name: 'Republican Alliance for Democracy',
        seats: 0,
        ideology: 'Opposition party boycotting elections',
        spectrum: 0,
        inGovernment: false,
        color: '#b58133',
      },
    ],
  },
  power: {
    holders: [
      {
        name: 'President',
        role: 'Head of state',
        detail: 'The president appoints the prime minister and directs the executive. The National Assembly passes laws.',
      },
      {
        name: 'Prime Minister',
        role: 'Head of government',
        detail: 'Coordinates government business and the work of ministers.',
      },
      {
        name: 'National Assembly',
        role: 'Legislature',
        detail: 'Members debate legislation and the budget.',
      },
      {
        name: 'Constitutional Council',
        role: 'Institutional role',
        detail: 'Reviews legislation and rules on disputes over elections.',
      },
      {
        name: 'Supreme Court',
        role: 'Judiciary',
        detail: 'Hears appeals under the national judicial system.',
      },
    ],
    source: {
      name: 'Australian DFAT · Djibouti heads of government',
      url: 'https://www.dfat.gov.au/geo/heads-of-government/djibouti',
    },
  },
  ideas: [
    {
      title: 'Ports',
      text: 'Trade through the ports supports the economy.',
    },
    {
      title: 'Bases',
      text: 'Foreign military facilities shape revenue and diplomacy.',
    },
    {
      title: 'Water',
      text: 'Arid conditions make water supply costly.',
    },
    {
      title: 'Debt',
      text: 'Infrastructure borrowing creates long-term repayment obligations.',
    },
    {
      title: 'Jobs',
      text: 'Growth in logistics does not automatically provide jobs for all.',
    },
  ],
  laws: [
    {
      topic: 'Same-sex marriage',
      status: 'banned',
      summary: 'Domestic law does not provide for marriage between two people of the same sex.',
      confidence: 'estimate',
    },
    {
      topic: 'Abortion',
      status: 'restricted',
      summary: 'A therapeutic exception exists. The precise conditions require further verification.',
      confidence: 'estimate',
    },
    {
      topic: "Women's rights",
      status: 'legal',
      summary: 'Women can vote and stand for election. This covers political rights only.',
      confidence: 'estimate',
    },
    {
      topic: 'Gender self-identification',
      status: 'unverified',
      summary: 'No verified procedure for changing legal gender by declaration is recorded here.',
      confidence: 'estimate',
    },
    {
      topic: 'Assisted dying',
      status: 'unverified',
      summary: 'The current legal position on assisted dying needs verification.',
      confidence: 'estimate',
    },
    {
      topic: 'Drug possession',
      status: 'banned',
      summary: 'Illicit possession of controlled drugs is punishable by imprisonment and a fine. Khat is legal.',
      source: { name: 'US Department of State', url: 'https://travel.state.gov/en/international-travel/travel-advisories/djibouti.html' },
      confidence: 'estimate',
    },
    {
      topic: 'Face coverings',
      status: 'unverified',
      summary: 'No nationwide rule has been verified for this entry.',
      confidence: 'estimate',
    },
    {
      topic: 'Citizenship',
      status: 'restricted',
      summary: 'The Factbook lists a residence requirement for naturalisation of 10 years. Other conditions apply.',
      confidence: 'estimate',
    },
    {
      topic: 'Family reunification',
      status: 'restricted',
      summary: 'A Djibouti free-zone employee\'s spouse may obtain a residence card without a work permit on proof of the marriage.',
      source: { name: 'Djibouti Ports and Free Zones Authority', url: 'https://dpfza.gov.dj/fr/visa-dentree/' },
      confidence: 'estimate',
    },
    {
      topic: 'Death penalty',
      status: 'banned',
      summary: 'Abolished for all crimes.',
      confidence: 'estimate',
    },
  ],
  lawSources: [
    {
      name: 'CIA World Factbook · Djibouti',
      url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/africa/dj.json',
    },
    {
      name: 'Amnesty International · death penalty status',
      url: 'https://www.amnesty.org/en/wp-content/uploads/2026/05/ACT5007782026ENGLISH.pdf',
    },
    {
      name: 'ILGA World · legal recognition',
      url: 'https://database.ilga.org/',
    },
    {
      name: 'Global Abortion Policies Database',
      url: 'https://abortion-policies.srhr.org/',
    },
    {
      name: 'World Federation of Right to Die Societies',
      url: 'https://wfrtds.org/world-map/',
    },
    {
      name: 'Reproductive health law · Djibouti',
      url: 'https://www.ungeneva.org/en/news-media/meeting-summary/2024/02/examen-de-djibouti-au-cedaw-les-experts-saluent-des-progres-mais',
    },
  ],
};
