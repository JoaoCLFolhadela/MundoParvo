import type { Politics } from '../../types';
import photo0 from './portraits/salva-kiir-mayardit.jpg';

export const politics: Politics = {
  system: 'Transitional presidential government',
  systemDefinition:
    'A transitional presidency and cabinet share offices under a peace agreement. The national legislature was reconstituted by appointment.',
  headOfState: {
    title: 'President',
    name: 'Salva Kiir Mayardit',
    since: '2011',
    bio: 'Kiir served as Sudan’s first vice president from 2005 until South Sudan gained independence in 2011.',
    wiki: 'https://en.wikipedia.org/wiki/Salva_Kiir_Mayardit',
    portrait: photo0,
    portraitCredit: 'Presidential Press and Information Office of Russia, CC BY 4.0',
  },
  headOfGovernment: {
    title: 'President',
    name: 'Salva Kiir Mayardit',
    since: '2011',
    bio: 'Kiir served as Sudan’s first vice president from 2005 until South Sudan gained independence in 2011.',
    wiki: 'https://en.wikipedia.org/wiki/Salva_Kiir_Mayardit',
    portrait: photo0,
    portraitCredit: 'Presidential Press and Information Office of Russia, CC BY 4.0',
    party: "Sudan People's Liberation Movement",
  },
  parliament: {
    name: 'Transitional National Legislative Assembly',
    seats: 550,
    lastElection: 'No vote since independence',
    nextElection: 'Date unconfirmed',
    source: {
      name: 'Legislative results · South Sudan',
      url: 'https://data.ipu.org/parliament/SS/SS-LC01/',
    },
    parties: [
      {
        short: 'A',
        name: 'Appointed transitional members',
        seats: 550,
        color: '#924838',
        spectrum: 0,
        ideology: 'The peace agreement allocates seats among parties and other signatories.',
        inGovernment: false,
      },
    ],
    composition: 'appointed',
  },
  power: {
    holders: [
      {
        name: 'President',
        role: 'Head of state',
        detail:
          'A transitional presidency and cabinet share offices under a peace agreement. The national legislature was reconstituted by appointment.',
      },
      {
        name: 'Transitional National Legislative Assembly',
        role: 'Legislature',
        detail: 'The transitional legislature was appointed under the peace agreement.',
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
      name: 'Government · South Sudan',
      url: 'https://en.wikipedia.org/wiki/Politics_of_South_Sudan',
    },
  },
  ideas: [
    {
      title: 'Peace agreement',
      text: 'Power sharing and integration of armed forces are central to the transition.',
    },
    {
      title: 'Oil routes',
      text: 'Crude exports depend on pipelines through Sudan.',
    },
    {
      title: 'Flood displacement',
      text: 'Seasonal floods can move entire communities away from farms and pastures.',
    },
    {
      title: 'Executive authority',
      text: 'A transitional presidency and cabinet share offices under a peace agreement. The national legislature was reconstituted by appointment.',
    },
    {
      title: 'Representation',
      text: 'The transitional legislature was appointed under the peace agreement.',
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
      status: 'restricted',
      summary:
        'The Penal Code permits termination in good faith to save the woman’s life. Other abortions are criminalised.',
      confidence: 'estimate',
    },
    {
      topic: "Women's rights",
      status: 'restricted',
      summary: 'The Constitution guarantees equal dignity, but customary rules and gaps in family and property law can limit women’s rights.',
      source: { name: 'World Bank', url: 'https://documents1.worldbank.org/curated/en/723961596172568911/pdf/Getting-it-Right-Strengthening-Gender-Outcomes-in-South-Sudan.pdf' },
      confidence: 'estimate',
    },
    {
      topic: 'Gender self-identification',
      status: 'banned',
      summary: 'The 2022 human rights report states that there is no legal process to update gender markers.',
      source: { name: 'US Department of State Human Rights Report', url: 'https://2021-2025.state.gov/reports/2022-country-reports-on-human-rights-practices/south-sudan/' },
      confidence: 'estimate',
    },
    {
      topic: 'Assisted dying',
      status: 'unverified',
      summary: 'The Penal Code penalises abetting suicide by a minor or a person lacking capacity. This provision does not establish a general medical aid-in-dying regime.',
      source: { name: 'South Sudan Penal Code Act', url: 'https://www.wipo.int/wipolex/en/legislation/details/11413' },
      confidence: 'estimate',
    },
    {
      topic: 'Drug possession',
      status: 'banned',
      summary:
        'The Penal Code penalises unlawful possession or use of dangerous drugs. Section 384 permits a fine or up to five years in prison.',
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
      summary: 'The Factbook reports a naturalisation residence requirement of 10 years. Additional conditions apply.',
      confidence: 'estimate',
    },
    {
      topic: 'Family reunification',
      status: 'restricted',
      summary: 'A residence permit extends to the foreign resident\'s spouse or spouses, children and dependants under the Passport and Immigration Act.',
      source: { name: 'South Sudan Passport and Immigration Act', url: 'https://mofaic.gov.ss/wp-content/uploads/2023/03/Passport-and-Immigration-Act-2011.pdf' },
      confidence: 'estimate',
    },
    {
      topic: 'Death penalty',
      status: 'legal',
      summary: 'Capital punishment remains in law. This does not indicate how often it is used.',
      confidence: 'estimate',
    },
  ],
  lawSources: [
    {
      name: 'World Factbook · South Sudan',
      url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/africa/od.json',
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
      name: 'South Sudan · Abortion',
      url: 'https://hbto.euclid.int/country/?c=ss',
    },
    {
      name: 'South Sudan · Drug possession',
      url: 'https://sherloc.unodc.org/cld/en/legislation/ssd/penal_code_act/chapter_xxvi/article_384/article_384.html?lng=en&tmpl=sherloc',
    },
  ],
};
