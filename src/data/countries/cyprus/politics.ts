import type { Politics, Source } from '../../types';
// Portrait from Wikimedia Commons (the photo used on the English Wikipedia article)
import christodoulidesPortrait from './portraits/christodoulides.jpg';

const PARLIAMENT: Source = {
  name: 'International IDEA Democracy Tracker: Cyprus, May 2026 (seats in the House, 24 May 2026)',
  url: 'https://www.idea.int/democracytracker/report/cyprus/may-2026',
};

const christodoulides = {
  name: 'Nikos Christodoulides',
  since: '28 February 2023',
  portrait: christodoulidesPortrait,
  portraitCredit: 'European People’s Party, CC BY 2.0, via Wikimedia Commons',
  bio: 'Born in 1973 in Strovolos, he was a diplomat and spokesman and then Foreign Minister from 2018 to 2022. He ran as an independent backed by DISY’s moderates, the centrist DIKO and others, and won the second round of the February 2023 election with 51.9%. He is the youngest president in the republic’s history and his term runs to 2028.',
  wiki: 'https://en.wikipedia.org/wiki/Nikos_Christodoulides',
};

export const politics: Politics = {
  system: 'Presidential republic',
  systemDefinition:
    'The President is both head of state and head of government, elected directly for five years by a two-round vote, and appoints and dismisses the ministers, who need not be members of the House. The 56-seat House of Representatives (80 seats in the constitution, 24 reserved for Turkish Cypriots and left empty since 1964) makes the laws. The 1960 constitution gave a Greek Cypriot president and a Turkish Cypriot vice-president, but the vice-presidency has been vacant since the Turkish Cypriots left the institutions in 1963 to 1964. The north, occupied by Turkey since 1974, is run by a self-declared Turkish Republic of Northern Cyprus that only Turkey recognises.',
  headOfState: {
    title: 'President of the Republic (head of state)',
    ...christodoulides,
  },
  headOfGovernment: {
    title: 'President (also head of government)',
    party: 'Independent (backed by DIKO, DISY wing and others)',
    ...christodoulides,
  },
  power: {
    holders: [
      {
        name: 'The President',
        role: 'Heads state and government',
        detail: 'Elected directly for five years. Appoints the Council of Ministers, sets foreign and security policy and can veto laws and send them back to the House. There is no prime minister.',
      },
      {
        name: 'House of Representatives',
        role: 'Makes the laws and approves the budget',
        detail: 'Fifty-six Greek Cypriot members elected for five years by proportional vote, plus three observers from the Armenian, Maronite and Latin minorities. It cannot dismiss the government, so presidents often govern without a majority and bargain bill by bill.',
      },
      {
        name: 'Supreme Court and Supreme Constitutional Court (merged 1964)',
        role: 'Judicial review',
        detail: 'Cyprus has a single Supreme Court at the top of a civil-law system based on British common-law practice; it rules on the constitution and on the House’s laws.',
      },
      {
        name: 'Greek Orthodox Church',
        role: 'Social and political weight',
        detail: 'The Church of Cyprus is a large landowner and bank shareholder, and Archbishop Makarios III was the first President (1960 to 1977). It still influences politics and education.',
      },
      {
        name: 'The EU, the UN and the guarantor powers',
        role: 'Outside powers set the limits',
        detail: 'Cyprus joined the EU on 1 May 2004, but EU law is suspended in the north. A UN peacekeeping force (UNFICYP) patrols the buffer zone, and Britain, Greece and Turkey hold guarantor rights from 1960. Britain keeps two sovereign base areas.',
      },
    ],
    source: { name: 'Cyprus Constitution (English translation, 1960)', url: 'https://www.constituteproject.org/constitution/Cyprus_1988' },
  },
  parliament: {
    name: 'House of Representatives',
    seats: 56,
    lastElection: '24 May 2026',
    nextElection: '2031',
    source: PARLIAMENT,
    parties: [
      { short: 'DISY', spectrum: 1.5, name: 'Democratic Rally', seats: 17, color: '#1d5fa8', ideology: 'Liberal conservative, pro-EU' },
      { short: 'AKEL', spectrum: -2.2, name: 'Progressive Party of Working People', seats: 15, color: '#c4413a', ideology: 'Left, communist heritage' },
      { short: 'ELAM', spectrum: 3, name: 'National Popular Front', seats: 8, color: '#4a4a3a', ideology: 'Far-right, nationalist' },
      { short: 'DIKO', spectrum: 0.3, name: 'Democratic Party', seats: 8, color: '#d9a62e', ideology: 'Centrist, nationalist-leaning, backs the President', inGovernment: true },
      { short: 'ALMA', spectrum: 0, name: 'ALMA', seats: 4, color: '#2f9e8f', ideology: 'Anti-corruption, new in 2026' },
      { short: 'Direct Democracy', spectrum: 0.5, name: 'Direct Democracy (Fidias Panayiotou)', seats: 4, color: '#8a4fa8', ideology: 'Anti-establishment, populist' },
    ],
  },
  ideas: [
    {
      title: 'The island is still divided',
      text: 'Turkish forces landed in July 1974 after a Greek-backed coup and hold the northern 36% of the island. The Republic of Cyprus governs the south; a UN buffer zone runs between. The Turkish Republic of Northern Cyprus, declared in 1983, is recognised only by Turkey, and the UN calls the occupation illegal. Talks collapsed at Crans-Montana in 2017 and informal five-party talks continue under a UN envoy.',
    },
    {
      title: 'Election shock, May 2026',
      text: 'DISY (27.2%) and AKEL (23.9%) stayed first and second, but ELAM rose to 11% and 8 seats, and two newcomers, ALMA and Fidias Panayiotou’s Direct Democracy, took 4 seats each. DIPA and EDEK fell below the 3.6% threshold and lost their seats.',
    },
    {
      title: 'Boom and cost of living',
      text: 'GDP grew 4.8% in 2025 with the EU’s highest budget surplus and debt below 53%, and Fitch upgraded the country to A in November 2026. Yet rents and prices squeeze households, and a third of employees earn under €1,500 a month.',
    },
    {
      title: 'Migration and asylum',
      text: 'Cyprus has taken more asylum seekers per head than almost any EU state, and foreigners are now a quarter of residents. Crossings of the Green Line and the Syrian and Lebanese sea routes are a constant issue, and the far right has gained from it.',
    },
    {
      title: 'Gas, cables and the region',
      text: 'Offshore gas finds (Aphrodite, Cronos) are still undeveloped. The planned undersea electricity cable to Greece and Israel is delayed, and wars in the Middle East keep security and shipping risk high. Cyprus held the EU Council presidency from January to June 2026.',
    },
  ],
  laws: [
    { topic: 'Same-sex marriage', status: 'restricted', since: '2015', summary: 'Marriage is open only to a man and a woman. Civil partnerships for same-sex couples have existed since 2015 (and for opposite-sex couples too from 2023); they give most rights but not full adoption rights.', confidence: 'estimate' },
    { topic: 'Abortion', status: 'restricted', since: '2018', summary: 'Legal on request up to 12 weeks of pregnancy since a 2018 law; later only for rape (to 12 weeks), danger to health or life, or serious fetal anomaly (to 28 weeks).', confidence: 'estimate' },
    { topic: "Women's rights", status: 'legal', since: '1960', summary: 'The Constitution bars discrimination on grounds of sex, and Cyprus has equal-pay and domestic-violence laws. Women are under-represented in the House, at about a fifth of seats.', confidence: 'estimate' },
    { topic: 'Gender self-identification', status: 'restricted', summary: 'No gender recognition law exists. Legal gender changes have been granted only case by case, by court or after the Council of Ministers acts on the civil registry, and usually need medical evidence. An EU-level push and a bill have been discussed.', confidence: 'estimate' },
    { topic: 'Assisted dying', status: 'banned', summary: 'Euthanasia and assisted suicide are crimes. Patients may refuse treatment and a living will is recognised for medical decisions.', confidence: 'estimate' },
    { topic: 'Drug possession', status: 'restricted', since: '2019', summary: 'Possession of drugs for personal use is a criminal offence with fines or prison, often waived for small amounts. Medical cannabis has been legal since 2019.', confidence: 'estimate' },
    { topic: 'Face coverings', status: 'legal', summary: 'There is no national ban on face coverings or religious dress in public. Masks may be ordered off in courts, banks and for identification, and the Constitution protects religious freedom.', confidence: 'estimate' },
    { topic: 'Citizenship', status: 'restricted', since: '2020', summary: 'By descent from a Cypriot parent; by naturalisation after seven years of legal residence with language and integration tests. The “golden passport” investor scheme, used by about 3,500 people, was ended in 2020 after scandals.', confidence: 'estimate' },
    { topic: 'Family reunification', status: 'restricted', summary: 'Third-country workers with long-term permits may bring spouses and minor children if they show stable income and housing; in practice, many categories of workers face limits.', confidence: 'estimate' },
    { topic: 'Death penalty', status: 'banned', since: '2002', summary: 'Abolished for all crimes in 2002. The last execution was in 1962.', confidence: 'estimate' },
  ],
  lawSources: [
    { name: 'Constitute: Cyprus Constitution (1960, as amended)', url: 'https://www.constituteproject.org/constitution/Cyprus_1988' },
    { name: 'Wikipedia: LGBT rights in Cyprus', url: 'https://en.wikipedia.org/wiki/LGBT_rights_in_Cyprus' },
    { name: 'Wikipedia: Abortion in Cyprus', url: 'https://en.wikipedia.org/wiki/Abortion_in_Cyprus' },
    { name: 'Wikipedia: Cannabis in Cyprus', url: 'https://en.wikipedia.org/wiki/Cannabis_in_Cyprus' },
    { name: 'Wikipedia: Cypriot nationality law', url: 'https://en.wikipedia.org/wiki/Cypriot_nationality_law' },
    { name: 'Wikipedia: Capital punishment in Cyprus', url: 'https://en.wikipedia.org/wiki/Capital_punishment_in_Cyprus' },
    { name: 'Wikipedia: Cyprus dispute', url: 'https://en.wikipedia.org/wiki/Cyprus_dispute' },
    { name: 'Greek Reporter: Cyprus election, far right and outsiders surge (25 May 2026)', url: 'https://greekreporter.com/2026/05/25/far-right-and-political-outsiders-surge-in-cyprus-elections-centrists-collapse/' },
    { name: 'Cyprus Mail: Fitch upgrade and cost-of-living divide (8 Nov 2026)', url: 'https://cyprus-mail.com/2026/11/08/stronger-economy-squeezed-households-cyprus-faces-a-difficult-balancing-act' },
  ],
};
