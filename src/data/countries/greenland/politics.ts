import type { Politics } from '../../types';
import photo0 from './portraits/frederik-x.jpg';
import photo1 from './portraits/jens-frederik-nielsen.jpg';

export const politics: Politics = {
  system: 'Autonomous parliamentary government within Denmark',
  systemDefinition:
    'The local parliament chooses the government. Denmark retains responsibility for defence and parts of foreign policy.',
  headOfState: {
    title: 'King',
    name: 'Frederik X',
    since: '2024',
    bio: 'Frederik studied political science and worked in diplomatic posts before becoming king.',
    wiki: 'https://en.wikipedia.org/wiki/Frederik_X',
    portrait: photo0,
    portraitCredit: 'Finnish Government, CC BY 2.0',
  },
  headOfGovernment: {
    title: 'Prime Minister of Greenland',
    name: 'Jens-Frederik Nielsen',
    since: '2025',
    bio: 'Nielsen served as Greenland’s minister of labour and mineral resources from 2020 to 2021.',
    wiki: 'https://en.wikipedia.org/wiki/Jens-Frederik_Nielsen',
    portrait: photo1,
    portraitCredit: 'Christian Ursilva, CC BY-SA 4.0',
    party: 'Demokraatit',
  },
  parliament: {
    name: 'Inatsisartut',
    seats: 31,
    lastElection: '2025-03-11',
    nextElection: 'Date unconfirmed',
    source: {
      name: 'Legislative results · Greenland',
      url: 'https://rigsombudsmanden.gl/media/eztose1v/temaorientering-nr-2-2025.pdf',
    },
    parties: [
      {
        short: 'Demokraatit',
        name: 'Demokraatit',
        seats: 10,
        color: '#924838',
        spectrum: 0,
        ideology:
          'Founded in 2002, the party supports private enterprise and a gradual approach to Greenlandic independence.',
        inGovernment: true,
      },
      {
        short: 'Naleraq',
        name: 'Naleraq',
        seats: 8,
        color: '#355f85',
        spectrum: 0,
        ideology:
          'Founded by Hans Enoksen in 2014, the party prioritises Greenlandic independence and the interests of outlying settlements.',
        inGovernment: false,
      },
      {
        short: 'Inuit Ataqatigiit',
        name: 'Inuit Ataqatigiit',
        seats: 7,
        color: '#589065',
        spectrum: -2,
        ideology: 'The Inuit socialist party supports Greenlandic independence and a strong public sector.',
        inGovernment: true,
      },
      {
        short: 'Siumut',
        name: 'Siumut',
        seats: 4,
        color: '#b58133',
        spectrum: -1,
        ideology: 'Founded in 1977, the party helped advance Greenlandic home rule and supports eventual independence.',
        inGovernment: false,
      },
      {
        short: 'Atassut',
        name: 'Atassut',
        seats: 2,
        color: '#865971',
        spectrum: 0,
        ideology:
          'The liberal party supports continued ties with Denmark and has historically opposed rapid independence.',
        inGovernment: false,
      },
    ],
  },
  power: {
    holders: [
      {
        name: 'King',
        role: 'Head of state',
        detail:
          'The local parliament chooses the government. Denmark retains responsibility for defence and parts of foreign policy.',
      },
      {
        name: 'Prime Minister of Greenland',
        role: 'Head of government',
        detail: 'Leads the executive and coordinates the work of ministers.',
      },
      {
        name: 'Inatsisartut',
        role: 'Legislature',
        detail: 'Demokraatit won 10 seats, Naleraq 8, Inuit Ataqatigiit 7, Siumut 4 and Atassut 2.',
      },
      {
        name: 'High Court of Greenland',
        role: 'Judiciary',
        detail: 'Hears appeals and interprets the law within its jurisdiction.',
      },
    ],
    source: {
      name: 'Government · Greenland',
      url: 'https://en.wikipedia.org/wiki/Politics_of_Greenland',
    },
  },
  ideas: [
    {
      title: 'Self-government',
      text: 'Greenland controls many domestic matters while Denmark retains responsibilities including defence.',
    },
    {
      title: 'Independence',
      text: 'Debate centres on how a sovereign state would finance public services.',
    },
    {
      title: 'Minerals',
      text: 'Mining proposals bring jobs, environmental protection and local consent into the same debate.',
    },
    {
      title: 'Executive authority',
      text: 'The local parliament chooses the government. Denmark retains responsibility for defence and parts of foreign policy.',
    },
    {
      title: 'Representation',
      text: 'Demokraatit won 10 seats, Naleraq 8, Inuit Ataqatigiit 7, Siumut 4 and Atassut 2.',
    },
  ],
  laws: [
    {
      topic: 'Same-sex marriage',
      status: 'legal',
      summary: 'Same-sex couples can marry under local law.',
      confidence: 'estimate',
    },
    {
      topic: 'Abortion',
      status: 'legal',
      summary:
        'Abortion is available on request through the end of week 12. Later termination requires a panel’s authorisation.',
      confidence: 'estimate',
    },
    {
      topic: "Women's rights",
      status: 'legal',
      summary: 'Women have the right to vote in legislative elections. This entry covers voting rights only.',
      confidence: 'estimate',
    },
    {
      topic: 'Gender self-identification',
      status: 'legal',
      summary: 'A 2016 decree extended Denmark’s self-declaration procedure to Greenland for adults aged 18 or over.',
      source: { name: 'ILGA World Database', url: 'https://database.ilga.org/legal-gender-recognition' },
      confidence: 'estimate',
    },
    {
      topic: 'Assisted dying',
      status: 'unverified',
      summary: 'The current rules on assisted dying have not been verified.',
      confidence: 'estimate',
    },
    {
      topic: 'Drug possession',
      status: 'banned',
      summary: 'Greenland regulates controlled drugs under its own 2022 law. Unauthorized possession is prohibited and penalties for illegal drugs are strict.',
      source: { name: 'Greenland legislation', url: 'https://nalunaarutit.gl/groenlandsk-lovgivning/2022/l-24-2022?sc_lang=da' },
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
      summary: 'Greenland shares Danish citizenship. Some applicants can acquire it by declaration, while others must apply for naturalisation through the police.',
      source: { name: 'Danish High Commissioner in Greenland', url: 'https://rigsombudsmanden.gl/sagsomraader/indfoedsret/' },
      confidence: 'estimate',
    },
    {
      topic: 'Family reunification',
      status: 'restricted',
      summary: 'Family reunification residence permits are available to qualifying spouses or partners and children under Greenland\'s immigration rules.',
      source: { name: 'Danish Immigration Service', url: 'https://nyidanmark.dk/en-GB/You-want-to-apply/The-Faroe-Islands-and-Greenland/Family-reunification-in-Greenland' },
      confidence: 'estimate',
    },
    {
      topic: 'Death penalty',
      status: 'banned',
      summary: 'Capital punishment has been abolished for all crimes.',
      confidence: 'estimate',
    },
  ],
  lawSources: [
    {
      name: 'World Factbook · Greenland',
      url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/north-america/gl.json',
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
      name: 'Greenland · Abortion',
      url: 'https://nun.gl/-/media/landslaegeembedet/udgivelser/aarsrapport-2024/nun-rsrapport-aborter-2024-dk.pdf',
    },
  ],
};
