import type { Politics, Source } from '../../types';
// Portraits from Wikimedia Commons (the photos used on each English Wikipedia article)
import bakaPortrait from './portraits/baka.jpg';
import magyarPortrait from './portraits/magyar.jpg';

const PARLIAMENT: Source = {
  name: 'Intellinews: final Hungarian election results (National Election Office, 18 Apr 2026)',
  url: 'https://www.intellinews.com/final-hungarian-election-results-confirm-supermajority-for-tisza-438174/',
};

export const politics: Politics = {
  system: 'Parliamentary republic',
  systemDefinition:
    'A president elected by Parliament is a largely ceremonial head of state; the Prime Minister and cabinet answer to the 199-member National Assembly, which a single party can control outright. A two-thirds majority can amend the 2011 Fundamental Law (the constitution), which is why the April 2026 result matters so much: Tisza has used it to remove the president and plans a new constitution.',
  headOfState: {
    title: 'President of the Republic',
    name: 'András Baka',
    since: '11 August 2026',
    portrait: bakaPortrait,
    portraitCredit: 'scienche, CC BY 3.0, via Wikimedia Commons',
    bio: 'A judge born in 1952, he was Hungary’s judge at the European Court of Human Rights and then President of the Supreme Court from 2009 until 2012, when Orbán’s government cut his term short by a new law; the European Court later ruled that this violated his rights. Parliament elected him president on 11 August 2026 after Tamás Sulyok’s term was ended by constitutional amendment, with Fidesz members not voting. He serves until a new constitution takes effect or for at most five years.',
    wiki: 'https://en.wikipedia.org/wiki/Andr%C3%A1s_Baka',
  },
  headOfGovernment: {
    title: 'Prime Minister',
    name: 'Péter Magyar',
    party: 'Tisza',
    since: '9 May 2026',
    portrait: magyarPortrait,
    portraitCredit: 'Xavier Lejeune / European Commission, CC BY 4.0, via Wikimedia Commons',
    bio: 'A lawyer born in 1981, he worked in diplomacy and state-linked companies, and was a Fidesz insider until February 2024, when he broke with the party and became its fiercest critic. He took over the small Tisza party, won the European Parliament vote of June 2024, and led it to a two-thirds majority on 12 April 2026, ending Viktor Orbán’s 16 years in power. Parliament confirmed him on 9 May 2026 by 140 votes to 54.',
    wiki: 'https://en.wikipedia.org/wiki/P%C3%A9ter_Magyar',
  },
  power: {
    holders: [
      {
        name: 'Prime Minister and cabinet',
        role: 'Run the country',
        detail: 'Magyar’s Tisza government, sworn in on 9 May 2026 with Anita Orbán as Foreign Minister. The Prime Minister is elected by a majority of the National Assembly and chooses the ministers, so the head of government is the strongest office.',
      },
      {
        name: 'National Assembly',
        role: 'Makes the laws, elects the president',
        detail: 'A single chamber of 199 seats, elected every four years: 106 in single-member districts and 93 from national party lists. Tisza’s 141 seats are over the two-thirds needed to change cardinal laws and the Fundamental Law.',
      },
      {
        name: 'President of the Republic',
        role: 'Head of state, signs the laws',
        detail: 'Elected by Parliament for five years; signs laws or sends them to the Constitutional Court, and can return them once. Since July 2026 the post has been a Tisza-backed appointment after the previous president’s term was ended by amendment.',
      },
      {
        name: 'Constitutional Court',
        role: 'Guards the Fundamental Law',
        detail: 'Fifteen judges elected by a two-thirds vote of Parliament. Fidesz filled most of its seats during 2010–2026, so it is one of the institutions Tisza wants to reform.',
      },
      {
        name: 'The EU',
        role: 'Money and rules from Brussels',
        detail: 'About €16 bn in frozen EU funds was unblocked in 2026 after a deal on the rule of law, and Hungary has promised to join the European Public Prosecutor’s Office.',
      },
    ],
    source: { name: 'Wikipedia: Fundamental Law of Hungary', url: 'https://en.wikipedia.org/wiki/Fundamental_Law_of_Hungary' },
  },
  parliament: {
    name: 'National Assembly (Országgyűlés)',
    seats: 199,
    lastElection: '12 April 2026',
    nextElection: '2030',
    source: PARLIAMENT,
    parties: [
      { short: 'Tisza', spectrum: 0.6, name: 'Respect and Freedom Party', seats: 141, color: '#00a0b0', ideology: 'Centre-right, pro-EU, anti-corruption (EPP group)', inGovernment: true },
      { short: 'Fidesz-KDNP', spectrum: 2.2, name: 'Fidesz – Christian Democratic People’s Party', seats: 52, color: '#fd8100', ideology: 'National-conservative, sovereigntist' },
      { short: 'Mi Hazánk', spectrum: 3, name: 'Our Homeland Movement', seats: 6, color: '#4a5a2a', ideology: 'Far-right, nationalist' },
      { short: 'DK', spectrum: -1.5, name: 'Democratic Coalition', seats: 0, color: '#0067a9', ideology: 'Social-liberal, pro-EU; won about 1% and no seats in 2026' },
    ],
  },
  ideas: [
    {
      title: 'Orbán out after 16 years',
      text: 'On 12 April 2026 Tisza won 141 of 199 seats with 53.2% of the vote on a record 79.6% turnout; Fidesz-KDNP kept 52 and Mi Hazánk 6. The Democratic Coalition, the Two-Tailed Dog Party and the other old opposition parties won no seats.',
    },
    {
      title: 'Purging the Orbán-era appointees',
      text: 'Magyar asked officials chosen under Orbán to resign by 31 May. President Sulyok refused, and Tisza’s constitutional amendment ended his term in July 2026. András Baka was elected president on 11 August; Fidesz calls the move illegitimate, Tisza says it is restoring the rule of law.',
    },
    {
      title: 'EU funds and the euro',
      text: 'After a deal in May 2026, Brussels agreed to release about €16.4 bn that had been frozen over rule-of-law concerns, and Hungary says it has met all conditions for €10 bn of recovery money due around 23 December. Fitch lifted the rating outlook to stable in December, and the government has named euro adoption as a goal.',
    },
    {
      title: 'Budget and debt',
      text: 'The 2025 deficit was 4.7% of GDP and debt 74%. Magyar must cut it without ending the social spending that Fidesz introduced before the election, such as tax breaks for mothers and price caps.',
    },
    {
      title: 'A new constitution',
      text: 'Tisza has a two-thirds majority and plans to replace the Orbán-era Fundamental Law with a new constitution. The President serves until it takes effect. Meanwhile the opposition warns of a mirror image of Fidesz’s own power grab.',
    },
  ],
  laws: [
    { topic: 'Same-sex marriage', status: 'banned', since: '2012', summary: 'The Fundamental Law (2012) defines marriage as a union of a man and a woman. Registered partnerships have existed since 2009 with fewer rights, and since 2020 only married couples may adopt. A 2025 amendment and law banning Pride events and a "child protection" law of 2021 also target LGBT visibility. No repeal by the Tisza government had been found by December 2026.', confidence: 'estimate' },
    { topic: 'Abortion', status: 'restricted', since: '1992', summary: 'Allowed on request up to 12 weeks after two counselling sessions; later only for medical reasons or after rape. Since 2022 a woman must also hear the foetal heartbeat before the procedure.', confidence: 'official' },
    { topic: "Women's rights", status: 'legal', since: '1949', summary: 'The Fundamental Law guarantees equality between women and men and the Equal Treatment Act (2003) bans discrimination, but women hold few seats in Parliament. Hungary has not ratified the Istanbul Convention: Parliament rejected it in 2020.', confidence: 'official' },
    { topic: 'Gender self-identification', status: 'banned', since: '2020', summary: 'Since May 2020 the birth register records sex at birth, and legal gender cannot be changed. Hungarian courts and the European Court of Human Rights have found this problematic.', confidence: 'official' },
    { topic: 'Assisted dying', status: 'banned', since: '1997', summary: 'Euthanasia and assisted suicide are illegal. Incurable patients may refuse treatment under the 1997 Health Act, but need a medical committee’s consent.', confidence: 'official' },
    { topic: 'Drug possession', status: 'banned', since: '2013', summary: 'Possession of any drug is a crime under the Criminal Code of 2013. First offenders caught with small amounts can avoid prosecution by entering treatment for up to a year.', confidence: 'official' },
    { topic: 'Face coverings', status: 'legal', summary: 'There is no national ban on face coverings in public. Local rules and requirements for ID checks and some courts apply.', confidence: 'estimate' },
    { topic: 'Citizenship', status: 'restricted', since: '2011', summary: 'Naturalisation takes 8 years of residence plus a language and constitutional test. Since 2011 ethnic Hungarians abroad with Hungarian ancestry and language can apply in a simplified way without living in Hungary, and about a million have done so. Dual citizenship is allowed.', confidence: 'official' },
    { topic: 'Family reunification', status: 'restricted', since: '2007', summary: 'Third-country nationals with a residence permit can bring their spouse and minor children after a waiting period, with proof of housing and income. Refugees have easier access. Hungary has made asylum itself very hard, which the EU Court of Justice has repeatedly ruled illegal.', confidence: 'estimate' },
    { topic: 'Death penalty', status: 'banned', since: '1990', summary: 'The Constitutional Court struck down the death penalty in October 1990. The last execution was in 1988.', confidence: 'official' },
  ],
  lawSources: [
    { name: 'Wikipedia: Fundamental Law of Hungary', url: 'https://en.wikipedia.org/wiki/Fundamental_Law_of_Hungary' },
    { name: 'Wikipedia: Abortion in Hungary', url: 'https://en.wikipedia.org/wiki/Abortion_in_Hungary' },
    { name: 'Wikipedia: LGBT rights in Hungary', url: 'https://en.wikipedia.org/wiki/LGBT_rights_in_Hungary' },
    { name: 'Wikipedia: Hungarian nationality law', url: 'https://en.wikipedia.org/wiki/Hungarian_nationality_law' },
    { name: 'Euronews: Péter Magyar sworn in as prime minister (9 May 2026)', url: 'https://www.euronews.com/my-europe/2026/05/09/peter-magyar-sworn-in-as-hungarys-new-prime-minister-after-landslide-april-election-victor' },
    { name: 'Irish Times: Hungarian parliament elects former supreme court head as president (11 Aug 2026)', url: 'https://www.irishtimes.com/world/europe/2026/08/11/hungarian-parliament-elects-former-supreme-court-head-as-president/' },
    { name: 'Euronews: President Sulyok signs amendment ending his own mandate (18 Jul 2026)', url: 'https://www.euronews.com/2026/07/18/hungarian-president-tamas-sulyok-signs-constitutional-amendment-ending-his-own-mandate' },
    { name: 'Al Jazeera: EU to release billions in frozen funds for Hungary (29 May 2026)', url: 'https://aljazeera.com/news/2026/5/29/eu-to-release-billions-in-frozen-funds-for-hungary-amid-magyar-reforms' },
    { name: '444.hu: Fitch lifts Hungary’s outlook (4 Dec 2026)', url: 'https://444.hu/2026/12/04/egy-eve-a-bovli-szelere-lokte-az-orszagot-most-javitott-a-magyar-adossagkilatasokon-a-fitch' },
  ],
};
