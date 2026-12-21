import type { Politics, Source } from '../../types';
// Portraits from Wikimedia Commons (the photos used on each English Wikipedia article)
import milatovicPortrait from './portraits/milatovic.jpg';
import spajicPortrait from './portraits/spajic.jpg';

const PARLIAMENT: Source = {
  name: 'Wikipedia: 2023 Montenegrin parliamentary election (seats by list, 11 June 2023)',
  url: 'https://en.wikipedia.org/wiki/2023_Montenegrin_parliamentary_election',
};

export const politics: Politics = {
  system: 'Parliamentary republic',
  systemDefinition:
    'A directly elected President is head of state, with the power to propose the Prime Minister, dissolve parliament and sign laws; the Prime Minister and cabinet answer to the 81-seat Assembly (Skupština). Governments are built from coalitions of parties that often split along identity lines: pro-Western Montenegrin parties, pro-Serbian parties, and Bosniak, Albanian and Croat minority parties.',
  headOfState: {
    title: 'President',
    name: 'Jakov Milatović',
    since: '20 May 2023',
    portrait: milatovicPortrait,
    portraitCredit: 'European Union, via Wikimedia Commons (attribution)',
    bio: 'Born in 1986 in Podgorica (then Titograd), he is an economist who studied in Montenegro and the UK. He was Minister of Economic Development in 2020–2022 and co-founded the Europe Now! movement. He won the April 2023 run-off against Milo Đukanović, ending the long rule of Đukanović’s party, and left Europe Now! in 2024.',
    wiki: 'https://en.wikipedia.org/wiki/Jakov_Milatovi%C4%87',
  },
  headOfGovernment: {
    title: 'Prime Minister',
    name: 'Milojko Spajić',
    party: 'Europe Now Movement (PES)',
    since: '31 October 2023',
    portrait: spajicPortrait,
    portraitCredit: 'belgium24.eu (EU2024BE), CC BY 2.0, via Wikimedia Commons',
    bio: 'Born in 1987 in Pljevlja, he worked in finance abroad before becoming Minister of Finance in 2020–2022. He co-founded Europe Now! in 2022 on a promise of higher wages and EU membership, and has led the government since October 2023. The coalition includes pro-Serbian and minority parties and aims to join the EU by 2028.',
    wiki: 'https://en.wikipedia.org/wiki/Milojko_Spaji%C4%87',
  },
  power: {
    holders: [
      {
        name: 'Prime Minister and government',
        role: 'Run the country',
        detail: 'Proposed by the President, then approved by a majority of the Assembly. Coalitions are fragile: parties in the 2023 government came from opposing camps on Serbia, NATO and the church, and ministers have been reshuffled several times.',
      },
      {
        name: 'The Assembly (Skupština)',
        role: 'Makes the laws, controls the government',
        detail: 'A single chamber of 81 members elected for four years by proportional vote. A 2023–24 deadlock left the Constitutional Court short of judges, and the Assembly Speaker, Andrija Mandić, leads a pro-Serbian party.',
      },
      {
        name: 'The President',
        role: 'Head of state with real influence',
        detail: 'Elected directly for five years, may serve two terms. Nominates the Prime Minister, can dissolve the Assembly, commands the armed forces and can refuse to sign laws.',
      },
      {
        name: 'Constitutional Court',
        role: 'Guards the Constitution',
        detail: 'Seven judges; the Assembly and the President each appoint some. Vacancies have stalled it, which is why the EU watches judicial reform closely.',
      },
      {
        name: 'The European Union',
        role: 'Sets the agenda for reform',
        detail: 'Montenegro has been a candidate since 2010 and has provisionally closed 21 of 33 negotiating chapters (October 2026). Every government has made accession its main goal.',
      },
    ],
    source: { name: 'Constitution of Montenegro (2007)', url: 'https://www.gov.me/en/documents/constitution' },
  },
  parliament: {
    name: 'Assembly of Montenegro (Skupština)',
    seats: 81,
    lastElection: '11 June 2023',
    nextElection: 'by 30 June 2027',
    source: PARLIAMENT,
    parties: [
      { short: 'PES', spectrum: 0.2, name: 'Europe Now!', seats: 24, color: '#2f9c8f', ideology: 'Centrist, populist, pro-EU', inGovernment: true },
      { short: 'DPS', spectrum: -0.6, name: 'Together! (Democratic Party of Socialists list)', seats: 21, color: '#b0302a', ideology: 'Centre-left, Montenegrin-nationalist, pro-NATO' },
      { short: 'ZBCG', spectrum: 2.4, name: 'For the Future of Montenegro', seats: 13, color: '#7c3a8c', ideology: 'Pro-Serbian conservative, Orthodox', inGovernment: true },
      { short: 'Dem–URA', spectrum: 0.7, name: 'Democrats–URA (Aleksa and Dritan)', seats: 11, color: '#e8a21f', ideology: 'Liberal conservative, pro-EU', inGovernment: true },
      { short: 'BS', spectrum: 0.4, name: 'Bosniak Party', seats: 6, color: '#2f6b5a', ideology: 'Bosniak minority, centrist', inGovernment: true },
      { short: 'SNP–DEMOS', spectrum: 1.6, name: 'Socialist People’s Party and DEMOS', seats: 2, color: '#a02a2a', ideology: 'Pro-Serbian, left-conservative', inGovernment: true },
      { short: 'AF', spectrum: 0, name: 'Albanian Forum', seats: 2, color: '#d2323a', ideology: 'Albanian minority', inGovernment: true },
      { short: 'AA', spectrum: 0, name: 'Albanian Alliance (FORCA–PD–LSMZ)', seats: 1, color: '#e0623a', ideology: 'Albanian minority', inGovernment: true },
      { short: 'HGI', spectrum: 0.3, name: 'Croatian Civic Initiative', seats: 1, color: '#1d5fa8', ideology: 'Croat minority' },
    ],
  },
  ideas: [
    {
      title: 'The race to join the EU',
      text: 'Montenegro has closed 21 of 33 negotiating chapters (12 October 2026) and aims to join in 2028, the front-runner among Western Balkan candidates. A constitutional change requiring integrity checks for the Prime Minister and ministers was started on 20 October with 56 votes.',
    },
    {
      title: 'Fragile coalition',
      text: 'The government is made up of rivals: the pro-Western Europe Now! and the pro-Serbian For the Future bloc. The Democratic People’s Party left the cabinet in January 2026, and in October the Assembly rejected a motion to dismiss Speaker Andrija Mandić by 41 to 37. Elections are due by 30 June 2027.',
    },
    {
      title: 'Identity and church',
      text: 'About 43% of people speak Serbian at home and 37% Montenegrin as the main language (2011), and Orthodox Christians are split between the Serbian Orthodox Church and an unrecognised Montenegrin one. A 2019 law on church property triggered mass protests and the fall of the long-ruling DPS in 2020.',
    },
    {
      title: 'Foreigners and visas',
      text: 'Nearly 98,000 foreigners hold residence permits, many Russians and Ukrainians who came after 2022. On 1 November 2026 Montenegro ended visa-free entry for Russia, Belarus, China, Saudi Arabia and Turkey (with some exemptions), to align with EU rules.',
    },
    {
      title: 'Tourism boom, young people leave',
      text: 'Tourism makes the economy grow about 3% a year, yet wages are low (€1,037 net a month) and unemployment is 13.6%. The Europe Now! government raised the minimum wage and cut taxes on pay to curb informal work.',
    },
  ],
  laws: [
    { topic: 'Same-sex marriage', status: 'restricted', since: '2021', summary: 'Marriage is limited to a man and a woman. Since 15 July 2021 same-sex couples can register a Life Partnership with most of the same rights, the first such law in the Western Balkans.', confidence: 'official' },
    { topic: 'Abortion', status: 'restricted', since: '2009', summary: 'Allowed on request up to 10 weeks of pregnancy; later only for medical reasons or after rape. Sex-selective abortion is banned. Details from memory of the law; not re-checked.', confidence: 'estimate' },
    { topic: "Women's rights", status: 'legal', since: '2007', summary: 'The 2007 Constitution guarantees equality between women and men, and a law on gender equality (2007) bars discrimination. Women are still few in cabinets and boards, and a gender quota applies to parliamentary lists.', confidence: 'estimate' },
    { topic: 'Gender self-identification', status: 'restricted', since: '2021', summary: 'Montenegro bars discrimination on gender identity but has no clear self-declaration procedure: legal gender change has depended on medical documents and court or registrar rulings. Current practice was not checked.', confidence: 'estimate' },
    { topic: 'Assisted dying', status: 'banned', summary: 'Euthanasia and assisted suicide are criminal offences; terminal patients may only refuse treatment. Not re-checked.', confidence: 'estimate' },
    { topic: 'Drug possession', status: 'restricted', since: '2021', summary: 'Possession of small amounts for personal use is treated as a misdemeanour with a fine, not as a crime; larger amounts and supply are prosecuted. Exact thresholds were not checked.', confidence: 'estimate' },
    { topic: 'Face coverings', status: 'legal', summary: 'No national ban on veils or face coverings in public; only identity-check and safety rules apply.', confidence: 'estimate' },
    { topic: 'Citizenship', status: 'restricted', since: '2008', summary: 'Naturalisation needs 10 years of legal residence, a language test and giving up other citizenship in most cases. The "golden passport" investor scheme ended in 2022 under EU pressure.', confidence: 'estimate' },
    { topic: 'Family reunification', status: 'restricted', summary: 'Spouses, minor children and dependent parents of foreigners with temporary or permanent residence can apply for residence, subject to housing and income conditions.', confidence: 'estimate' },
    { topic: 'Death penalty', status: 'banned', since: '2007', summary: 'The 2007 Constitution states there is no death penalty; Montenegro also ratified the Protocol 13 to the European Convention that bans it in all circumstances.', confidence: 'estimate' },
  ],
  lawSources: [
    { name: 'Constitution of Montenegro (2007)', url: 'https://www.gov.me/en/documents/constitution' },
    { name: 'Wikipedia: LGBT rights in Montenegro (Life Partnership law, 2021)', url: 'https://en.wikipedia.org/wiki/LGBT_rights_in_Montenegro' },
    { name: 'Wikipedia: Abortion in Montenegro', url: 'https://en.wikipedia.org/wiki/Abortion_in_Montenegro' },
    { name: 'Wikipedia: Montenegrin nationality law', url: 'https://en.wikipedia.org/wiki/Montenegrin_nationality_law' },
    { name: 'Wikipedia: Capital punishment in Europe', url: 'https://en.wikipedia.org/wiki/Capital_punishment_in_Europe' },
    { name: 'Rio Times: Montenegro politics explained (to 2 November 2026)', url: 'https://www.riotimesonline.com/montenegro-politics-explained-who-holds-power-2026/' },
    { name: 'IMF: Montenegro, 2025 Article IV consultation', url: 'https://www.imf.org/en/news/articles/2025/11/19/pr-25381-montenegro-imf-executive-board-concludes-2025-article-iv-consultation' },
  ],
};
