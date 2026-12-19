import type { Politics, Source } from '../../types';
// Portraits from Wikimedia Commons (the photos used on each English Wikipedia article)
import willemAlexanderPortrait from './portraits/willem-alexander.jpg';
import jettenPortrait from './portraits/jetten.jpg';

const PARLIAMENT: Source = {
  name: 'Wikipedia: House of Representatives (Netherlands), seats after the 29 October 2025 election and later splits (Nov 2026)',
  url: 'https://en.wikipedia.org/wiki/House_of_Representatives_(Netherlands)',
};

export const politics: Politics = {
  system: 'Parliamentary constitutional monarchy',
  systemDefinition:
    'A king or queen is head of state with a ceremonial role, while real power sits with a cabinet that must keep the confidence of the elected House of Representatives. The Prime Minister leads that cabinet. The Kingdom of the Netherlands also includes Aruba, Curaçao and Sint Maarten as self-governing countries.',
  headOfState: {
    title: 'King',
    name: 'Willem-Alexander',
    since: '30 April 2013',
    portrait: willemAlexanderPortrait,
    portraitCredit: 'European Union 2025, free reuse with attribution',
    bio: 'Born in 1967, he became king when his mother Queen Beatrix abdicated; he is the first Dutch king since 1890. His wife is Queen Máxima, and their eldest daughter Princess Catharina-Amalia is heir to the throne.',
    wiki: 'https://en.wikipedia.org/wiki/Willem-Alexander_of_the_Netherlands',
  },
  headOfGovernment: {
    title: 'Prime Minister',
    name: 'Rob Jetten',
    party: 'D66 (D66–VVD–CDA minority coalition)',
    since: '23 February 2026',
    portrait: jettenPortrait,
    portraitCredit: 'Number 10, OGL 3.0 (cropped)',
    bio: 'Born in 1987 in Veghel, he has led the liberal Democrats 66 (D66) since 2023 and was Minister for Climate and Energy Policy in 2022–2024. At 38 he is the youngest Dutch prime minister, the first from D66 and the first openly gay one.',
    wiki: 'https://en.wikipedia.org/wiki/Rob_Jetten',
  },
  power: {
    holders: [
      {
        name: 'Prime Minister and cabinet',
        role: 'Runs the government',
        detail: 'After an election, a formateur forms a coalition and the cabinet is appointed by the king. It needs the support of the House: Jetten’s three-party cabinet holds only 66 of 150 seats, a minority, so it must find a majority bill by bill.',
      },
      {
        name: 'House of Representatives (Tweede Kamer)',
        role: 'Makes the laws, controls the cabinet',
        detail: 'The directly elected lower house, 150 seats by pure proportional representation (about 0.67% of the vote wins a seat). It amends and votes on bills and the budget and can send ministers home with a motion of no confidence.',
      },
      {
        name: 'Senate (Eerste Kamer)',
        role: 'Chamber of reflection',
        detail: 'Its 75 members are chosen by the provincial councils, not by voters, and meet part-time. They can only accept or reject bills, not amend them. The three coalition parties hold too few Senate seats, so the cabinet needs PRO or BBB there too (DutchNews, Nov 2026).',
      },
      {
        name: 'King and Council of State',
        role: 'Head of state, adviser',
        detail: 'The king signs laws and chairs the Council of State, which advises on bills and acts as top administrative court. Since 1848 ministers carry responsibility for what the king does, so he cannot rule on his own.',
      },
      {
        name: 'Courts and the provinces',
        role: 'Law, and local government',
        detail: 'Judges are appointed for life. The constitution bars courts from striking down acts of parliament (Article 120), though they can test them against treaties such as the European Convention on Human Rights. The 12 provinces choose the Senate, and municipalities and water boards (some 13th-century in origin) run much daily life.',
      },
    ],
    source: { name: 'Government of the Netherlands: how the Dutch political system works', url: 'https://www.government.nl/topics/constitution/the-dutch-political-system' },
  },
  parliament: {
    name: 'House of Representatives',
    seats: 150,
    lastElection: '29 October 2025',
    nextElection: '2029',
    source: PARLIAMENT,
    parties: [
      { short: 'D66', spectrum: -0.6, name: 'Democrats 66', seats: 26, color: '#3aa655', ideology: 'Social-liberal, pro-European', inGovernment: true },
      { short: 'VVD', spectrum: 1.3, name: 'People’s Party for Freedom and Democracy', seats: 22, color: '#f08a1c', ideology: 'Liberal conservative', inGovernment: true },
      { short: 'CDA', spectrum: 0.6, name: 'Christian Democratic Appeal', seats: 18, color: '#2f7d54', ideology: 'Christian democratic, centre', inGovernment: true },
      { short: 'PRO', spectrum: -1.8, name: 'Progressief Nederland (GroenLinks–PvdA)', seats: 20, color: '#c4413a', ideology: 'Green, social democratic', },
      { short: 'PVV', spectrum: 2.8, name: 'Party for Freedom', seats: 19, color: '#3f6ea5', ideology: 'Far-right, nationalist' },
      { short: 'JA21', spectrum: 2.0, name: 'JA21', seats: 9, color: '#27386b', ideology: 'Right-wing, conservative-liberal' },
      { short: 'FvD', spectrum: 3, name: 'Forum for Democracy', seats: 7, color: '#8a1c2c', ideology: 'Far-right, national-conservative' },
      { short: 'DNA', spectrum: 2.9, name: 'Markuszower group (De Nederlandse Alliantie), ex-PVV', seats: 7, color: '#6b8fbf', ideology: 'Far-right, split from the PVV in January 2026' },
      { short: 'SP', spectrum: -2.5, name: 'Socialist Party', seats: 3, color: '#d1352b', ideology: 'Left-wing, socialist' },
      { short: 'PvdD', spectrum: -2.2, name: 'Party for the Animals', seats: 3, color: '#5a9a3c', ideology: 'Animal rights, green' },
      { short: 'DENK', spectrum: -1.2, name: 'DENK', seats: 3, color: '#26a5a0', ideology: 'Migrant-rights, centre-left' },
      { short: 'CU', spectrum: 0.2, name: 'Christian Union', seats: 3, color: '#2b8cc4', ideology: 'Christian, socially left, morally conservative' },
      { short: 'SGP', spectrum: 1.9, name: 'Reformed Political Party', seats: 3, color: '#e0742a', ideology: 'Orthodox Calvinist, conservative' },
      { short: 'BBB', spectrum: 1.6, name: 'Farmer–Citizen Movement', seats: 3, color: '#8fb83a', ideology: 'Rural populist' },
      { short: 'Other', spectrum: 0.5, name: '50PLUS (2), Volt (1), Keijzer group (1)', seats: 4, color: '#8a8a7a', ideology: 'Pensioners, pan-European, ex-BBB' },
    ],
  },
  ideas: [
    {
      title: 'A minority cabinet',
      text: 'D66, VVD and CDA hold just 66 of 150 seats, 10 short of a majority, with no support agreement. It is the first such Dutch cabinet since 1918, and every law needs ad hoc partners: the left (PRO, Volt), the right (JA21, SGP, BBB) or small parties.',
    },
    {
      title: 'The November crisis',
      text: 'In November 2026 D66 and CDA cut a deal on the 2027 tax plan with the opposition parties PRO and Volt. VVD leader Dilan Yeşilgöz, a deputy prime minister, called the minority coalition a “failed experiment”, but on 16 November the three parties said they had repaired the rift and would carry on.',
    },
    {
      title: 'The far right splinters',
      text: 'The PVV won 26 seats in 2025 but now has 19: in January 2026 seven MPs under Gidi Markuszower broke away and in April launched De Nederlandse Alliantie. The BBB also lost a member to the new Keijzer group.',
    },
    {
      title: 'Housing, defence and nitrogen',
      text: 'The coalition plan sets 30% social housing in new neighbourhoods, defence spending of 3.5% of GDP by 2035 (an army of 122,000) and €3.4 billion a year for Ukraine from 2027, plus €20 billion to cut nitrogen pollution, with farms that miss targets forced to shrink.',
    },
    {
      title: 'Tighter migration, fewer euros for health',
      text: 'The cabinet keeps the previous government’s two-tier asylum system and tougher family reunification, but dropped the plan for a 10-year wait for citizenship. The compulsory health-insurance own risk is to rise to €460 a year, with a €150 cap per payment.',
    },
  ],
  laws: [
    { topic: 'Same-sex marriage', status: 'legal', since: '2001', summary: 'First country in the world to open civil marriage to same-sex couples, on 1 April 2001, including adoption.', confidence: 'official' },
    { topic: 'Abortion', status: 'legal', since: '1984', summary: 'On request until the foetus can survive outside the womb, about 24 weeks. The compulsory five-day waiting period was abolished in 2022. In September 2026 PRO tabled a bill to remove abortion from the Criminal Code.', confidence: 'official' },
    { topic: "Women's rights", status: 'legal', since: '1983', summary: 'Article 1 of the Constitution forbids discrimination, including on grounds of sex. Women have voted since 1919.', confidence: 'official' },
    { topic: 'Gender self-identification', status: 'restricted', since: '2014', summary: 'Legal gender can be changed without surgery or sterilisation since the 2014 Transgender Act, but through a court or a formal application rather than a plain declaration; a bill to simplify the law has been in preparation. Not verified against the latest 2026 rules.', confidence: 'estimate' },
    { topic: 'Assisted dying', status: 'legal', since: '2002', summary: 'Euthanasia and assisted suicide have been allowed since the Termination of Life on Request Act of 2002 if a doctor is satisfied the suffering is unbearable and hopeless and the request voluntary, and a review committee checks the case.', confidence: 'official' },
    { topic: 'Drug possession', status: 'restricted', since: '1976', summary: 'Selling and possessing drugs stays illegal, but cannabis in small amounts (up to 5 g) is tolerated and sold in licensed coffeeshops; hard drugs are a low enforcement priority for personal amounts.', confidence: 'official' },
    { topic: 'Face coverings', status: 'restricted', since: '2019', summary: 'Partial ban since 1 August 2019: full-face veils and masks may not be worn in schools, hospitals, government buildings and on public transport. Not banned in the street.', confidence: 'official' },
    { topic: 'Citizenship', status: 'restricted', since: '1985', summary: 'Naturalisation after 5 years of residence under the 1985 Nationality Act, with a civic integration exam. As a rule applicants must give up their old nationality. The plan for a 10-year wait was dropped in 2026.', confidence: 'official' },
    { topic: 'Family reunification', status: 'restricted', since: '2025', summary: 'Restrictions on family reunification for refugees were passed in 2025 as part of the asylum package that the Jetten cabinet is keeping, including a two-tier status system. Details are still being legislated.', confidence: 'estimate' },
    { topic: 'Death penalty', status: 'banned', since: '1870', summary: 'Abolished for ordinary crimes in 1870 and for all crimes, including wartime, in the 1982 revision of the Constitution (in force 1983).', confidence: 'official' },
  ],
  lawSources: [
    { name: 'Dutch Constitution (English translation)', url: 'https://www.government.nl/documents/regulations/2012/10/18/the-constitution-of-the-kingdom-of-the-netherlands-2008' },
    { name: 'Government of the Netherlands: how the Dutch political system works', url: 'https://www.government.nl/topics/constitution/the-dutch-political-system' },
    { name: 'Wikipedia: Abortion in the Netherlands', url: 'https://en.wikipedia.org/wiki/Abortion_in_the_Netherlands' },
    { name: 'NL Times: Senate agrees to abolish mandatory 5-day abortion waiting period (Jun 2022)', url: 'https://nltimes.nl/2022/06/21/senate-agrees-abolish-mandatory-5-day-abortion-waiting-period' },
    { name: 'DutchNews: PRO tables bill to remove abortion from the criminal code (Sep 2026)', url: 'https://www.dutchnews.nl/2026/09/pro-tables-bill-to-remove-abortion-from-dutch-criminal-code/' },
    { name: 'DutchNews: the new government’s plans, a round-up (Jan 2026)', url: 'https://www.dutchnews.nl/2026/01/the-new-governments-plans-a-round-up-of-the-main-points/' },
    { name: 'NL Times: apparent deal, Jetten’s cabinet and minority coalition will remain in power (16 Nov 2026)', url: 'https://nltimes.nl/2026/11/16/apparent-deal-dutch-pm-jettens-cabinet-minority-coalition-will-remain-power' },
    { name: 'DutchNews: the new Dutch government, the complete ministerial line-up (Feb 2026)', url: 'https://www.dutchnews.nl/2026/02/the-new-dutch-government-the-complete-ministerial-line-up/' },
    { name: 'DutchNews: Jetten hopes sweeteners will win opposition backing for the budget (Nov 2026)', url: 'https://www.dutchnews.nl/2026/11/jetten-hopes-sweeteners-will-win-opposition-backing-for-budget/' },
    { name: 'NL Times: PVV deserters announce new party (Apr 2026)', url: 'https://nltimes.nl/2026/04/21/pvv-deserters-announce-new-party-details-name-raises-eyebrows' },
    { name: 'CIA World Factbook: Netherlands government (final edition, Jan 2026)', url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/europe/nl.json' },
  ],
};
