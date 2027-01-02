import type { Politics } from '../../types';
import photo0 from './portraits/dharam-gokhool.jpg';
import photo1 from './portraits/navin-ramgoolam.jpg';

export const politics: Politics = {
  system: 'Parliamentary republic',
  systemDefinition:
    'The Assembly elects a largely ceremonial president. The prime minister leads the cabinet and relies on an Assembly majority.',
  headOfState: {
    title: 'President',
    name: 'Dharam Gokhool',
    since: '7 December 2024',
    bio: 'A former education minister, he was chosen by the National Assembly after the 2024 general election.',
    portrait: photo0,
    portraitCredit: 'Hiteshsantokhee, CC BY-SA 4.0',
    wiki: 'https://en.wikipedia.org/wiki/Dharam_Gokhool',
  },
  headOfGovernment: {
    title: 'Prime Minister',
    name: 'Navin Ramgoolam',
    since: '13 November 2024',
    bio: 'A doctor by training and leader of the Labour Party, he previously governed in 1995–2000 and 2005–14.',
    portrait: photo1,
    portraitCredit: 'Cabinet Public Relations Office of the Cabinet Secretariat, CC BY 4.0',
    wiki: 'https://en.wikipedia.org/wiki/Navin_Ramgoolam',
    party: 'Labour Party',
  },
  parliament: {
    name: 'National Assembly · 2024 election',
    seats: 66,
    lastElection: 'November 2024',
    nextElection: '2029',
    source: {
      name: 'Election results · 2024 Mauritian general election',
      url: 'https://en.wikipedia.org/wiki/2024_Mauritian_general_election',
    },
    parties: [
      {
        short: 'PTr',
        name: 'Labour Party',
        seats: 35,
        ideology: 'Alliance for Change at the election',
        spectrum: -1,
        inGovernment: true,
        color: '#924838',
      },
      {
        short: 'MMM',
        name: 'Mauritian Militant Movement',
        seats: 19,
        ideology: 'Alliance for Change at the election',
        spectrum: -1,
        inGovernment: true,
        color: '#355f85',
      },
      {
        short: 'ND',
        name: 'New Democrats',
        seats: 3,
        ideology: 'Alliance for Change at the election',
        spectrum: 0,
        inGovernment: true,
        color: '#589065',
      },
      {
        short: 'ReA',
        name: 'Rezistans ek Alternativ',
        seats: 3,
        ideology: 'Environmentalism',
        spectrum: -2,
        inGovernment: true,
        color: '#b58133',
      },
      {
        short: 'OPR',
        name: 'Rodrigues People’s Organisation',
        seats: 2,
        ideology: 'Regional interests',
        spectrum: 0,
        inGovernment: false,
        color: '#865971',
      },
      {
        short: 'MSM',
        name: 'Militant Socialist Movement',
        seats: 1,
        ideology: 'Alliance Lepep',
        spectrum: 0,
        inGovernment: false,
        color: '#619998',
      },
      {
        short: 'PMSD',
        name: 'Parti Mauricien Social Démocrate',
        seats: 1,
        ideology: 'Alliance Lepep',
        spectrum: 0,
        inGovernment: false,
        color: '#75624d',
      },
    ],
  },
  power: {
    holders: [
      {
        name: 'President',
        role: 'Head of state',
        detail:
          'The Assembly elects a largely ceremonial president. The prime minister leads the cabinet and relies on an Assembly majority.',
      },
      {
        name: 'Prime Minister',
        role: 'Head of government',
        detail: 'Leads the cabinet and coordinates the work of ministers.',
      },
      {
        name: 'National Assembly · 2024 election',
        role: 'Legislature',
        detail: 'The elected chamber debates legislation and scrutinises government spending.',
      },
      {
        name: 'Rodrigues Regional Assembly',
        role: 'Institutional role',
        detail: 'Elected representatives administer devolved matters on Rodrigues.',
      },
      {
        name: 'Supreme Court',
        role: 'Judiciary',
        detail: 'Hears appeals from the lower courts.',
      },
    ],
    source: {
      name: 'CIA World Factbook · Mauritius',
      url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/africa/mp.json',
    },
  },
  ideas: [
    {
      title: 'Electoral balance',
      text: 'Additional seats seek to balance community representation after constituency votes.',
    },
    {
      title: 'Rodrigues',
      text: 'An island assembly manages a range of local affairs.',
    },
    {
      title: 'Sugar transition',
      text: 'Textiles, finance and tourism have broadened the economy beyond cane.',
    },
    {
      title: 'Coast',
      text: 'Beach erosion threatens both villages and hotels.',
    },
    {
      title: 'Languages',
      text: 'Creole dominates daily speech while English and French have important public roles.',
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
      summary: 'The law specifies exceptions for health risks, serious fetal impairment and certain sexual offences.',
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
      summary: 'ILGA lists no legal gender recognition procedure or self-identification route.',
      source: { name: 'ILGA World Database', url: 'https://database.ilga.org/mauritius-lgbti' },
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
        'The Factbook lists a residence requirement for naturalisation of 5 out of the previous 7 years including the last 12 months. Other conditions apply.',
      confidence: 'estimate',
    },
    {
      topic: 'Family reunification',
      status: 'restricted',
      summary: 'Non-citizen spouses of Mauritian citizens may apply for residence permits; dependants of eligible expatriates may also reside under applicable rules.',
      source: { name: 'Mauritius Passport and Immigration Office', url: 'https://dha.govmu.org/Pages/Services/Residence-Permit-and-Visa.aspx' },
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
      name: 'CIA World Factbook · Mauritius',
      url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/africa/mp.json',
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
      name: 'Cannabis in Mauritius',
      url: 'https://en.wikipedia.org/wiki/Cannabis_in_Mauritius',
    },
    {
      name: 'World Federation of Right to Die Societies',
      url: 'https://wfrtds.org/world-map/',
    },
  ],
};
