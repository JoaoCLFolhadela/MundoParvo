import type { Politics } from '../../types';
import photo0 from './portraits/nayib-bukele.jpg';

export const politics: Politics = {
  system: 'Presidential republic',
  systemDefinition:
    'The president directs the executive. A separately elected single chamber passes laws and appoints senior officials.',
  headOfState: {
    title: 'President',
    name: 'Nayib Bukele',
    since: '1 June 2019',
    bio: 'He served as mayor of Nuevo Cuscatlán and San Salvador before winning the presidency.',
    portrait: photo0,
    portraitCredit: 'AndreX, CC BY-SA 4.0',
    wiki: 'https://en.wikipedia.org/wiki/Nayib_Bukele',
  },
  headOfGovernment: {
    title: 'President',
    name: 'Nayib Bukele',
    since: '1 June 2019',
    bio: 'He served as mayor of Nuevo Cuscatlán and San Salvador before winning the presidency.',
    portrait: photo0,
    portraitCredit: 'AndreX, CC BY-SA 4.0',
    wiki: 'https://en.wikipedia.org/wiki/Nayib_Bukele',
    party: 'Nuevas Ideas',
  },
  parliament: {
    name: 'Legislative Assembly',
    seats: 60,
    lastElection: 'February 2024',
    nextElection: '2027',
    source: {
      name: 'Election results · 2024 Salvadoran general election',
      url: 'https://en.wikipedia.org/wiki/2024_Salvadoran_general_election',
    },
    parties: [
      {
        short: 'NI',
        name: 'Nuevas Ideas',
        seats: 54,
        ideology: 'Presidential party',
        spectrum: 0,
        inGovernment: true,
        color: '#924838',
      },
      {
        short: 'ARENA',
        name: 'Nationalist Republican Alliance',
        seats: 2,
        ideology: 'Conservative',
        spectrum: 2,
        inGovernment: false,
        color: '#355f85',
      },
      {
        short: 'PCN',
        name: 'National Coalition Party',
        seats: 2,
        ideology: 'Conservative',
        spectrum: 1,
        inGovernment: false,
        color: '#589065',
      },
      {
        short: 'PDC',
        name: 'Christian Democratic Party',
        seats: 1,
        ideology: 'Christian democracy',
        spectrum: 1,
        inGovernment: false,
        color: '#b58133',
      },
      {
        short: 'VAMOS',
        name: 'Vamos',
        seats: 1,
        ideology: 'Centrist',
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
          'The president directs the executive. A separately elected single chamber passes laws and appoints senior officials.',
      },
      {
        name: 'Legislative Assembly',
        role: 'Legislature',
        detail: 'The elected chamber debates legislation and scrutinises government spending.',
      },
      {
        name: 'Constitutional Chamber',
        role: 'Institutional role',
        detail: 'Reviews challenges to laws under the constitution.',
      },
      {
        name: 'Supreme Court of Justice',
        role: 'Judiciary',
        detail: 'Hears appeals from the lower courts.',
      },
    ],
    source: {
      name: 'CIA World Factbook · El Salvador',
      url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/central-america-n-caribbean/es.json',
    },
  },
  ideas: [
    {
      title: 'Security',
      text: 'The state of exception expanded detention powers in the campaign against gangs.',
    },
    {
      title: 'Courts',
      text: 'Changes to the constitutional chamber have placed judicial independence at the centre of debate.',
    },
    {
      title: 'Migration',
      text: 'Families rely on remittances from Salvadorans abroad.',
    },
    {
      title: 'Dollarisation',
      text: 'Using the US dollar limits independent monetary policy.',
    },
    {
      title: 'Volcanic energy',
      text: 'Geothermal generation makes use of underground heat near volcanoes.',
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
      status: 'banned',
      summary: 'The criminal law contains no express abortion exception.',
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
      summary: 'ILGA lists legal gender recognition as unavailable. A 2022 court ruling allowed name changes, but did not establish a self-identification procedure for gender markers.',
      source: { name: 'ILGA World Database', url: 'https://database.ilga.org/el-salvador-lgbti' },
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
      summary: 'Temporary residence to accompany a resident family member is available through the immigration authority.',
      source: { name: 'El Salvador Migration Directorate', url: 'https://www.migracion.gob.sv/wp-content/uploads/2022/01/F.24-PRORROGA-RESIDENCIA-TEMPORAL-PARA-ACOMPANAR-V6.pdf' },
      confidence: 'estimate',
    },
    {
      topic: 'Death penalty',
      status: 'restricted',
      summary: 'Only military offences in wartime can carry a death sentence.',
      confidence: 'estimate',
    },
  ],
  lawSources: [
    {
      name: 'CIA World Factbook · El Salvador',
      url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/central-america-n-caribbean/es.json',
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
      name: 'Cannabis in El Salvador',
      url: 'https://en.wikipedia.org/wiki/Cannabis_in_El_Salvador',
    },
    {
      name: 'World Federation of Right to Die Societies',
      url: 'https://wfrtds.org/world-map/',
    },
  ],
};
