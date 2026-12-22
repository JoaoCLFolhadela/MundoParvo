import type { Politics, Source } from '../../types';
// Portraits from Wikimedia Commons (thumbnails of the photos used on each English Wikipedia article)
import guillaumePortrait from './portraits/guillaume.jpg';
import friedenPortrait from './portraits/frieden.jpg';

const PARLIAMENT: Source = {
  name: 'Chamber of Deputies, 2023 legislative election results',
  url: 'https://elections.public.lu/en/elections-legislatives/2023/resultats/',
};

export const politics: Politics = {
  system: 'Parliamentary constitutional monarchy',
  systemDefinition:
    'A country with a hereditary monarch as head of state, whose powers are limited by the constitution, and a government that answers to an elected parliament. In Luxembourg the Grand Duke reigns but no longer approves laws; the Prime Minister and cabinet govern.',
  headOfState: {
    title: 'Grand Duke',
    name: 'Guillaume V',
    since: '3 October 2025',
    portrait: guillaumePortrait,
    portraitCredit: 'Andrius Kubilius, via Wikimedia Commons (Public Domain)',
    bio: 'Born in 1981, the eldest son of Grand Duke Henri. He served as Hereditary Grand Duke and, from October 2024, as his father’s lieutenant-representative, then took the oath on 3 October 2025 when Henri abdicated. His role is largely ceremonial.',
    wiki: 'https://en.wikipedia.org/wiki/Guillaume_V,_Grand_Duke_of_Luxembourg',
  },
  headOfGovernment: {
    title: 'Prime Minister',
    name: 'Luc Frieden',
    party: 'CSV (Christian Social People’s Party)',
    since: '17 November 2023',
    portrait: friedenPortrait,
    portraitCredit: 'European Parliament, via Wikimedia Commons (File:Luc Frieden EP 2025 (cropped).jpg)',
    bio: 'Lawyer and CSV politician (born 1963) who served as minister of justice, treasury and budget, and finance between 1998 and 2013. He later led the Luxembourg Chamber of Commerce and Eurochambres before returning to lead the CSV and win the 2023 election. He governs in coalition with the Democratic Party.',
    wiki: 'https://en.wikipedia.org/wiki/Luc_Frieden',
  },
  power: {
    holders: [
      {
        name: 'Prime Minister',
        role: 'Runs the country',
        detail: 'Leads the Council of Government: sets policy, proposes the budget and chairs the cabinet. Usually the leader of the biggest party. Governments are always coalitions and have not been without the CSV since 1945 except in 1974–79 and 2013–23.',
      },
      {
        name: 'Chamber of Deputies',
        role: 'Makes the laws',
        detail: 'Sixty members elected for five years by proportional vote, with voters free to spread their votes across lists. It passes laws and the budget and can topple the government. Every bill goes through two votes, and a second vote can be skipped only with the Council of State’s agreement.',
      },
      {
        name: 'Council of State',
        role: 'Reviews every bill',
        detail: 'An appointed advisory body of 21 members that gives opinions on all bills and can delay a law by requiring a second vote. A distinctive brake on parliament.',
      },
      {
        name: 'Grand Duke',
        role: 'Ceremonial head of state',
        detail: 'Appoints the Prime Minister and promulgates laws. Since a 2009 constitutional change, prompted by Grand Duke Henri’s refusal on conscience to sign the euthanasia law, he no longer "approves" laws, and the 2023 constitution further limits the role.',
      },
      {
        name: 'Constitutional Court',
        role: 'Guards the constitution',
        detail: 'Rules on whether laws comply with the constitution when a court refers the question.',
      },
    ],
    source: { name: 'Wikipedia, Politics of Luxembourg', url: 'https://en.wikipedia.org/wiki/Politics_of_Luxembourg' },
  },
  parliament: {
    name: 'Chamber of Deputies (Chambre des Députés)',
    seats: 60,
    lastElection: '8 October 2023',
    nextElection: '2028',
    source: PARLIAMENT,
    parties: [
      { short: 'CSV', spectrum: 1.2, name: 'Christian Social People’s Party', seats: 21, color: '#e0903a', ideology: 'Christian democratic, centre-right', inGovernment: true },
      { short: 'DP', spectrum: 0.8, name: 'Democratic Party', seats: 14, color: '#3f8fb5', ideology: 'Liberal, centre to centre-right', inGovernment: true },
      { short: 'LSAP', spectrum: -1, name: 'Luxembourg Socialist Workers’ Party', seats: 11, color: '#c2557a', ideology: 'Social democratic, centre-left' },
      { short: 'ADR', spectrum: 2.5, name: 'Alternative Democratic Reform Party', seats: 5, color: '#2f3a6b', ideology: 'National conservative, eurosceptic' },
      { short: 'Gréng', spectrum: -1.5, name: 'The Greens (déi gréng)', seats: 4, color: '#7da64a', ideology: 'Green, pro-European' },
      { short: 'Piraten', spectrum: -0.5, name: 'Pirate Party', seats: 3, color: '#6b5a8a', ideology: 'Digital rights, direct democracy' },
      { short: 'Lénk', spectrum: -3, name: 'The Left (déi Lénk)', seats: 2, color: '#a8322d', ideology: 'Democratic socialist' },
    ],
  },
  ideas: [
    {
      title: 'Centre-right coalition',
      text: 'The CSV (21 seats) and the liberal DP (14) hold 35 of 60 seats. The CSV is the main party in nearly every government since 1945; the 2013–2023 coalition of DP, LSAP and Greens was the exception.',
    },
    {
      title: 'Housing and cost of living',
      text: 'Prices and rents are among the highest in Europe and many younger residents cannot afford a home in the country. Housing is the leading political issue.',
    },
    {
      title: 'A country of commuters',
      text: 'About 226,000 employees crossed the border from France, Belgium and Germany to work in 2023, nearly half the jobs. Tax, pension and telework rules with the neighbours are a constant negotiation.',
    },
    {
      title: 'Financial centre and tax image',
      text: 'The country is a major hub for investment funds and banks. The 2014 "LuxLeaks" affair, which exposed tax rulings for multinationals, pushed it toward EU and OECD tax transparency.',
    },
    {
      title: 'Royal handover',
      text: 'Grand Duke Henri abdicated in October 2025 after 25 years, and his son Guillaume V took the throne. Public support for the monarchy stays high.',
    },
    {
      title: 'Founding member of Europe',
      text: 'A founder of Benelux (1948), NATO (1949) and the European Communities (1957), and host of EU institutions including the Court of Justice. Schengen is named after a Moselle village.',
    },
  ],
  laws: [
    { topic: 'Same-sex marriage', status: 'legal', since: '2015', summary: 'Marriage and full adoption rights for same-sex couples in force since 1 January 2015, after a 56 to 4 vote in 2014. Civil partnerships since 2004.', confidence: 'official' },
    { topic: 'Abortion', status: 'legal', since: '1978', summary: 'On request up to 12 weeks after two consultations and a three-day wait (2012 reform). Later only if two doctors certify a danger to the mother or child. Wikipedia reports a March 2026 parliamentary vote to protect the right in the constitution.', confidence: 'official' },
    { topic: "Women's rights", status: 'legal', since: '1919', summary: 'Women have voted since 1919. Equal rights in law; gender-balance rules for candidate lists (at least 40% of each sex) apply to national elections.', confidence: 'estimate' },
    { topic: 'Gender self-identification', status: 'legal', since: '2018', summary: 'Legal gender and first name can be changed by declaration to the civil registry, with no medical requirement, under the law of 2018. Minors need their parents’ consent.', confidence: 'official' },
    { topic: 'Assisted dying', status: 'legal', since: '2009', summary: 'Euthanasia and assisted suicide legal since 17 March 2009, the third country in the world after the Netherlands and Belgium. Needs an incurable condition, repeated written requests and a second doctor.', confidence: 'official' },
    { topic: 'Drug possession', status: 'restricted', since: '2023', summary: 'Cannabis: adults may grow four plants and use it at home since 21 July 2023; public use or carrying more than 3 g draws a fine of €25 to €500. Since 2001 small-scale cannabis possession carries fines instead of prison. Other drugs remain illegal.', confidence: 'official' },
    { topic: 'Face coverings', status: 'legal', summary: 'No general ban on face veils in public was found. Covering the face can still be required to be lifted for identity checks. Checked against encyclopedia sources only, not the statute book.', confidence: 'estimate' },
    { topic: 'Citizenship', status: 'restricted', since: '2018', summary: 'Naturalisation after 5 years of residence with a Luxembourgish language test and a citizenship course; dual nationality allowed since 2009. Law of 2017 in force from 1 January 2018.', confidence: 'estimate' },
    { topic: 'Family reunification', status: 'restricted', summary: 'Non-EU residents may bring close family if they have a permit of at least a year, stable income and suitable housing. EU citizens’ families move more freely.', confidence: 'estimate' },
    { topic: 'Death penalty', status: 'banned', since: '1979', summary: 'Abolished for all crimes in 1979. The last execution was in 1949, of a wartime collaborator; the last for an ordinary crime was in 1948.', confidence: 'official' },
  ],
  lawSources: [
    { name: 'Wikipedia: LGBT rights in Luxembourg', url: 'https://en.wikipedia.org/wiki/LGBT_rights_in_Luxembourg' },
    { name: 'Wikipedia: Abortion in Luxembourg', url: 'https://en.wikipedia.org/wiki/Abortion_in_Luxembourg' },
    { name: 'Wikipedia: Euthanasia in Luxembourg', url: 'https://en.wikipedia.org/wiki/Euthanasia_in_Luxembourg' },
    { name: 'Wikipedia: Cannabis in Luxembourg', url: 'https://en.wikipedia.org/wiki/Cannabis_in_Luxembourg' },
    { name: 'Wikipedia: Capital punishment in Luxembourg', url: 'https://en.wikipedia.org/wiki/Capital_punishment_in_Luxembourg' },
    { name: 'Wikipedia: Politics of Luxembourg', url: 'https://en.wikipedia.org/wiki/Politics_of_Luxembourg' },
    { name: 'Wikipedia: 2023 Luxembourg general election', url: 'https://en.wikipedia.org/wiki/2023_Luxembourg_general_election' },
    { name: 'Luxembourg Government: Prime Minister Luc Frieden', url: 'https://gouvernement.lu/en/gouvernement/luc-frieden.html' },
    { name: 'CIA World Leaders: Luxembourg (Dec 2026)', url: 'https://www.cia.gov/resources/world-leaders/foreign-governments/luxembourg/' },
  ],
};
