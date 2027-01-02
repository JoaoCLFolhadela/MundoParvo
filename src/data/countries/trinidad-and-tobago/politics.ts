import type { Politics } from '../../types';
import photo0 from './portraits/christine-kangaloo.jpg';
import photo1 from './portraits/kamla-persad-bissessar.jpg';

export const politics: Politics = {
  system: 'Parliamentary republic',
  systemDefinition:
    'An electoral college of both houses elects a president. The prime minister needs the support of the lower house.',
  headOfState: {
    title: 'President',
    name: 'Christine Kangaloo',
    since: '2023',
    bio: 'A lawyer and former cabinet minister, she served as president of the Senate. An electoral college chose her as head of state in 2023.',
    portrait: photo0,
    portraitCredit: 'Aleem Khan, CC BY 2.0',
    wiki: 'https://en.wikipedia.org/wiki/Christine_Kangaloo',
  },
  headOfGovernment: {
    title: 'Prime Minister',
    name: 'Kamla Persad-Bissessar',
    since: '2025',
    bio: 'A lawyer and former attorney general, she was the first woman to lead the government. She returned to office after the 2025 election.',
    portrait: photo1,
    portraitCredit: 'US Embassy Trinidad and Tobago, Public domain',
    wiki: 'https://en.wikipedia.org/wiki/Kamla_Persad-Bissessar',
    party: 'United National Congress',
  },
  parliament: {
    name: 'House of Representatives · 2025 election',
    seats: 41,
    lastElection: 'April 2025',
    nextElection: '2030 expected',
    source: {
      name: 'Legislature · 2025 Trinidad and Tobago general election',
      url: 'https://en.wikipedia.org/wiki/2025_Trinidad_and_Tobago_general_election',
    },
    parties: [
      {
        short: 'UNC',
        name: 'United National Congress',
        seats: 26,
        ideology: 'Centre-left, social development',
        spectrum: -1,
        inGovernment: true,
        color: '#924838',
      },
      {
        short: 'PNM',
        name: 'People’s National Movement',
        seats: 13,
        ideology: 'National development and public services',
        spectrum: 0,
        inGovernment: false,
        color: '#355f85',
      },
      {
        short: 'TPP',
        name: 'Tobago People’s Party',
        seats: 2,
        ideology: 'Tobago autonomy',
        spectrum: 0,
        inGovernment: false,
        color: '#589065',
      },
      {
        short: 'PF',
        name: 'Patriotic Front',
        seats: 0,
        ideology: 'Constitutional reform',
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
          'An electoral college of both houses elects a president. The prime minister needs the support of the lower house.',
      },
      {
        name: 'Prime Minister',
        role: 'Head of government',
        detail: 'Leads the cabinet and coordinates the work of ministers.',
      },
      {
        name: 'House of Representatives · 2025 election',
        role: 'Legislature',
        detail: 'The elected chamber debates legislation and scrutinises government spending.',
      },
      {
        name: 'Senate',
        role: 'Institutional role',
        detail: 'Appointed senators review legislation.',
      },
      {
        name: 'Court of Appeal',
        role: 'Judiciary',
        detail: 'Hears appeals from the lower courts.',
      },
    ],
    source: {
      name: 'CIA World Factbook · Trinidad and Tobago',
      url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/central-america-n-caribbean/td.json',
    },
  },
  ideas: [
    {
      title: 'Gas supply',
      text: 'Declining output affects plants that use gas as fuel or feedstock.',
    },
    {
      title: 'Tobago',
      text: 'Local leaders seek more control over budgets.',
    },
    {
      title: 'Crime',
      text: 'Police powers and court delays shape the security debate.',
    },
    {
      title: 'Fuel subsidies',
      text: 'Price changes affect drivers and government revenue.',
    },
    {
      title: 'Flood control',
      text: 'Housing expansion adds pressure to drainage systems.',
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
      summary: 'Permitted in limited circumstances to protect life or health.',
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
      summary: 'A submission to the UN Human Rights Committee reports no government process for transgender people to change legal gender markers.',
      source: { name: 'UN Human Rights Committee submission', url: 'https://tbinternet.ohchr.org/_layouts/15/TreatyBodyExternal/DownloadDraft.aspx?key=Todm5PXptAqjYDO4Npqw0UUxhsqr%2FVTy9kCpFnPjcUsUq4wKRzbaq5%2FIl29uSvkm#page=10' },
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
      summary:
        'Possession of up to 30 grams of cannabis is exempt from the general offence. Public use is separately regulated.',
      confidence: 'estimate',
    },
    {
      topic: 'Face coverings',
      status: 'restricted',
      summary: 'The Public Holidays and Festivals Act penalizes appearing masked or disguised in public outside authorized festivals. The wording concerns masks and disguises and does not specifically mention religious veils.',
      source: { name: 'Trinidad and Tobago Attorney General', url: 'https://agla.gov.tt/downloads/laws/19.05.pdf' },
      confidence: 'estimate',
    },
    {
      topic: 'Citizenship',
      status: 'restricted',
      summary: 'The Factbook lists a residence requirement for naturalisation of 8 years. Other conditions apply.',
      confidence: 'estimate',
    },
    {
      topic: 'Family reunification',
      status: 'restricted',
      summary: 'Residence applications may be made on grounds of marriage to a citizen or resident, or sponsorship of a parent or grandparent by a citizen or resident.',
      source: { name: 'Trinidad and Tobago Ministry of Homeland Security', url: 'https://homelandsecurity.gov.tt/appforms/residence/' },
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
      name: 'CIA World Factbook · Trinidad and Tobago',
      url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/central-america-n-caribbean/td.json',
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
      name: 'Cannabis in Trinidad and Tobago',
      url: 'https://en.wikipedia.org/wiki/Cannabis_in_Trinidad_and_Tobago',
    },
    {
      name: 'World Federation of Right to Die Societies',
      url: 'https://wfrtds.org/world-map/',
    },
    {
      name: 'Dangerous Drugs Amendment Act 2019',
      url: 'https://news.gov.tt/sites/default/files/E-Gazette/Gazette%202019/Acts/Act%20No.%2024%20of%202019.pdf',
    },
  ],
};
