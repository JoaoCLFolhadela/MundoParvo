import type { Politics } from '../../types';
import photo0 from './portraits/hamad-bin-isa-al-khalifa.jpg';
import photo1 from './portraits/salman-bin-hamad-al-khalifa.jpg';

export const politics: Politics = {
  system: 'Constitutional monarchy',
  systemDefinition:
    'The king appoints the prime minister and the upper chamber. The elected Council of Representatives shares legislative powers with that chamber.',
  headOfState: {
    title: 'King',
    name: 'Hamad bin Isa Al Khalifa',
    since: '2002',
    bio: 'He succeeded his father as emir in 1999 and took the title of king in 2002.',
    portrait: photo0,
    portraitCredit: 'DHSgov, Public domain',
    wiki: 'https://en.wikipedia.org/wiki/Hamad_bin_Isa_Al_Khalifa',
  },
  headOfGovernment: {
    title: 'Prime Minister',
    name: 'Salman bin Hamad Al Khalifa',
    since: '11 November 2020',
    bio: 'The crown prince chaired the Economic Development Board and served as first deputy prime minister.',
    portrait: photo1,
    portraitCredit: 'Number 10, CC BY 4.0',
    wiki: 'https://en.wikipedia.org/wiki/Salman_bin_Hamad_Al_Khalifa',
    party: 'Royal family',
  },
  parliament: {
    name: 'Council of Representatives',
    seats: 40,
    lastElection: 'November 2022',
    nextElection: 'Term extended to December 2027',
    source: {
      name: 'The Media Line · Bahrain election results, 2022',
      url: 'https://themedialine.org/by-region/bahraini-elections-see-highest-turnout-rate-ever-at-72/',
    },
    parties: [
      {
        short: 'IND',
        name: 'Other representatives',
        seats: 36,
        ideology: 'Members outside the two listed winning societies',
        spectrum: 0,
        inGovernment: false,
        color: '#924838',
      },
      {
        short: 'PT',
        name: 'Progressive Democratic Tribune',
        seats: 3,
        ideology: 'Left-wing society',
        spectrum: -1,
        inGovernment: false,
        color: '#355f85',
      },
      {
        short: 'IL',
        name: 'Islamic League',
        seats: 1,
        ideology: 'Shia political society',
        spectrum: 0,
        inGovernment: false,
        color: '#589065',
      },
      {
        short: 'AS',
        name: 'Al Asalah',
        seats: 0,
        ideology: 'Sunni political society',
        spectrum: 2,
        inGovernment: false,
        color: '#b58133',
      },
    ],
  },
  power: {
    holders: [
      {
        name: 'King',
        role: 'Head of state',
        detail:
          'The king appoints the prime minister and the upper chamber. The elected Council of Representatives shares legislative powers with that chamber.',
      },
      {
        name: 'Prime Minister',
        role: 'Head of government',
        detail: 'Leads the cabinet and coordinates the work of ministers.',
      },
      {
        name: 'Council of Representatives',
        role: 'Legislature',
        detail: 'The elected chamber debates legislation and scrutinises government spending.',
      },
      {
        name: 'Shura Council',
        role: 'Institutional role',
        detail: 'The king appoints forty members to review legislation.',
      },
      {
        name: 'Court of Cassation',
        role: 'Judiciary',
        detail: 'Hears appeals from the lower courts.',
      },
    ],
    source: {
      name: 'CIA World Factbook · Bahrain',
      url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/middle-east/ba.json',
    },
  },
  ideas: [
    {
      title: 'Representation',
      text: 'An elected lower chamber shares legislative work with an appointed council.',
    },
    {
      title: 'Oil',
      text: 'Refining and aluminium production rely on secure energy supplies.',
    },
    {
      title: 'Labour',
      text: 'Employers depend on migrant workers across construction and services.',
    },
    {
      title: 'Housing',
      text: 'Limited land puts pressure on housing and coastal reclamation.',
    },
    {
      title: 'Water',
      text: 'Desalination supplies much of the drinking water.',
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
      summary: 'Medical grounds include threats to life or health.',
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
      status: 'restricted',
      summary: 'The 2023 human rights report says courts permitted gender-marker changes, without describing a self-declaration process.',
      source: { name: 'US Department of State Human Rights Report', url: 'https://2021-2025.state.gov/reports/2023-country-reports-on-human-rights-practices/bahrain/' },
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
      summary: 'The ID authority requires the full face visible in identity-card photographs. At polling centres, female staff verify veiled voters’ identities in a designated private place.',
      source: { name: 'Bahrain National Institution for Human Rights', url: 'https://www.nihr.org.bh/EN/About/Reports/en/MediaHandler/GenericHandler/documents/download/NIHRReportforElectionsMonitoring-2022.pdf' },
      confidence: 'estimate',
    },
    {
      topic: 'Citizenship',
      status: 'restricted',
      summary:
        'The Factbook lists a residence requirement for naturalisation of 25 years; 15 years for Arab nationals. Other conditions apply.',
      confidence: 'estimate',
    },
    {
      topic: 'Family reunification',
      status: 'restricted',
      summary: 'Employers can request residence permits for employees\' spouses, subject to documentation and eligibility rules.',
      source: { name: 'Bahrain National Portal', url: 'https://www.bahrain.bh/wps/portal/en/BNP/ServicesCatalogue/GSX-UI-PServiceDetails?psID=2675' },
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
      name: 'CIA World Factbook · Bahrain',
      url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/middle-east/ba.json',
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
      name: 'Cannabis in Bahrain',
      url: 'https://en.wikipedia.org/wiki/Cannabis_in_Bahrain',
    },
    {
      name: 'World Federation of Right to Die Societies',
      url: 'https://wfrtds.org/world-map/',
    },
    {
      name: 'Bahrain · legislative term extension',
      url: 'https://en.wikipedia.org/wiki/Next_Bahraini_general_election',
    },
  ],
};
