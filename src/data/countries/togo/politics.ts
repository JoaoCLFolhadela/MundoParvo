import type { Politics } from '../../types';
import photo0 from './portraits/jean-lucien-savi-de-tove.jpg';
import photo1 from './portraits/faure-gnassingbe.jpg';

export const politics: Politics = {
  system: 'Parliamentary republic',
  systemDefinition:
    'The president represents the state. The president of the Council of Ministers exercises executive authority under the 2024 constitution.',
  headOfState: {
    title: 'President',
    name: 'Jean-Lucien Savi de Tové',
    since: '2025',
    bio: 'A former minister of trade, he was elected president by Parliament in May 2025 under the new constitution.',
    portrait: photo0,
    portraitCredit: 'Magnussen, Friedrich (1914-1987), CC BY-SA 3.0 de',
    wiki: 'https://en.wikipedia.org/wiki/Jean-Lucien_Savi_de_Tové',
  },
  headOfGovernment: {
    title: 'President of the Council of Ministers',
    name: 'Faure Gnassingbé',
    since: '2025',
    bio: 'He was president from 2005 to 2025. Under the new constitution he became president of the Council of Ministers.',
    portrait: photo1,
    portraitCredit: '内閣官房内閣広報室, CC BY 4.0',
    wiki: 'https://en.wikipedia.org/wiki/Faure_Gnassingbé',
    party: 'Union for the Republic',
  },
  parliament: {
    name: 'National Assembly',
    seats: 113,
    lastElection: 'April 2024',
    nextElection: '2030 expected',
    source: {
      name: 'Inter-Parliamentary Union · Togo election',
      url: 'https://data.ipu.org/parliament/TG/TG-LC01/election/TG-LC01-E20240429/',
    },
    parties: [
      {
        short: 'UNIR',
        name: 'Union for the Republic',
        seats: 108,
        ideology: 'Presidential governing party',
        spectrum: 0,
        inGovernment: true,
        color: '#924838',
      },
      {
        short: 'ADDI',
        name: 'Alliance of Democrats for Integral Development',
        seats: 2,
        ideology: 'Democratic development',
        spectrum: 0,
        inGovernment: false,
        color: '#355f85',
      },
      {
        short: 'ANC',
        name: 'National Alliance for Change',
        seats: 1,
        ideology: 'Opposition reform',
        spectrum: 0,
        inGovernment: false,
        color: '#589065',
      },
      {
        short: 'DMP',
        name: 'Dynamic for the Majority of the People',
        seats: 1,
        ideology: 'Opposition alliance',
        spectrum: 0,
        inGovernment: false,
        color: '#b58133',
      },
      {
        short: 'FDR',
        name: 'Democratic Forces for the Republic',
        seats: 1,
        ideology: 'Constitutional reform',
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
          'The president represents the state. The president of the Council of Ministers exercises executive authority under the 2024 constitution.',
      },
      {
        name: 'President of the Council of Ministers',
        role: 'Head of government',
        detail: 'Coordinates government business and the work of ministers.',
      },
      {
        name: 'National Assembly',
        role: 'Legislature',
        detail: 'Members debate legislation and the budget.',
      },
      {
        name: 'Senate',
        role: 'Institutional role',
        detail: 'The upper chamber participates in legislation.',
      },
      {
        name: 'Constitutional Court',
        role: 'Judiciary',
        detail: 'Hears appeals under the national judicial system.',
      },
    ],
    source: {
      name: 'Australian DFAT · Togo heads of government',
      url: 'https://www.dfat.gov.au/geo/heads-of-government/togo',
    },
  },
  ideas: [
    {
      title: 'Constitution',
      text: 'The 2024 constitution shifted executive power to the president of the Council.',
    },
    {
      title: 'Protests',
      text: 'Opponents have challenged the concentration of political power.',
    },
    {
      title: 'Trade',
      text: 'Lomé’s port supports trade with neighbouring countries.',
    },
    {
      title: 'Agriculture',
      text: 'Cotton and food crops support rural incomes.',
    },
    {
      title: 'Jobs',
      text: 'Young workers seek opportunities in a growing urban economy.',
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
      summary: 'Grounds include threats to life, rape, incest and fetal conditions incompatible with life.',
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
      summary: 'The 2023 human rights report found no legal process for changing gender markers on official documents.',
      source: { name: 'US Department of State Human Rights Report', url: 'https://2021-2025.state.gov/wp-content/uploads/2024/02/528267_TOGO-2023-HUMAN-RIGHTS-REPORT.pdf#page=27' },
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
      summary: 'Official travel guidance states that possession of controlled drugs, including cannabis, is punishable.',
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
      status: 'unverified',
      summary: 'Spouses and descendants of foreigners eligible for a Togolese residence card are subject to residence requirements, with an exemption for minors from presenting the card.',
      source: { name: 'Togo public services portal', url: 'https://service-public.gouv.tg/service/62a3b6e4c07b617d9d1b9bd9/papiers-citoyennete/demande-de-carte-de-sejour' },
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
      name: 'CIA World Factbook · Togo',
      url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/africa/to.json',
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
      name: 'Reproductive health law · Togo',
      url: 'https://www.republicoftogo.com/toutes-les-rubriques/societe/prevenir-les-avortements-clandestins',
    },
    {
      name: 'Belgian foreign ministry · local law in Togo',
      url: 'https://diplomatie.belgium.be/fr/pays/togo/voyager-au-togo-conseils-aux-voyageurs/legislation-locale-au-togo',
    },
  ],
};
