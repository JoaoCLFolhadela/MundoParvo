import type { Politics, Source } from '../../types';
// Portraits from Wikimedia Commons (the photos used on each English Wikipedia article)
import cupicPortrait from './portraits/cupic.jpg';
import macutPortrait from './portraits/macut.jpg';

const PARLIAMENT: Source = {
  name: 'Wikipedia: 2026 Serbian parliamentary election (final results of the Republic Electoral Commission, 5 November 2026)',
  url: 'https://en.wikipedia.org/wiki/2026_Serbian_parliamentary_election',
};

export const politics: Politics = {
  system: 'Parliamentary republic',
  systemDefinition:
    'The National Assembly (250 seats, elected by proportional vote for four years) makes the laws and elects the government. The President is directly elected for five years, mostly represents the state and proposes the Prime Minister to the Assembly. If the president\u2019s post falls vacant, the Speaker of the Assembly acts as president until a new election, which must be called within three months. Vojvodina is an autonomous province; Serbia treats Kosovo and Metohija as an autonomous province too, but does not govern it.',
  headOfState: {
    title: 'Acting President of Serbia (Speaker of the National Assembly)',
    name: 'Aleksandar Čupić',
    since: '19 November 2026',
    portrait: cupicPortrait,
    portraitCredit: 'U.S. Embassy in Serbia, public domain, via Wikimedia Commons',
    bio: 'Born in 1978, a docent at the University of Belgrade\u2019s Faculty of Transport and Traffic Engineering, he supported the student protests and was elected to the Assembly on the Student List. He was elected Speaker 140\u201397 and so became acting president after Aleksandar Vučić resigned on 27 September. He called the presidential election for 27 December 2026.',
    wiki: 'https://en.wikipedia.org/wiki/Aleksandar_%C4%8Cupi%C4%87',
  },
  headOfGovernment: {
    title: 'Prime Minister (caretaker)',
    name: 'Đuro Macut',
    party: 'Independent (caretaker cabinet backed by the SNS)',
    since: 'April 2025',
    portrait: macutPortrait,
    portraitCredit: 'Vlada APV, CC BY-SA 3.0, via Wikimedia Commons',
    bio: 'An endocrinologist and professor of medicine, born in Belgrade in 1963, he is not a member of any party but co-founded a movement started by Vučić. He was voted in by the Assembly in April 2025, after Miloš Vučević resigned, and stays on in a caretaker role until the new Assembly approves a cabinet. The Student List has chosen the physician Jugoslav Gašić as its prime ministerial candidate.',
    wiki: 'https://en.wikipedia.org/wiki/%C4%90uro_Macut',
  },
  power: {
    holders: [
      {
        name: 'National Assembly',
        role: 'Makes the laws and elects the government',
        detail: 'Its 250 members are chosen by proportional vote in one nationwide district, with a 3% threshold waived for national minority lists. The Student List holds 140 seats, a majority, since 17 November 2026.',
      },
      {
        name: 'The President',
        role: 'Head of state',
        detail: 'Directly elected for five years, up to two terms. Proposes a prime minister, commands the army and can dissolve the Assembly. Under Vučić the office was the centre of power; since his resignation it is vacant and held by the Speaker.',
      },
      {
        name: 'Prime Minister and cabinet',
        role: 'Run the state day to day',
        detail: 'The government must win a vote of confidence in the Assembly. The new Assembly has 90 days from its constitution to approve one; Macut\u2019s cabinet is in caretaker mode.',
      },
      {
        name: 'Students and civic plenums',
        role: 'A new force outside the old party system',
        detail: 'The Students in Blockade movement, born of the protests after the Novi Sad canopy collapse in November 2024, picked the Student List\u2019s 250 candidates through plenums and now sets the government\u2019s agenda.',
      },
      {
        name: 'Constitutional Court',
        role: 'Guards the 2006 Constitution',
        detail: 'Can annul laws and regulations that conflict with the Constitution. Its 15 judges are chosen by the President, the Assembly and the Supreme Court.',
      },
    ],
    source: { name: 'Wikipedia: Politics of Serbia', url: 'https://en.wikipedia.org/wiki/Politics_of_Serbia' },
  },
  parliament: {
    name: 'National Assembly',
    seats: 250,
    lastElection: '25 October 2026',
    nextElection: '2030',
    source: PARLIAMENT,
    parties: [
      { short: 'SL', spectrum: -0.6, name: 'Student List \u2013 Students Are Winning', seats: 140, color: '#2a6f97', ideology: 'Anti-corruption civic movement, broad coalition' },
      { short: 'SNS-US', spectrum: 1.6, name: 'Aleksandar Vučić \u2013 United Serbia (Serbian Progressive Party list)', seats: 103, color: '#c8102e', ideology: 'Right-wing populist, nationalist', inGovernment: true },
      { short: 'SVM', spectrum: 1.0, name: 'Alliance of Vojvodina Hungarians', seats: 2, color: '#2f6b5a', ideology: 'Hungarian minority, centre-right' },
      { short: 'Albanian bloc', spectrum: 0, name: 'Albanian minority list', seats: 2, color: '#a8a27a', ideology: 'Albanian minority parties of the Preševo valley' },
      { short: 'Ljajić list', spectrum: 0, name: 'Rasim Ljajić \u2013 Ljudski list', seats: 1, color: '#d9b23d', ideology: 'Bosniak minority and social-democratic, Sandžak' },
      { short: 'SDA Sandžak', spectrum: 0.3, name: 'Party of Democratic Action of Sandžak', seats: 1, color: '#4f6b7a', ideology: 'Bosniak minority, Sandžak' },
      { short: 'SPP', spectrum: 0, name: 'Justice and Reconciliation Party', seats: 1, color: '#9a7f6a', ideology: 'Bosniak minority, Sandžak' },
    ],
  },
  ideas: [
    {
      title: 'The students win',
      text: 'On 25 October 2026 the Student List took 53.7% of the vote and 140 of 250 seats (turnout 68.9%, the highest in over 30 years), ending the Serbian Progressive Party\u2019s 14 years in power. Vučić, who had resigned as president to lead the SNS list, conceded on election night and is now an opposition MP.',
    },
    {
      title: 'Acting president, vote on 27 December',
      text: 'Speaker Čupić has acted as president since 19 November. The presidential election is on 27 December; the SNS says it will boycott it, and the students back the chemist Radomir Saičić. Three candidates were confirmed.',
    },
    {
      title: 'Building a government',
      text: 'Macut\u2019s cabinet is caretaker. The Student List named the ENT physician Jugoslav Gašić as its prime minister candidate on 9 December; the Assembly has 90 days to approve a government, which the President nominates.',
    },
    {
      title: 'Debt and the investment-grade line',
      text: 'Public debt is 42% of GDP, the deficit 2.6%. Fitch holds Serbia at BB+ with a positive outlook (July 2026) and S&P already rates it BBB\u2212, so the transition is watched by investors. Expo 2027 and large state projects drive spending.',
    },
    {
      title: 'EU path, Russia and Kosovo',
      text: 'Serbia has been an EU candidate since 2012 but has not aligned with EU sanctions on Russia; US sanctions hit the Russian-owned oil company NIS in 2025. The EU-led dialogue with Kosovo, whose independence Serbia does not recognise, has stalled.',
    },
  ],
  laws: [
    { topic: 'Same-sex marriage', status: 'banned', since: '2006', summary: 'The 2006 Constitution defines marriage as a union of a man and a woman, and there is no registered partnership for same-sex couples. A draft Law on Civil Partnership has been submitted by the Green\u2013Left Front but not adopted.', confidence: 'official' },
    { topic: 'Abortion', status: 'restricted', since: '1995', summary: 'Allowed on request up to 10 weeks of pregnancy in a health facility. After that a medical commission must approve it, up to 20 weeks, for medical reasons, rape or foetal anomaly; later only to save the woman\u2019s life.', confidence: 'official' },
    { topic: "Women's rights", status: 'legal', since: '2021', summary: 'The Constitution guarantees equality of women and men, and the 2021 Law on Gender Equality bans discrimination. Electoral lists must carry at least 40% of each sex.', confidence: 'official' },
    { topic: 'Gender self-identification', status: 'restricted', summary: 'There is no statute on legal gender recognition; in practice a change of the registered sex requires medical documentation, often including surgery. ILGA-Europe calls for a procedure based on self-determination. Details of current practice were not checked in the law text.', confidence: 'estimate' },
    { topic: 'Assisted dying', status: 'banned', summary: 'Euthanasia and assisted suicide are crimes under the Criminal Code: killing a person at their serious request is punishable (a lighter penalty than murder).', confidence: 'official' },
    { topic: 'Drug possession', status: 'restricted', summary: 'Possession of drugs is an offence under the Criminal Code, though small amounts for personal use may be left unpunished at the court\u2019s discretion. Medical cannabis was legalised in 2022. Exact thresholds were not checked.', confidence: 'estimate' },
    { topic: 'Face coverings', status: 'legal', summary: 'No national law bans covering the face in public; there is no burqa ban.', confidence: 'estimate' },
    { topic: 'Citizenship', status: 'restricted', summary: 'Naturalisation needs several years of lawful residence (about three on a permanent residence), Serbian language and a clean record. Dual citizenship is allowed, and people of Serbian origin abroad have an easier route.', confidence: 'estimate' },
    { topic: 'Family reunification', status: 'legal', summary: 'The Law on Foreigners lets spouses, minor children and dependent parents of foreigners with temporary residence apply for residence on family grounds. Conditions for income and housing apply.', confidence: 'estimate' },
    { topic: 'Death penalty', status: 'banned', since: '2002', summary: 'Abolished for all crimes in 2002 and banned in the 2006 Constitution (Article 24).', confidence: 'official' },
  ],
  lawSources: [
    { name: 'Wikipedia: LGBTQ rights in Serbia', url: 'https://en.wikipedia.org/wiki/LGBTQ_rights_in_Serbia' },
    { name: 'ILGA-Europe Rainbow Map: Serbia', url: 'https://rainbowmap.ilga-europe.org/countries/serbia/' },
    { name: 'Wikipedia: Abortion in Serbia', url: 'https://en.wikipedia.org/wiki/Abortion_in_Serbia' },
    { name: 'Wikipedia: Serbian nationality law', url: 'https://en.wikipedia.org/wiki/Serbian_nationality_law' },
    { name: 'Wikipedia: Capital punishment in Serbia', url: 'https://en.wikipedia.org/wiki/Capital_punishment_in_Serbia' },
    { name: 'Wikipedia: Aleksandar Čupić', url: 'https://en.wikipedia.org/wiki/Aleksandar_%C4%8Cupi%C4%87' },
    { name: 'Brussels Signal: Serbia\u2019s student movement picks a little-known doctor for PM-designate (Dec 2026)', url: 'https://brusselssignal.eu/2026/12/serbias-student-movement-picks-little-known-doctor-for-pm-designate/' },
    { name: 'Al Jazeera: Serbia after Vucic, who will be PM (Oct 2026)', url: 'https://www.aljazeera.com/news/2026/10/26/serbia-after-vucic-who-will-be-pm-and-when-will-a-government-be-formed' },
    { name: 'Public Debt Administration of Serbia: credit ratings', url: 'https://javnidug.gov.rs/en/rating' },
  ],
};
