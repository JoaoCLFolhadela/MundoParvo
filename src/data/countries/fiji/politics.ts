import type { Politics } from '../../types';
import photo0 from './portraits/naiqama-lalabalavu.jpg';
import photo1 from './portraits/sitiveni-rabuka.jpg';

export const politics: Politics = {
  system: 'Parliamentary republic',
  systemDefinition:
    'Parliament chooses the president and determines who leads the government. A single national constituency elects MPs by proportional representation.',
  headOfState: {
    title: 'President',
    name: 'Naiqama Lalabalavu',
    since: '12 November 2024',
    bio: 'A paramount chief from Vanua Levu, he served as speaker before Parliament chose him as president.',
    portrait: photo0,
    portraitCredit: 'US Embassy Suva, Public domain',
    wiki: 'https://en.wikipedia.org/wiki/Naiqama_Lalabalavu',
  },
  headOfGovernment: {
    title: 'Prime Minister',
    name: 'Sitiveni Rabuka',
    since: '24 December 2022',
    bio: 'A former military commander, he held the premiership in the 1990s and returned at the head of a coalition.',
    portrait: photo1,
    portraitCredit: 'Cabinet Secretariat, CC BY 4.0',
    wiki: 'https://en.wikipedia.org/wiki/Sitiveni_Rabuka',
    party: 'People’s Alliance',
  },
  parliament: {
    name: 'Parliament at the 2022 election',
    seats: 55,
    lastElection: 'December 2022',
    nextElection: 'February 2027',
    source: {
      name: 'Election results · 2022 Fijian general election',
      url: 'https://en.wikipedia.org/wiki/2022_Fijian_general_election',
    },
    parties: [
      {
        short: 'FF',
        name: 'FijiFirst',
        seats: 26,
        ideology: 'Dissolved after the election',
        spectrum: 0,
        inGovernment: false,
        color: '#924838',
      },
      {
        short: 'PA',
        name: 'People’s Alliance',
        seats: 21,
        ideology: 'Led by Sitiveni Rabuka',
        spectrum: 0,
        inGovernment: true,
        color: '#355f85',
      },
      {
        short: 'NFP',
        name: 'National Federation Party',
        seats: 5,
        ideology: 'Multiethnic coalition partner',
        spectrum: 0,
        inGovernment: true,
        color: '#589065',
      },
      {
        short: 'SODELPA',
        name: 'Social Democratic Liberal Party',
        seats: 3,
        ideology: 'Indigenous interests',
        spectrum: 0,
        inGovernment: true,
        color: '#b58133',
      },
    ],
  },
  power: {
    holders: [
      {
        name: 'President',
        role: 'Head of state',
        detail:
          'Parliament chooses the president and determines who leads the government. A single national constituency elects MPs by proportional representation.',
      },
      {
        name: 'Prime Minister',
        role: 'Head of government',
        detail: 'Leads the cabinet and coordinates the work of ministers.',
      },
      {
        name: 'Parliament at the 2022 election',
        role: 'Legislature',
        detail: 'The elected chamber debates legislation and scrutinises government spending.',
      },
      {
        name: 'Great Council of Chiefs',
        role: 'Institutional role',
        detail: 'A forum for traditional leaders on iTaukei affairs.',
      },
      {
        name: 'Supreme Court',
        role: 'Judiciary',
        detail: 'Hears appeals from the lower courts.',
      },
    ],
    source: {
      name: 'CIA World Factbook · Fiji',
      url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/australia-oceania/fj.json',
    },
  },
  ideas: [
    {
      title: 'Constitution',
      text: 'Debate continues over the rules adopted in 2013 after military rule.',
    },
    {
      title: 'Land leases',
      text: 'Much farmland is leased from customary landowners.',
    },
    {
      title: 'Climate relocation',
      text: 'Some coastal villages have moved inland as seas rise.',
    },
    {
      title: 'Sugar',
      text: 'Cane farmers face transport and milling costs.',
    },
    {
      title: 'Regional diplomacy',
      text: 'Suva hosts institutions serving the wider Pacific.',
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
      summary: 'Exceptions include health risks, rape, incest and serious fetal impairment.',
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
      status: 'banned',
      summary: 'A regional legal review reports that Fiji does not permit changes to legal gender markers.',
      source: { name: 'Regional legal research', url: 'https://www.weareaptn.org/resource/legal-gender-recognition-in-fiji-a-legal-and-policy-review-in-the-context-of-human-rights/' },
      confidence: 'estimate',
    },
    {
      topic: 'Assisted dying',
      status: 'banned',
      summary: 'There is no general legal route to physician-assisted dying.',
      confidence: 'estimate',
    },
    {
      topic: 'Drug possession',
      status: 'restricted',
      summary: 'Recreational cannabis possession is prohibited. Medical rules may differ.',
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
      summary:
        'The Factbook lists a residence requirement for naturalisation of at least 5 years residency out of the 10 years preceding application. Other conditions apply.',
      confidence: 'estimate',
    },
    {
      topic: 'Family reunification',
      status: 'restricted',
      summary: 'Dependent family members of legally resident migrants may obtain a special purpose permit. Certain diplomatic and government families are exempt from permits.',
      source: { name: 'IOM Migration Governance Indicators', url: 'https://publications.iom.int/system/files/pdf/MGI-Fiji-2022.pdf' },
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
      name: 'CIA World Factbook · Fiji',
      url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/australia-oceania/fj.json',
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
      name: 'Cannabis in Fiji',
      url: 'https://en.wikipedia.org/wiki/Cannabis_in_Fiji',
    },
    {
      name: 'World Federation of Right to Die Societies',
      url: 'https://wfrtds.org/world-map/',
    },
    {
      name: 'Fiji · election calendar',
      url: 'https://en.wikipedia.org/wiki/2027_Fijian_general_election',
    },
  ],
};
