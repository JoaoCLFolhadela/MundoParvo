import type { Politics, Source } from '../../types';
// Portraits from Wikimedia Commons (the photos used on each English Wikipedia article)
import milanovicPortrait from './portraits/milanovic.jpg';
import plenkovicPortrait from './portraits/plenkovic.jpg';

const PARLIAMENT: Source = {
  name: 'Wikipedia: 2024 Croatian parliamentary election (seats in the Sabor, 17 April 2024)',
  url: 'https://en.wikipedia.org/wiki/2024_Croatian_parliamentary_election',
};

export const politics: Politics = {
  system: 'Unitary parliamentary republic',
  systemDefinition:
    'The President is head of state, elected by direct vote for five years (two terms at most), commands the army and shares foreign policy with the government. The Prime Minister and cabinet answer to the 151-seat Sabor (parliament). Elections use proportional lists in ten districts plus a diaspora seat group and reserved seats for minorities. Croatia has 20 counties and the city of Zagreb, with little fiscal power.',
  headOfState: {
    title: 'President of the Republic',
    name: 'Zoran Milanović',
    since: '18 February 2020',
    portrait: milanovicPortrait,
    portraitCredit: 'Office of the President of Croatia, public domain, via Wikimedia Commons',
    bio: 'Born in Zagreb in 1966, a former diplomat and leader of the Social Democratic Party from 2007 to 2016. He was Prime Minister from 2011 to 2016, won the presidency in 2020 and was re-elected in January 2025 with about 75% of the vote. Known for blunt statements, he often clashes with the government over Ukraine, appointments and the army.',
    wiki: 'https://en.wikipedia.org/wiki/Zoran_Milanovi%C4%87',
  },
  headOfGovernment: {
    title: 'Prime Minister',
    name: 'Andrej Plenković',
    party: 'HDZ (coalition with DP broken up, December 2026)',
    since: '19 October 2016',
    portrait: plenkovicPortrait,
    portraitCredit: '© European Union 2024, European Commission, reuse with attribution, via Wikimedia Commons',
    bio: 'Born in Zagreb in 1970, a lawyer and diplomat who was a Member of the European Parliament before becoming HDZ leader in 2016. He is the longest-serving Prime Minister since independence and led Croatia into the euro and Schengen in 2023. His third government, formed in May 2024 with the Homeland Movement, lost its junior partner in December 2026.',
    wiki: 'https://en.wikipedia.org/wiki/Andrej_Plenkovi%C4%87',
  },
  power: {
    holders: [
      {
        name: 'Prime Minister and cabinet',
        role: 'Run the country',
        detail: 'The leader of the majority forms the government, approved by the Sabor. The government drafts laws and the budget and runs the ministries, the police and state firms.',
      },
      {
        name: 'The Sabor',
        role: 'Makes the laws, controls the government',
        detail: 'One chamber of 151 members elected for four years. The government needs 76 votes to stay; a no-confidence vote or a vote to dissolve itself can end it.',
      },
      {
        name: 'The President',
        role: 'Head of state, commander in chief',
        detail: 'Directly elected, signs laws, names ambassadors and the army’s chief of staff together with the government, and can dissolve the Sabor if a new government fails to win a majority. Milanović and the government often disagree.',
      },
      {
        name: 'Constitutional Court',
        role: 'Guards the Constitution',
        detail: 'Thirteen judges elected by the Sabor for eight years; it can strike down laws and has ruled on abortion, life partnerships and the electoral districts.',
      },
      {
        name: 'The Catholic Church and unions',
        role: 'Influence beyond the state',
        detail: 'The Church, with agreements with the Vatican (1996-98), has a large say on education and moral questions, and unions in the public sector win pay rises when the government is weak.',
      },
    ],
    source: { name: 'Constitution of the Republic of Croatia (English)', url: 'https://www.sabor.hr/en/constitution-republic-croatia' },
  },
  parliament: {
    name: 'Sabor',
    seats: 151,
    lastElection: '17 April 2024',
    nextElection: '2028',
    source: PARLIAMENT,
    parties: [
      { short: 'HDZ', spectrum: 2.2, name: 'Croatian Democratic Union (with allies)', seats: 61, color: '#1f5fa8', ideology: 'Centre-right, Christian democratic', inGovernment: true },
      { short: 'SDP', spectrum: -1.5, name: 'Rivers of Justice (SDP-led)', seats: 42, color: '#c4413a', ideology: 'Social democratic, centre-left' },
      { short: 'DP', spectrum: 3, name: 'Homeland Movement', seats: 14, color: '#4a4a3a', ideology: 'National conservative, right-wing; left the government in December 2026' },
      { short: 'Most', spectrum: 2.4, name: 'Bridge of Independent Lists', seats: 11, color: '#e07c24', ideology: 'Conservative, liberal-economic' },
      { short: 'Možemo', spectrum: -2.2, name: 'We Can!', seats: 10, color: '#6aa84f', ideology: 'Green-left' },
      { short: 'IDS-PGS', spectrum: -0.3, name: 'Istrian Democratic Assembly', seats: 2, color: '#2f7fc1', ideology: 'Regionalist, centrist (Istria)' },
      { short: 'NPS', spectrum: 0, name: 'Independent Platform of the North', seats: 2, color: '#a8a27a', ideology: 'Local, centrist (northern Croatia)' },
      { short: 'Fokus', spectrum: 1.5, name: 'Focus–Republic', seats: 1, color: '#9a7f6a', ideology: 'Centre-right, liberal' },
      { short: 'Minorities', spectrum: 0, name: 'Minority seats (Serb, Italian, Hungarian, Roma, other)', seats: 8, color: '#c9b99a', ideology: 'Eight seats reserved for national minorities' },
    ],
  },
  ideas: [
    {
      title: 'The coalition breaks up',
      text: 'On 16 December 2026 the Homeland Movement (DP) left the government after Plenković dismissed its Agriculture Minister, who had refused to approve a memorial park for Aleksandra Zec, a Serb girl killed in 1991. DP now holds about 8 seats, so the majority of 76 of 151 is in doubt. The Sabor is on recess until 15 January.',
    },
    {
      title: 'Snap election, or a new majority?',
      text: 'Plenković remains in office unless he loses a no-confidence vote or parliament dissolves itself. If a failed vote opens a 30-day window and no cabinet is formed, President Milanović could dissolve the Sabor and call an election within 30 to 60 days. The government says it will secure a majority by the next session.',
    },
    {
      title: 'Euro, Schengen, and prices',
      text: 'Since 1 January 2023 Croatia has been in the euro and Schengen areas. Inflation stayed above the euro-area average, and 2025 inflation was 3.7%. In March 2026 S&P raised the credit rating to A.',
    },
    {
      title: 'Workers from abroad',
      text: 'Labour shortages and an ageing population (median age 45.5) have brought tens of thousands of foreign workers, mostly from Nepal, India, the Philippines and the Balkans. Valid residence permits for non-EU citizens passed 140,000 at the end of 2024.',
    },
    {
      title: 'President versus government',
      text: 'Milanović, a former Social Democrat who now runs as an independent, regularly breaks with the government over Ukraine, military aid and appointments, and the two sides often clash in public.',
    },
  ],
  laws: [
    { topic: 'Same-sex marriage', status: 'restricted', since: '2014', summary: 'A 2013 referendum wrote marriage as a union of a man and a woman into the Constitution. The Life Partnership Act (2014) gives same-sex couples nearly all marital rights, and since a 2022 court ruling they can adopt, but marriage itself is not open.', confidence: 'official' },
    { topic: 'Abortion', status: 'restricted', since: '1978', summary: 'On request up to 10 weeks after conception; later only with approval of a commission for serious risk, a fetal defect, or rape. Girls under 16 need a parent. Doctors may refuse on conscience, and many hospitals do. The Constitutional Court asked in 2017 for a new law, which has not been passed.', confidence: 'official' },
    { topic: "Women's rights", status: 'legal', since: '2008', summary: 'The Constitution guarantees equality; the Gender Equality Act of 2008 and the Anti-Discrimination Act bar pay and hiring discrimination. The Istanbul Convention was ratified in 2018.', confidence: 'estimate' },
    { topic: 'Gender self-identification', status: 'restricted', since: '2013', summary: 'Legal gender can be changed, but there is no self-declaration: it needs a medical procedure and the Ministry of Health. Non-binary recognition is not available.', confidence: 'estimate' },
    { topic: 'Assisted dying', status: 'banned', summary: 'Euthanasia and assisted suicide are crimes under the Criminal Code; a patient may refuse treatment. No bill to change this has passed.', confidence: 'estimate' },
    { topic: 'Drug possession', status: 'restricted', since: '2013', summary: 'Possessing a small amount of drugs for personal use is a misdemeanour, punished with a fine, not a crime. Dealing and larger quantities are prosecuted. Medical cannabis is allowed since 2015.', confidence: 'estimate' },
    { topic: 'Face coverings', status: 'legal', summary: 'There is no national ban on face coverings in public; rules apply only in places such as courts and at identity checks.', confidence: 'estimate' },
    { topic: 'Citizenship', status: 'restricted', since: '1991', summary: 'Naturalisation needs 8 years of registered residence with permanent residence, Croatian language and Latin script, and release from the old citizenship where possible. Emigrants and their descendants qualify without residence, and Croatians may hold dual nationality.', confidence: 'official' },
    { topic: 'Family reunification', status: 'restricted', summary: 'Governed by the Foreigners Act: spouses and minor children of residents may join after the sponsor proves housing, income and health insurance; rules are stricter for non-EU workers on short permits.', confidence: 'estimate' },
    { topic: 'Death penalty', status: 'banned', since: '1990', summary: 'Abolished in the 1990 Constitution before independence; it is now barred by the Constitution and by EU law.', confidence: 'official' },
  ],
  lawSources: [
    { name: 'Constitution of the Republic of Croatia (English)', url: 'https://www.sabor.hr/en/constitution-republic-croatia' },
    { name: 'Wikipedia: LGBTQ rights in Croatia', url: 'https://en.wikipedia.org/wiki/LGBTQ_rights_in_Croatia' },
    { name: 'Wikipedia: Abortion in Croatia', url: 'https://en.wikipedia.org/wiki/Abortion_in_Croatia' },
    { name: 'Wikipedia: Croatian nationality law', url: 'https://en.wikipedia.org/wiki/Croatian_nationality_law' },
    { name: 'The Star (Reuters): Croatia’s ruling coalition breaks up after junior partner quits (17 Dec 2026)', url: 'https://www.thestar.com.my/news/world/2026/12/17/croatia039s-ruling-coalition-breaks-up-after-junior-partner-quits' },
    { name: 'FXStreet: Croatia’s rating upgraded by S&P (16 Mar 2026)', url: 'https://www.fxstreet.com/analysis/croatias-rating-upgraded-by-sp-202603160754' },
  ],
};
