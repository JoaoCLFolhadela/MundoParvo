import type { Politics, Source } from '../../types';
// Portraits from Wikimedia Commons
import macronPortrait from './portraits/macron.jpg';
import lecornuPortrait from './portraits/lecornu.jpg';

const PARLIAMENT: Source = {
  name: 'Assemblée nationale, political groups (Dec 2026)',
  url: 'https://www2.assemblee-nationale.fr/instances/liste/groupes_politiques/effectif',
};

export const politics: Politics = {
  system: 'Unitary semi-presidential republic',
  systemDefinition:
    'A directly elected President sets the course, picks the Prime Minister and commands the army, while the Prime Minister and government must keep the confidence of the National Assembly. The state is unitary: regions and communes have only the powers Paris gives them.',
  headOfState: {
    title: 'President of the Republic',
    name: 'Emmanuel Macron',
    since: '14 May 2017',
    portrait: macronPortrait,
    portraitCredit: 'The White House, public domain, via Wikimedia Commons (File:Emmanuel Macron in 2019.jpg)',
    bio: 'Founded the centrist movement En Marche in 2016 and won the presidency in 2017; re-elected in April 2022. He was Economy Minister in 2014–2016. His second term ends in May 2027 and the constitution bars a third consecutive term.',
    wiki: 'https://en.wikipedia.org/wiki/Emmanuel_Macron',
  },
  headOfGovernment: {
    title: 'Prime Minister',
    name: 'Sébastien Lecornu',
    party: 'Renaissance (minority centre-right coalition)',
    since: '9 September 2025',
    portrait: lecornuPortrait,
    portraitCredit: 'Patrice Normand/Leextra via opale, CC BY-SA 4.0, via Wikimedia Commons',
    bio: 'Former Minister of the Armed Forces (2022–2025) and long-time ally of Macron. He was named Prime Minister on 9 September 2025, resigned on 6 October and was reappointed four days later, leading a minority government that survives by negotiating each budget.',
    wiki: 'https://en.wikipedia.org/wiki/S%C3%A9bastien_Lecornu',
  },
  power: {
    holders: [
      {
        name: 'President',
        role: 'Sets the course',
        detail: 'Elected by the people for five years (two terms in a row at most). Appoints the Prime Minister, chairs the Council of Ministers, leads foreign and defence policy, holds the nuclear codes and can dissolve the National Assembly, as Macron did in June 2024.',
      },
      {
        name: 'Prime Minister and government',
        role: 'Runs the state day to day',
        detail: 'Appointed by the President but answerable to the Assembly, which can topple it with a motion of no confidence (censure). Can force a bill through without a vote under Article 49.3, risking a censure vote. Barnier’s government fell to a censure motion in December 2024 and Bayrou’s lost a confidence vote in September 2025.',
      },
      {
        name: 'National Assembly',
        role: 'Makes the laws, can topple governments',
        detail: 'The 577 deputies are elected directly in single-member districts and have the last word over the Senate. Since 2024 no bloc holds a majority, so budgets and laws are built case by case.',
      },
      {
        name: 'Senate',
        role: 'Second chamber',
        detail: 'The 348 senators are chosen by local officials and lean right-of-centre. It can amend and delay laws but the Assembly decides in the end; constitutional changes need both chambers (or a referendum).',
      },
      {
        name: 'Constitutional Council',
        role: 'Guards the Constitution',
        detail: 'Nine members check laws before they are promulgated and can strike down parts of them. In August 2026 it cleared the assisted-dying law with reservations; in 2023 it upheld the pension reform.',
      },
    ],
    source: { name: 'Constitution of France, 1958 (English)', url: 'https://www.conseil-constitutionnel.fr/en/constitution-of-4-october-1958' },
  },
  parliament: {
    name: 'National Assembly',
    seats: 577,
    lastElection: '30 June and 7 July 2024',
    nextElection: 'By 2029',
    source: PARLIAMENT,
    parties: [
      { short: 'RN', spectrum: 2.5, name: 'National Rally', seats: 120, color: '#1f3a6e', ideology: 'Far-right, nationalist' },
      { short: 'EPR', spectrum: 0.5, name: 'Together for the Republic (Renaissance)', seats: 89, color: '#f2b705', ideology: 'Centrist, liberal', inGovernment: true },
      { short: 'LFI', spectrum: -2.7, name: 'La France Insoumise', seats: 70, color: '#c4272f', ideology: 'Left-populist, democratic socialist' },
      { short: 'PS', spectrum: -1.2, name: 'Socialists and allies', seats: 67, color: '#e0668e', ideology: 'Centre-left, social democratic' },
      { short: 'DR', spectrum: 1.5, name: 'The Republicans (Droite républicaine)', seats: 47, color: '#2b6cb0', ideology: 'Centre-right, Gaullist', inGovernment: true },
      { short: 'Eco', spectrum: -1.5, name: 'Ecologists and Social', seats: 39, color: '#5a9a3c', ideology: 'Green, progressive' },
      { short: 'MoDem', spectrum: 0.2, name: 'Democrats (MoDem)', seats: 37, color: '#e8873a', ideology: 'Centrist, Christian-democratic', inGovernment: true },
      { short: 'HOR', spectrum: 0.9, name: 'Horizons', seats: 35, color: '#5bb5d6', ideology: 'Centre-right, liberal', inGovernment: true },
      { short: 'LIOT', spectrum: 0, name: 'Liberties, Independents, Overseas and Territories', seats: 24, color: '#a89968', ideology: 'Regionalist, mixed' },
      { short: 'GDR', spectrum: -2.3, name: 'Democratic and Republican Left', seats: 17, color: '#8a1f2d', ideology: 'Communist and overseas left' },
      { short: 'UDR', spectrum: 2.8, name: 'Union of the Right for the Republic', seats: 17, color: '#4a4a8a', ideology: 'Hard right, allied with the RN' },
      { short: 'Ind.', spectrum: 0.5, name: 'Non-attached and vacant', seats: 15, color: '#8a8a7a', ideology: '12 non-attached deputies and 3 vacant seats' },
    ],
  },
  ideas: [
    {
      title: 'A government without a majority',
      text: 'No bloc has held a majority since the snap election of July 2024: the far right, the left alliance and the centre-right each hold well under half of the 577 seats. Lecornu, Macron’s fourth Prime Minister since January 2024, governs by deals and by the Article 49.3 budget procedure.',
    },
    {
      title: 'Budget fights and censure motions',
      text: 'His government survived two no-confidence motions in January 2026 over the budget, and faced and survived new ones in December 2026 over the 2027 budget. The National Rally has so far declined to topple it.',
    },
    {
      title: 'Debt and a lower rating',
      text: 'The deficit was 5.1% of GDP in 2025 and public debt reached 115.7%. Fitch cut France to A+ in September 2025 and turned the outlook negative in October 2026; S&P and Moody’s are negative too.',
    },
    {
      title: 'The race for 2027',
      text: 'Macron cannot stand again; the next presidential election is due in April and May 2027. The far-right National Rally is among the favourites, and the 2027 contest already shapes every vote in parliament.',
    },
    {
      title: 'The right to die law',
      text: 'After years of debate, parliament definitively adopted a right to “aid in dying” on 15 July 2026 by 291 votes to 241. The Constitutional Council validated it with reservations on 14 August 2026 and it was promulgated.',
    },
    {
      title: 'Pensions on hold',
      text: 'To win Socialist abstentions, Lecornu agreed in late 2025 to suspend the 2023 pension reform that raised the retirement age to 64, until after the 2027 election.',
    },
  ],
  laws: [
    { topic: 'Same-sex marriage', status: 'legal', since: '2013', summary: 'The "marriage for all" law of 17 May 2013 opened marriage and joint adoption to same-sex couples; France was the ninth country in the world to do so.', confidence: 'official' },
    { topic: 'Abortion', status: 'legal', since: '1975', summary: 'Legal on request up to 14 weeks of pregnancy (extended from 12 in 2022) and reimbursed. In March 2024 France became the first country to write the "guaranteed freedom" to abortion into its constitution.', confidence: 'official' },
    { topic: "Women's rights", status: 'legal', since: '1946', summary: 'The preamble of the 1946 constitution, still in force, guarantees women equal rights with men; a 2000 parity law requires equal numbers of men and women on party lists.', confidence: 'official' },
    { topic: 'Gender self-identification', status: 'restricted', since: '2016', summary: 'Since 2016 a person can change legal gender without surgery or sterilisation, but through a court that checks the request rather than by a simple declaration. First names can be changed at the town hall.', confidence: 'official' },
    { topic: 'Assisted dying', status: 'restricted', since: '2026', summary: 'A law adopted on 15 July 2026 (291–241), cleared by the Constitutional Council on 14 August 2026 with reservations, creates a right to "aid in dying" under a restrictive framework, with at least a two-day reflection period. The 2016 Claeys-Leonetti law on deep sedation at the end of life remains.', confidence: 'official' },
    { topic: 'Drug possession', status: 'banned', since: '1970', summary: 'Using or holding any narcotic is an offence under the law of 31 December 1970, in theory up to one year in prison. Since 2020 police can issue a €200 fixed fine for use instead of prosecution. Medical cannabis is only on trial.', confidence: 'official' },
    { topic: 'Face coverings', status: 'banned', since: '2010', summary: 'Hiding the face in public (burqa, niqab, full masks) has been banned since 11 October 2010; the European Court of Human Rights upheld the law in 2014. Religious symbols are also banned in state schools (2004), and the abaya since 2023.', confidence: 'official' },
    { topic: 'Citizenship', status: 'restricted', since: '1993', summary: 'Naturalisation normally after 5 years of residence with proof of French language and integration. A child born in France to foreign parents becomes French at 18 if they have lived there for five years since age 11. Dual citizenship is allowed.', confidence: 'official' },
    { topic: 'Family reunification', status: 'restricted', since: '1976', summary: 'Foreigners can bring their spouse and children after 18 months of legal residence, if they have a stable income and adequate housing. The 2024 immigration law tightened parts of the rules, though the Constitutional Council struck out several.', confidence: 'official' },
    { topic: 'Death penalty', status: 'banned', since: '1981', summary: 'Abolished by the Badinter law of 9 October 1981; since 2007 the constitution itself says "no one may be sentenced to death". The last execution, by guillotine, was in 1977.', confidence: 'official' },
  ],
  lawSources: [
    { name: 'Constitution of 4 October 1958 (English)', url: 'https://www.conseil-constitutionnel.fr/en/constitution-of-4-october-1958' },
    { name: 'Wikipedia: Same-sex marriage in France', url: 'https://en.wikipedia.org/wiki/Same-sex_marriage_in_France' },
    { name: 'Wikipedia: Abortion in France', url: 'https://en.wikipedia.org/wiki/Abortion_in_France' },
    { name: 'Vie-publique: right to aid in dying (Falorni bill)', url: 'https://www.vie-publique.fr/loi/298544-fin-de-vie-droit-laide-mourir-proposition-de-loi-falorni' },
    { name: 'Actu-Juridique: aid-in-dying law adopted 291–241 (Jul 2026)', url: 'https://www.actu-juridique.fr/sante-droit-medical/bioethique/flash-la-loi-sur-le-droit-a-laide-a-mourir-adoptee-par-291-voix-contre-241/' },
    { name: 'Vidal: Constitutional Council validates the aid-in-dying law (Aug 2026)', url: 'https://www.vidal.fr/actualites/38193-aide-a-mourir-le-conseil-constitutionnel-valide-la-loi-avec-quelques-reserves.html' },
    { name: 'Wikipedia: Legal status of transgender people in France', url: 'https://en.wikipedia.org/wiki/Legal_status_of_transgender_people#France' },
    { name: 'Wikipedia: French ban on face covering in public', url: 'https://en.wikipedia.org/wiki/French_ban_on_face_covering_in_public' },
    { name: 'Wikipedia: French nationality law', url: 'https://en.wikipedia.org/wiki/French_nationality_law' },
    { name: 'Wikipedia: Capital punishment in France', url: 'https://en.wikipedia.org/wiki/Capital_punishment_in_France' },
    { name: 'Euronews: Lecornu survives new no-confidence votes (Dec 2026)', url: 'https://euronews.com/2026/12/14/french-pm-sebastien-lecornu-survives-new-no-confidence-votes-in-budget-marathon' },
    { name: 'Al Jazeera: government faces no-confidence vote over budget (Dec 2026)', url: 'https://aljazeera.com/news/2026/12/8/french-government-faces-no-confidence-vote-over-budget-provision' },
    { name: 'Euronews: Lecornu keeps job after two no-confidence votes (Jan 2026)', url: 'https://www.euronews.com/2026/01/23/french-government-avoids-collapse-after-surviving-two-no-confidence-votes' },
    { name: 'NBC: PM survives no-confidence votes after pension concession (Oct 2025)', url: 'https://www.nbcnews.com/world/europe/french-pm-survives-no-confidence-votes-making-pension-concession-rcna237951' },
  ],
};
