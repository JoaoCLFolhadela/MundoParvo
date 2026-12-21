import type { Politics, Source } from '../../types';
// Portraits from Wikimedia Commons (the photos used on each English Wikipedia article)
import madisePortrait from './portraits/madise.jpg';
import michalPortrait from './portraits/michal.jpg';

const PARLIAMENT: Source = {
  name: 'Wikipedia: 15th Riigikogu (seats won at the 5 March 2023 election; defections since then are not shown)',
  url: 'https://en.wikipedia.org/wiki/15th_Riigikogu',
};

export const politics: Politics = {
  system: 'Parliamentary republic',
  systemDefinition:
    'A single-chamber parliament, the Riigikogu (101 seats), makes the laws and chooses the head of state, the President, who has mostly ceremonial powers but can refuse to sign laws and send them to the Supreme Court. The Prime Minister, usually the leader of the largest party, runs a coalition cabinet that must keep the confidence of parliament. Estonia is a unitary state with 79 municipalities and a pioneering digital state: e-voting, e-residency and nearly all public services online.',
  headOfState: {
    title: 'President of the Republic',
    name: 'Ülle Madise',
    since: '12 October 2026',
    portrait: madisePortrait,
    portraitCredit: 'Saeima, CC BY-SA 4.0, via Wikimedia Commons',
    bio: 'Born in 1974 in Tartu, a professor of constitutional law at the University of Tartu who served as Chancellor of Justice (the state’s legal watchdog and ombudsman) from 2015. The Riigikogu elected her president on 2 September 2026 with 71 of 101 votes. She succeeds Alar Karis and is Estonia’s second woman president after Kersti Kaljulaid.',
    wiki: 'https://en.wikipedia.org/wiki/%C3%9Clle_Madise',
  },
  headOfGovernment: {
    title: 'Prime Minister',
    name: 'Kristen Michal',
    party: 'Reform Party (minority coalition with Estonia 200)',
    since: '23 July 2024',
    portrait: michalPortrait,
    portraitCredit: 'Stenbocki maja, CC BY 4.0, via Wikimedia Commons',
    bio: 'Born in 1975 in Tallinn, a lawyer and long-time Reform Party politician who served several times as a minister before succeeding Kaja Kallas when she left to become the EU’s foreign policy chief. In December 2026 he said he would not seek a new term as Prime Minister in the March 2027 election, naming Urmas Paet as the party’s choice.',
    wiki: 'https://en.wikipedia.org/wiki/Kristen_Michal',
  },
  power: {
    holders: [
      {
        name: 'Prime Minister and government',
        role: 'Run the country',
        detail: 'The President nominates the head of the largest party or coalition, the Riigikogu approves, and ministers are appointed. The Reform–Estonia 200 coalition has governed since March 2025 as a minority with about 50 of 101 seats after the Social Democrats left and two MPs defected in August 2026.',
      },
      {
        name: 'The Riigikogu',
        role: 'Makes the laws, elects the President',
        detail: 'A single chamber of 101 members elected every four years by proportional vote with a 5% threshold. It elects the President by a two-thirds majority; if that fails in three rounds an electoral college of MPs and local councillors decides.',
      },
      {
        name: 'The President',
        role: 'Head of state, a referee',
        detail: 'Represents the country abroad, proclaims laws, commands the defence forces in name and can send a law to the Supreme Court for a check against the Constitution.',
      },
      {
        name: 'Chancellor of Justice',
        role: 'Legal watchdog and ombudsman',
        detail: 'Checks that laws and official acts follow the Constitution, hears complaints from citizens and can ask the Supreme Court to strike down a law. The office was held by Ülle Madise until she became President.',
      },
      {
        name: 'Supreme Court',
        role: 'Final court and constitutional review',
        detail: 'Sits in Tartu and rules on the constitutionality of laws and acts, including those referred by the President and the Chancellor of Justice.',
      },
    ],
    source: { name: 'The Constitution of the Republic of Estonia (English translation)', url: 'https://www.riigiteataja.ee/en/eli/530102013003/consolide' },
  },
  parliament: {
    name: 'Riigikogu',
    seats: 101,
    lastElection: '5 March 2023',
    nextElection: 'March 2027',
    source: PARLIAMENT,
    parties: [
      { short: 'Reform', spectrum: 1.6, name: 'Estonian Reform Party', seats: 37, color: '#ffe200', ideology: 'Liberal, centre-right', inGovernment: true },
      { short: 'EKRE', spectrum: 3, name: 'Conservative People’s Party', seats: 17, color: '#0a3d62', ideology: 'Right-wing nationalist, national-conservative' },
      { short: 'Centre', spectrum: -0.6, name: 'Estonian Centre Party', seats: 16, color: '#00843d', ideology: 'Centrist, populist; strong with Russian speakers' },
      { short: 'Estonia 200', spectrum: 0.9, name: 'Eesti 200', seats: 14, color: '#00aeef', ideology: 'Liberal, centre-right', inGovernment: true },
      { short: 'SDE', spectrum: -1.8, name: 'Social Democratic Party', seats: 9, color: '#e10600', ideology: 'Social democratic' },
      { short: 'Isamaa', spectrum: 2.1, name: 'Isamaa (Fatherland)', seats: 8, color: '#1d70b8', ideology: 'Conservative, national-conservative' },
    ],
  },
  ideas: [
    {
      title: 'A minority government before the 2027 vote',
      text: 'Reform and Estonia 200 hold about 50 of 101 seats after defections in August 2026, polls give the two parties around 12–14% between them, and Estonia 200 has been under the 5% threshold. Isamaa leads polls near 25%. The election is due in March 2027.',
    },
    {
      title: 'Michal steps aside',
      text: 'On 14 December 2026 Prime Minister Kristen Michal said he will not seek a new term as head of government in March 2027, praising Urmas Paet, a former foreign minister, for his experience with allies.',
    },
    {
      title: 'Deficit and tax rises',
      text: 'Tax increases in 2024–2025 (VAT to 24%, a security tax) tried to close the deficit, but the economy shrank for three years and the 2025 deficit was 2.0% of GDP. Defence spending is about 5% of GDP.',
    },
    {
      title: 'Defence scandal and the Russian threat',
      text: 'The defence minister resigned in September 2026 over irregularities in about €70 million of arms procurement. Estonia, on NATO’s eastern flank, spends more of its income on defence than almost any ally and keeps a heavy focus on Russia’s war in Ukraine.',
    },
    {
      title: 'Russian citizens and the vote',
      text: 'Estonia has moved to curb the rights of citizens of Russia and Belarus, including voting in local elections, and has pressed the Orthodox church to cut ties with Moscow; about 60,000 residents hold undetermined citizenship.',
    },
  ],
  laws: [
    { topic: 'Same-sex marriage', status: 'legal', since: '2024', summary: 'Parliament voted in June 2023 and marriage opened to same-sex couples on 1 January 2024, making Estonia the first former Soviet state to allow it. Joint adoption has been possible since 2024.', confidence: 'official' },
    { topic: 'Abortion', status: 'restricted', since: '1998', summary: 'Allowed on request up to the end of the 11th week; up to the 21st week only for listed reasons, such as the woman being under 15 or over 45, risk to her health or a serious defect in the child. It has been legal since 1955.', confidence: 'estimate' },
    { topic: "Women's rights", status: 'legal', since: '1918', summary: 'Women have voted since Estonia’s first elections after independence and the Constitution guarantees equality. Estonia has had a woman president (Kersti Kaljulaid, 2016–2021) and prime minister (Kaja Kallas, 2021–2024); the gender pay gap is among the EU’s widest.', confidence: 'official' },
    { topic: 'Gender self-identification', status: 'restricted', summary: 'No pure self-declaration. A medical expert committee approves a change of legal gender; hormones and surgery have not been required (surgery since 1997, hormone therapy since 2022), but a diagnosis and two committee appointments are needed. A self-identification model was proposed in 2023.', confidence: 'estimate' },
    { topic: 'Assisted dying', status: 'banned', summary: 'Euthanasia and assisted suicide are not legal. Patients can refuse treatment and receive palliative care.', confidence: 'estimate' },
    { topic: 'Drug possession', status: 'restricted', summary: 'Possession of small amounts for personal use is a misdemeanour punished by fine or short arrest, not a crime; larger amounts and dealing are criminal offences carrying prison.', confidence: 'estimate' },
    { topic: 'Face coverings', status: 'legal', summary: 'No national ban on face-covering clothing; public bodies can require uncovered faces for identification.', confidence: 'estimate' },
    { topic: 'Citizenship', status: 'restricted', summary: 'Naturalisation needs eight years of legal residence (the last five as a permanent resident), an Estonian language exam, a constitution test, means of support and an oath. Dual citizenship is not allowed in law, though Estonians by birth may keep it in practice; many Russian-speaking residents hold undetermined citizenship.', confidence: 'estimate' },
    { topic: 'Family reunification', status: 'restricted', summary: 'Residents can bring spouses and minor children, but the sponsor must have lawful residence, income and housing; non-EU immigration is also capped by a yearly quota, which excludes some groups.', confidence: 'estimate' },
    { topic: 'Death penalty', status: 'banned', since: '1998', summary: 'The last execution was in 1991. The death penalty was abolished in peacetime in 1998 and for all crimes by Protocol 13 to the European Convention on Human Rights in 2004.', confidence: 'estimate' },
  ],
  lawSources: [
    { name: 'The Constitution of the Republic of Estonia (English translation)', url: 'https://www.riigiteataja.ee/en/eli/530102013003/consolide' },
    { name: 'Wikipedia: LGBT rights in Estonia', url: 'https://en.wikipedia.org/wiki/LGBT_rights_in_Estonia' },
    { name: 'Wikipedia: Abortion in Estonia', url: 'https://en.wikipedia.org/wiki/Abortion_in_Estonia' },
    { name: 'Wikipedia: Estonian nationality law', url: 'https://en.wikipedia.org/wiki/Estonian_nationality_law' },
    { name: 'OSW: Estonia, presidential election in the shadow of a political crisis (Sept 2026)', url: 'https://www.osw.waw.pl/en/publikacje/analyses/2026-09-04/estonia-presidential-election-shadow-a-political-crisis' },
    { name: 'Reuters via The Star: Michal says he won’t seek a new term as PM (14 Dec 2026)', url: 'https://www.thestar.com.my/news/world/2026/12/14/estonia039s-prime-minister-michal-says-he-won039t-seek-new-term-as-pm-in-2027-election' },
  ],
};
