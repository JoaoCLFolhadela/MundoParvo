import type { Politics } from '../../types';
import photo0 from './portraits/irfaan-ali.jpg';

export const politics: Politics = {
  system: 'Presidential republic',
  systemDefinition:
    'The presidential candidate on the list winning the most votes becomes executive president and appoints the cabinet.',
  headOfState: {
    title: 'President',
    name: 'Irfaan Ali',
    since: '2020',
    bio: 'He served as housing minister before entering the presidency. His party won another term in 2025.',
    portrait: photo0,
    portraitCredit: 'Foreign, Commonwealth & Development Office, CC BY 4.0',
    wiki: 'https://en.wikipedia.org/wiki/Irfaan_Ali',
  },
  headOfGovernment: {
    title: 'President',
    name: 'Irfaan Ali',
    since: '2020',
    bio: 'He served as housing minister before entering the presidency. His party won another term in 2025.',
    portrait: photo0,
    portraitCredit: 'Foreign, Commonwealth & Development Office, CC BY 4.0',
    wiki: 'https://en.wikipedia.org/wiki/Irfaan_Ali',
    party: 'People’s Progressive Party/Civic',
  },
  parliament: {
    name: 'National Assembly · 2025 election',
    seats: 65,
    lastElection: 'September 2025',
    nextElection: '2030 expected',
    source: {
      name: 'Legislature · 2025 Guyanese general election',
      url: 'https://en.wikipedia.org/wiki/2025_Guyanese_general_election',
    },
    parties: [
      {
        short: 'PPP/C',
        name: 'People’s Progressive Party/Civic',
        seats: 36,
        ideology: 'Development and public investment',
        spectrum: 0,
        inGovernment: true,
        color: '#924838',
      },
      {
        short: 'WIN',
        name: 'We Invest in Nationhood',
        seats: 16,
        ideology: 'Household transfers and business',
        spectrum: 0,
        inGovernment: false,
        color: '#355f85',
      },
      {
        short: 'APNU',
        name: 'A Partnership for National Unity',
        seats: 12,
        ideology: 'National unity and social policy',
        spectrum: 0,
        inGovernment: false,
        color: '#589065',
      },
      {
        short: 'FG',
        name: 'Forward Guyana',
        seats: 1,
        ideology: 'Institutional reform',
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
        detail:
          'The presidential candidate on the list winning the most votes becomes executive president and appoints the cabinet.',
      },
      {
        name: 'National Assembly · 2025 election',
        role: 'Legislature',
        detail: 'The elected chamber debates legislation and scrutinises government spending.',
      },
      {
        name: 'Prime Minister',
        role: 'Institutional role',
        detail: 'Serves as principal assistant to the president and leads government business in the Assembly.',
      },
      {
        name: 'Caribbean Court of Justice',
        role: 'Judiciary',
        detail: 'Hears appeals from the lower courts.',
      },
    ],
    source: {
      name: 'CIA World Factbook · Guyana',
      url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/south-america/gy.json',
    },
  },
  ideas: [
    {
      title: 'Oil fund',
      text: 'How quickly should offshore revenue enter the budget?',
    },
    {
      title: 'Essequibo',
      text: 'Venezuela’s territorial claim shapes defence and diplomacy.',
    },
    {
      title: 'Flood barriers',
      text: 'Coastal communities rely on pumps and sea walls.',
    },
    {
      title: 'Interior access',
      text: 'Remote villages need reliable transport to clinics.',
    },
    {
      title: 'Forest payments',
      text: 'Carbon revenue raises questions about Indigenous land rights.',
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
      status: 'legal',
      summary: 'Available on request early in pregnancy under the Medical Termination of Pregnancy Act.',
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
      status: 'restricted',
      summary: 'Possession remains an offence. Small amounts of cannabis attract non-custodial penalties.',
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
      status: 'unverified',
      summary: 'A current general residence threshold for naturalisation has not been verified.',
      confidence: 'estimate',
    },
    {
      topic: 'Family reunification',
      status: 'unverified',
      summary: 'Eligibility by family relationship and residence status has not been verified.',
      confidence: 'estimate',
    },
    {
      topic: 'Death penalty',
      status: 'legal',
      summary: 'Capital punishment remains in law. This classification does not establish recent use.',
      confidence: 'estimate',
    },
  ],
  lawSources: [
    {
      name: 'CIA World Factbook · Guyana',
      url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/south-america/gy.json',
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
      name: 'Cannabis in Guyana',
      url: 'https://en.wikipedia.org/wiki/Cannabis_in_Guyana',
    },
    {
      name: 'World Federation of Right to Die Societies',
      url: 'https://wfrtds.org/world-map/',
    },
    {
      name: 'Ministry of Legal Affairs · Cannabis possession',
      url: 'https://www.mola.gov.gy/post/illegal-for-police-to-lock-up-persons-for-small-amounts-of-ganja-nandlall',
    },
  ],
};
