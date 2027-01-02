import type { Politics } from '../../types';
import photo0 from './portraits/netumbo-nandi-ndaitwah.jpg';

export const politics: Politics = {
  system: 'Presidential republic',
  systemDefinition:
    'Voters elect a president separately from the National Assembly. The president directs the executive and appoints a prime minister to coordinate its work.',
  headOfState: {
    title: 'President',
    name: 'Netumbo Nandi-Ndaitwah',
    since: '21 March 2025',
    bio: 'A former foreign minister and vice president, she became Namibia’s first woman president.',
    portrait: photo0,
    portraitCredit: 'Foreign and Commonwealth Office, CC BY 2.0',
    wiki: 'https://en.wikipedia.org/wiki/Netumbo_Nandi-Ndaitwah',
  },
  headOfGovernment: {
    title: 'President',
    name: 'Netumbo Nandi-Ndaitwah',
    since: '21 March 2025',
    bio: 'A former foreign minister and vice president, she became Namibia’s first woman president.',
    portrait: photo0,
    portraitCredit: 'Foreign and Commonwealth Office, CC BY 2.0',
    wiki: 'https://en.wikipedia.org/wiki/Netumbo_Nandi-Ndaitwah',
    party: 'SWAPO',
  },
  parliament: {
    name: 'National Assembly',
    seats: 96,
    lastElection: 'November 2024',
    nextElection: '2029',
    source: {
      name: 'Election results · 2024 Namibian general election',
      url: 'https://en.wikipedia.org/wiki/2024_Namibian_general_election',
    },
    parties: [
      {
        short: 'SWAPO',
        name: 'SWAPO Party',
        seats: 51,
        ideology: 'Former liberation movement',
        spectrum: -1,
        inGovernment: true,
        color: '#924838',
      },
      {
        short: 'IPC',
        name: 'Independent Patriots for Change',
        seats: 20,
        ideology: 'Institutional reform',
        spectrum: 0,
        inGovernment: false,
        color: '#355f85',
      },
      {
        short: 'AR',
        name: 'Affirmative Repositioning',
        seats: 6,
        ideology: 'Urban land reform',
        spectrum: 0,
        inGovernment: false,
        color: '#589065',
      },
      {
        short: 'LPM',
        name: 'Landless People’s Movement',
        seats: 5,
        ideology: 'Land restitution',
        spectrum: 0,
        inGovernment: false,
        color: '#b58133',
      },
      {
        short: 'PDM',
        name: 'Popular Democratic Movement',
        seats: 5,
        ideology: 'Centre-right',
        spectrum: 1,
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
          'Voters elect a president separately from the National Assembly. The president directs the executive and appoints a prime minister to coordinate its work.',
      },
      {
        name: 'Prime Minister',
        role: 'Cabinet coordination',
        detail: 'Elijah Ngurare was appointed in March 2025 by President Nandi-Ndaitwah.',
      },
      {
        name: 'National Assembly',
        role: 'Legislature',
        detail: 'The elected chamber debates legislation and scrutinises government spending.',
      },
      {
        name: 'National Council',
        role: 'Institutional role',
        detail: 'Regional representatives review legislation.',
      },
      {
        name: 'Supreme Court',
        role: 'Judiciary',
        detail: 'Hears appeals from the lower courts.',
      },
    ],
    source: {
      name: 'CIA World Factbook · Namibia',
      url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/africa/wa.json',
    },
  },
  ideas: [
    {
      title: 'Land',
      text: 'Colonial dispossession still shapes debates about commercial farms.',
    },
    {
      title: 'Housing',
      text: 'Rapid urban growth has expanded informal settlements around Windhoek.',
    },
    {
      title: 'Mining',
      text: 'Uranium and diamond exports link the treasury to world markets.',
    },
    {
      title: 'Water',
      text: 'Windhoek recycles water to cope with an arid climate.',
    },
    {
      title: 'Regional power',
      text: 'Regional councils choose the members of the National Council.',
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
      summary: 'The 1975 law specifies limited health, fetal and sexual-offence grounds.',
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
      summary: 'The Factbook lists a residence requirement for naturalisation of 5 years. Other conditions apply.',
      confidence: 'estimate',
    },
    {
      topic: 'Family reunification',
      status: 'restricted',
      summary: 'The Immigration Control Act provides domicile for a person ordinarily resident in Namibia by virtue of a good-faith marriage to a Namibian citizen, subject to statutory conditions.',
      source: { name: 'Namibia Immigration Control Act', url: 'https://www.lac.org.na/laws/annoSTAT/Immigration%20Control%20Act%207%20of%201993.pdf' },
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
      name: 'CIA World Factbook · Namibia',
      url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/africa/wa.json',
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
      name: 'Cannabis in Namibia',
      url: 'https://en.wikipedia.org/wiki/Cannabis_in_Namibia',
    },
    {
      name: 'World Federation of Right to Die Societies',
      url: 'https://wfrtds.org/world-map/',
    },
  ],
};
