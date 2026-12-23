import type { Politics, Source } from '../../types';
// Portraits from Wikimedia Commons (the photos used on each English Wikipedia article)
import philippePortrait from './portraits/philippe.jpg';
import deWeverPortrait from './portraits/de-wever.jpg';

const PARLIAMENT: Source = {
  name: 'Wikipedia: 2024 Belgian federal election (seats in the Chamber, 9 June 2024)',
  url: 'https://en.wikipedia.org/wiki/2024_Belgian_federal_election',
};

export const politics: Politics = {
  system: 'Federal parliamentary constitutional monarchy',
  systemDefinition:
    'A hereditary king is head of state with mostly ceremonial powers; the Prime Minister and cabinet answer to the elected Chamber of Representatives. Power is split between the federal state, three Regions (Flanders, Wallonia, Brussels) and three Communities (Flemish, French, German-speaking), each with its own parliament and powers. The cabinet must have equal numbers of Dutch- and French-speaking ministers, apart from the Prime Minister.',
  headOfState: {
    title: 'King of the Belgians',
    name: 'Philippe',
    since: '21 July 2013',
    portrait: philippePortrait,
    portraitCredit: 'Laurie Dieffembacq, © European Union 2025, reuse with attribution, via Wikimedia Commons',
    bio: 'Born in 1960 in Laeken, he became king when his father Albert II abdicated on 21 July 2013. He was Duke of Brabant from 1993 and led more than 60 economic missions abroad before his accession. He married Mathilde d’Udekem d’Acoz in 1999; their eldest child, Princess Elisabeth, is heir apparent.',
    wiki: 'https://en.wikipedia.org/wiki/Philippe_of_Belgium',
  },
  headOfGovernment: {
    title: 'Prime Minister (outgoing)',
    name: 'Bart De Wever',
    party: 'N-VA (Arizona coalition, now caretaker)',
    since: '3 February 2025',
    portrait: deWeverPortrait,
    portraitCredit: 'Miel Pieters, CC BY-SA 2.0, via Wikimedia Commons',
    bio: 'Flemish nationalist who has led the New Flemish Alliance (N-VA) since 2004. He was mayor of Antwerp from 2013 to 2025 and is the first Flemish nationalist to be Prime Minister. His five-party government resigned on 12 December 2026 over the budget and he remains in charge of day-to-day affairs.',
    wiki: 'https://en.wikipedia.org/wiki/Bart_De_Wever',
  },
  power: {
    holders: [
      {
        name: 'Prime Minister and cabinet',
        role: 'Run the country',
        detail: 'Appointed by the King after talks to form a coalition, then approved by the Chamber. Belgium has no single winning party, so coalitions of five or more parties are normal and formation can take over a year; the 2010–11 talks lasted 541 days.',
      },
      {
        name: 'Chamber of Representatives',
        role: 'Makes the laws, controls the government',
        detail: 'The directly elected parliament (150 seats, elected for five years by proportional vote). The government needs its confidence; a constructive no-confidence vote must name a successor Prime Minister.',
      },
      {
        name: 'Regions and Communities',
        role: 'Much of the power sits below the federal level',
        detail: 'Flanders, Wallonia and Brussels run economy, transport, environment and housing; the Communities run education, culture and language policy. Decades of state reforms since 1970 turned a unitary state into a federation (1993).',
      },
      {
        name: 'The King',
        role: 'Head of state, a referee',
        detail: 'Signs laws, swears in governments and guides coalition talks through informateurs and formateurs. The monarchy is hereditary and acts only on the advice of ministers.',
      },
      {
        name: 'Constitutional Court',
        role: 'Guards the Constitution and the language balance',
        detail: 'Can annul federal and regional laws that breach fundamental rights or the division of powers between the federal state, Regions and Communities.',
      },
    ],
    source: { name: 'The Belgian Constitution (English translation)', url: 'https://www.const-court.be/en/basic-texts/belgian-constitution' },
  },
  parliament: {
    name: 'Chamber of Representatives',
    seats: 150,
    lastElection: '9 June 2024',
    nextElection: '2029',
    source: PARLIAMENT,
    parties: [
      { short: 'N-VA', spectrum: 2.3, name: 'New Flemish Alliance', seats: 24, color: '#d9a62e', ideology: 'Flemish nationalist, conservative', inGovernment: true },
      { short: 'VB', spectrum: 3, name: 'Vlaams Belang', seats: 20, color: '#4a4a3a', ideology: 'Far-right, Flemish nationalist' },
      { short: 'MR', spectrum: 1.5, name: 'Reformist Movement', seats: 20, color: '#1d5fa8', ideology: 'Liberal, centre-right (French-speaking)', inGovernment: true },
      { short: 'PS', spectrum: -1.5, name: 'Socialist Party', seats: 16, color: '#c4413a', ideology: 'Social democratic (French-speaking)' },
      { short: 'PVDA-PTB', spectrum: -3, name: 'Workers’ Party of Belgium', seats: 15, color: '#9c1218', ideology: 'Marxist, far-left' },
      { short: 'Engagés', spectrum: 0.4, name: 'Les Engagés', seats: 14, color: '#00a29a', ideology: 'Centrist, Christian-democratic heritage', inGovernment: true },
      { short: 'Vooruit', spectrum: -1.2, name: 'Vooruit', seats: 13, color: '#e3553f', ideology: 'Social democratic (Flemish)', inGovernment: true },
      { short: 'CD&V', spectrum: 0.7, name: 'Christian Democratic and Flemish', seats: 11, color: '#f08a24', ideology: 'Christian-democratic, centre', inGovernment: true },
      { short: 'Anders', spectrum: 1.1, name: 'Anders (formerly Open Vld)', seats: 7, color: '#2f7fc1', ideology: 'Liberal (Flemish)' },
      { short: 'Groen', spectrum: -1.9, name: 'Groen', seats: 6, color: '#6aa84f', ideology: 'Green (Flemish)' },
      { short: 'Ecolo', spectrum: -1.7, name: 'Ecolo', seats: 3, color: '#3f8f46', ideology: 'Green (French-speaking)' },
      { short: 'DéFI', spectrum: -0.3, name: 'Democratic Federalist Independent', seats: 1, color: '#d6197c', ideology: 'Centrist, Brussels francophone' },
    ],
  },
  ideas: [
    {
      title: 'The Arizona government falls',
      text: 'On 12 December 2026 De Wever’s five-party coalition (N-VA, MR, Les Engagés, Vooruit, CD&V; 82 of 150 seats won in 2024) resigned after months of deadlock over the 2027 budget, and King Philippe accepted. The outgoing cabinet stays on for day-to-day affairs.',
    },
    {
      title: 'Caretaker, relaunch or election?',
      text: 'On 17 December De Wever told the Chamber that he saw no workable new coalition and that voters should decide. He opened talks on revising the constitution, which would dissolve parliament and bring a vote within 40 days. No election date is set. Until then Belgium runs on provisional budgets.',
    },
    {
      title: 'Deficit and rating',
      text: 'The 2025 deficit was 5.2% of GDP and debt 108%. Fitch kept Belgium at A+ (stable) in November 2026 but called debt very high and rising, and warned that failing to agree budget cuts would worsen it.',
    },
    {
      title: 'Nuclear U-turn',
      text: 'Parliament repealed the 2003 phase-out law in 2025. Doel 4 and Tihange 3 run to 2035, but five older reactors have shut. The state and Engie are negotiating a takeover of the fleet; the letter of intent lasts to 30 June 2027 and the talks are on hold.',
    },
    {
      title: 'Tighter migration rules',
      text: 'Since July 2025 family reunification needs income of 110% of the minimum, applicants must be 21, and subsidiary-protection holders wait two years. The nationality registration fee rose from €150 to €1,000.',
    },
  ],
  laws: [
    { topic: 'Same-sex marriage', status: 'legal', since: '2003', summary: 'Belgium was the second country in the world to open marriage to same-sex couples, in 2003; adoption was opened in 2006.', confidence: 'official' },
    { topic: 'Abortion', status: 'restricted', since: '2018', summary: 'Allowed on request up to 12 weeks after conception (14 weeks after the last period), after counselling and a 6-day wait; later only for serious risk to the woman or the child. The 2018 law moved abortion out of the Criminal Code. Bills to extend the limit to 18 weeks have been blocked repeatedly.', confidence: 'official' },
    { topic: "Women's rights", status: 'legal', since: '2002', summary: 'The Constitution guarantees equality between women and men and equal access to elected office; a 2002 amendment wrote this into the text.', confidence: 'official' },
    { topic: 'Gender self-identification', status: 'legal', since: '2018', summary: 'Since 2018 a change of legal gender is a declaration to the civil registrar, with no medical treatment or surgery required (adults; minors from 16 with a psychologist’s statement).', confidence: 'official' },
    { topic: 'Assisted dying', status: 'legal', since: '2002', summary: 'Euthanasia has been legal since 2002 for patients in unbearable suffering who make a repeated, voluntary request, and since 2014 for minors with terminal illness and capacity to understand. A doctor and a second independent doctor must agree.', confidence: 'official' },
    { topic: 'Drug possession', status: 'restricted', since: '2003', summary: 'Cannabis for personal use is decriminalised: up to 3 g and one female plant are tolerated for adults; larger amounts or public nuisance are prosecuted. Possession of other drugs remains a crime.', confidence: 'official' },
    { topic: 'Face coverings', status: 'banned', since: '2011', summary: 'A law of 2011 bans covering the face in public places, including the burqa and niqab; the European Court of Human Rights upheld it in 2017.', confidence: 'official' },
    { topic: 'Citizenship', status: 'restricted', since: '2025', summary: 'Declaration after 5 years of legal stay with proof of integration and work, or after 10 years with language and social participation. Dual nationality has been allowed since 2008. The registration fee rose to €1,000 in July 2025 (€1,030 in 2026).', confidence: 'official' },
    { topic: 'Family reunification', status: 'restricted', since: '2025', summary: 'Law of 18 July 2025: sponsors need income of at least 110% of the average minimum income (€2,323) plus 10% per extra family member; minimum age 21; refugees have 6 months to apply without conditions and subsidiary-protection holders wait 2 years.', confidence: 'official' },
    { topic: 'Death penalty', status: 'banned', since: '1996', summary: 'The last execution was in 1950. Abolished in law in 1996 and written into Article 14bis of the Constitution in 2005.', confidence: 'official' },
  ],
  lawSources: [
    { name: 'The Belgian Constitution (English translation, Constitutional Court)', url: 'https://www.const-court.be/en/basic-texts/belgian-constitution' },
    { name: 'Wikipedia: Abortion in Belgium', url: 'https://en.wikipedia.org/wiki/Abortion_in_Belgium' },
    { name: 'Wikipedia: Euthanasia in Belgium', url: 'https://en.wikipedia.org/wiki/Euthanasia_in_Belgium' },
    { name: 'Wikipedia: Cannabis in Belgium', url: 'https://en.wikipedia.org/wiki/Cannabis_in_Belgium' },
    { name: 'Wikipedia: Belgian nationality law', url: 'https://en.wikipedia.org/wiki/Belgian_nationality_law' },
    { name: 'AIDA/ECRE: naturalisation in Belgium (2025–26 changes, fee)', url: 'https://asylumineurope.org/reports/country/belgium/content-international-protection/status-and-residence/naturalisation/' },
    { name: 'Library of Congress: Belgium restricts family reunification (Nov 2025)', url: 'https://www.loc.gov/item/global-legal-monitor/2025-11-14/belgium-new-law-restricts-family-reunification-for-certain-migrants/' },
    { name: 'Brussels Signal: Belgian government collapses over budget deadlock (Dec 2026)', url: 'https://brusselssignal.eu/2026/12/belgian-government-collapses-over-budget-deadlock-yet-coalition-partners-eye-immediate-relaunch/' },
    { name: 'Brussels Times: BDW2, elections or more of the same (15 Dec 2026)', url: 'https://www.brusselstimes.com/2450059/bdw2-elections-or-more-of-the-same-belgian-parties-already-discussing-government-relaunch' },
    { name: 'Brussels Times: Fitch maintains Belgium’s A+ rating (Nov 2026)', url: 'https://www.brusselstimes.com/2416720/fitch-maintains-belgiums-a-rating-but-warns-of-political-uncertainty' },
    { name: 'World Nuclear News: nuclear agreement still pending (14 Dec 2026)', url: 'https://world-nuclear-news.org/articles/nuclear-agreement-still-pending-as-belgian-government-collapses' },
  ],
};
