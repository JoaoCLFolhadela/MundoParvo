import type { Politics } from '../../types';
import photo0 from './portraits/brice-clotaire-oligui-nguema.jpg';

export const politics: Politics = {
  system: 'Presidential republic',
  systemDefinition: 'The president directs the executive under the 2024 constitution, which abolished the premiership.',
  headOfState: {
    title: 'President',
    name: 'Brice Clotaire Oligui Nguema',
    since: '2023',
    bio: 'A former commander of the Republican Guard, he led the 2023 transition. He won the April 2025 presidential election with about 95% of the vote.',
    portrait: photo0,
    portraitCredit: 'The White House, Public domain',
    wiki: 'https://en.wikipedia.org/wiki/Brice_Oligui_Nguema',
  },
  headOfGovernment: {
    title: 'President',
    name: 'Brice Clotaire Oligui Nguema',
    since: '2023',
    bio: 'A former commander of the Republican Guard, he led the 2023 transition. He won the April 2025 presidential election with about 95% of the vote.',
    portrait: photo0,
    portraitCredit: 'The White House, Public domain',
    wiki: 'https://en.wikipedia.org/wiki/Brice_Oligui_Nguema',
    party: 'Democratic Union of Builders',
  },
  parliament: {
    name: 'National Assembly',
    seats: 145,
    lastElection: 'September–October 2025',
    nextElection: '2030 expected',
    source: {
      name: 'Inter-Parliamentary Union · Gabon election',
      url: 'https://data.ipu.org/parliament/GA/GA-LC01/election/GA-LC01-E20250927/',
    },
    parties: [
      {
        short: 'UDB',
        name: 'Democratic Union of Builders',
        seats: 101,
        ideology: 'Presidential development programme',
        spectrum: 0,
        inGovernment: true,
        color: '#924838',
      },
      {
        short: 'PDG',
        name: 'Gabonese Democratic Party',
        seats: 15,
        ideology: 'Former governing party',
        spectrum: 0,
        inGovernment: false,
        color: '#355f85',
      },
      {
        short: 'UN',
        name: 'National Union',
        seats: 2,
        ideology: 'Opposition and constitutional reform',
        spectrum: 0,
        inGovernment: false,
        color: '#589065',
      },
      {
        short: 'SDG',
        name: 'Gabonese Social Democrats',
        seats: 2,
        ideology: 'Social democracy',
        spectrum: 0,
        inGovernment: false,
        color: '#b58133',
      },
      {
        short: 'Others',
        name: 'Other parties and independents',
        seats: 25,
        ideology: 'Seats won by smaller groups',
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
        detail: 'The president directs the executive under the 2024 constitution, which abolished the premiership.',
      },
      {
        name: 'National Assembly',
        role: 'Legislature',
        detail: 'Members debate legislation and the budget.',
      },
      {
        name: 'Senate',
        role: 'Institutional role',
        detail: 'Senators are elected indirectly by local representatives.',
      },
      {
        name: 'Constitutional Court',
        role: 'Judiciary',
        detail: 'Hears appeals under the national judicial system.',
      },
    ],
    source: {
      name: 'Australian DFAT · Gabon heads of government',
      url: 'https://www.dfat.gov.au/geo/heads-of-government/gabon',
    },
  },
  ideas: [
    {
      title: 'Oil revenue',
      text: 'How can public spending adjust as mature oil fields decline?',
    },
    {
      title: 'Forests',
      text: 'Carbon finance and logging affect the value of forest protection.',
    },
    {
      title: 'Infrastructure',
      text: 'Road maintenance connects inland communities to markets.',
    },
    {
      title: 'Employment',
      text: 'Young people seek jobs beyond the public sector.',
    },
    {
      title: 'Institutions',
      text: 'The new constitution gives the president direct control of the executive.',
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
      summary:
        'Conditions include threats to life, severe fetal malformation, rape, incest and distress declared to a doctor. Time limits apply.',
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
      summary:
        'The Penal Code names cannabis and its derivatives among controlled substances. Unlawful possession is punishable.',
      confidence: 'estimate',
    },
    {
      topic: 'Face coverings',
      status: 'unverified',
      summary: 'Authorities announced identity checks for people wearing full-face veils. The current scope of any nationwide restrictions remains unverified.',
      source: { name: 'Saphirnews', url: 'https://www.saphirnews.com/Gabon-les-personnes-en-niqab-systematiquement-controlees-dans-la-rue_a21098.html' },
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
      summary: 'A Gabonese national with a foreign spouse may request an indefinite entry authorization for family reunification from the immigration directorate.',
      source: { name: 'Embassy of Gabon', url: 'https://fr.ambagabon.org/index.php/avis-aux-voyageurs/venir-en-france/rentrer-apres-expatriation' },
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
      name: 'CIA World Factbook · Gabon',
      url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/africa/gb.json',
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
      name: 'Reproductive health law · Gabon',
      url: 'https://sante.gouv.ga/lutte-contre-les-avortements-clandestins-le-ministre-echange-avec-les-gynecologues/',
    },
    {
      name: 'Gabon Official Gazette · Penal Code art. 208',
      url: 'https://journal-officiel.ga/code-penal',
    },
  ],
};
