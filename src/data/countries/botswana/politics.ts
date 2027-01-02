import type { Politics } from '../../types';
import photo0 from './portraits/duma-boko.jpg';

export const politics: Politics = {
  system: 'Parliamentary republic',
  systemDefinition:
    'The Assembly determines who serves as president. That office combines the roles of head of state and head of government.',
  headOfState: {
    title: 'President',
    name: 'Duma Boko',
    since: '1 November 2024',
    bio: 'A human rights lawyer, he led the coalition that ended nearly six decades of BDP rule.',
    portrait: photo0,
    portraitCredit: 'U.S. Department of State, Public domain',
    wiki: 'https://en.wikipedia.org/wiki/Duma_Boko',
  },
  headOfGovernment: {
    title: 'President',
    name: 'Duma Boko',
    since: '1 November 2024',
    bio: 'A human rights lawyer, he led the coalition that ended nearly six decades of BDP rule.',
    portrait: photo0,
    portraitCredit: 'U.S. Department of State, Public domain',
    wiki: 'https://en.wikipedia.org/wiki/Duma_Boko',
    party: 'UDC',
  },
  parliament: {
    name: 'National Assembly',
    seats: 61,
    lastElection: 'October 2024',
    nextElection: '2029',
    source: {
      name: 'Election results · 2024 Botswana general election',
      url: 'https://en.wikipedia.org/wiki/2024_Botswana_general_election',
    },
    parties: [
      {
        short: 'UDC',
        name: 'Umbrella for Democratic Change',
        seats: 36,
        ideology: 'Centre-left coalition',
        spectrum: -1,
        inGovernment: true,
        color: '#924838',
      },
      {
        short: 'BCP',
        name: 'Botswana Congress Party',
        seats: 15,
        ideology: 'Social democracy',
        spectrum: -1,
        inGovernment: false,
        color: '#355f85',
      },
      {
        short: 'BPF',
        name: 'Botswana Patriotic Front',
        seats: 5,
        ideology: 'Regional support in the Central District',
        spectrum: 0,
        inGovernment: false,
        color: '#589065',
      },
      {
        short: 'BDP',
        name: 'Botswana Democratic Party',
        seats: 4,
        ideology: 'Former governing party',
        spectrum: 0,
        inGovernment: false,
        color: '#b58133',
      },
      {
        short: 'IND',
        name: 'Independent',
        seats: 1,
        ideology: 'Unaffiliated',
        spectrum: 0,
        inGovernment: false,
        color: '#865971',
      },
    ],
  },
  power: {
    holders: [
      {
        name: 'President',
        role: 'Head of state',
        detail:
          'The Assembly determines who serves as president. That office combines the roles of head of state and head of government.',
      },
      {
        name: 'National Assembly',
        role: 'Legislature',
        detail: 'The elected chamber debates legislation and scrutinises government spending.',
      },
      {
        name: 'Ntlo ya Dikgosi',
        role: 'Institutional role',
        detail: 'Chiefs advise on customary law and community matters.',
      },
      {
        name: 'Court of Appeal',
        role: 'Judiciary',
        detail: 'Hears appeals from the lower courts.',
      },
    ],
    source: {
      name: 'CIA World Factbook · Botswana',
      url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/africa/bc.json',
    },
  },
  ideas: [
    {
      title: 'Diamonds',
      text: 'Public finances depend heavily on diamond sales, so slow demand affects budgets.',
    },
    {
      title: 'Diversification',
      text: 'Tourism and services offer work beyond the mines.',
    },
    {
      title: 'Water',
      text: 'Reservoirs serve growing towns through long droughts.',
    },
    {
      title: 'Consultation',
      text: 'Public meetings at the kgotla give residents a voice in local decisions.',
    },
    {
      title: 'Jobs',
      text: 'Young people face a difficult transition from school into paid work.',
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
      summary: 'Exceptions include serious risks to health and pregnancies resulting from sexual offences.',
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
      status: 'banned',
      summary: 'There is no general legal route to physician-assisted dying.',
      confidence: 'estimate',
    },
    {
      topic: 'Drug possession',
      status: 'restricted',
      summary: 'Licensed medical and research uses are distinct from recreational possession.',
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
      summary: 'Residence permits may be sought for accompanying spouses and children, with proof of family relationships.',
      source: { name: 'Government of Botswana', url: 'https://www.gov.bw/residency-and-work/residence-permit-application' },
      confidence: 'estimate',
    },
    {
      topic: 'Death penalty',
      status: 'legal',
      summary: 'Capital punishment remains in law. This does not indicate the frequency of executions.',
      confidence: 'estimate',
    },
  ],
  lawSources: [
    {
      name: 'CIA World Factbook · Botswana',
      url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/africa/bc.json',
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
      name: 'Cannabis in Botswana',
      url: 'https://en.wikipedia.org/wiki/Cannabis_in_Botswana',
    },
    {
      name: 'World Federation of Right to Die Societies',
      url: 'https://wfrtds.org/world-map/',
    },
  ],
};
