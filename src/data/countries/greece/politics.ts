import type { Politics, Source } from '../../types';
// Portraits from Wikimedia Commons (the photos used on each English Wikipedia article)
import tasoulasPortrait from './portraits/tasoulas.jpg';
import mitsotakisPortrait from './portraits/mitsotakis.jpg';

const PARLIAMENT: Source = {
  name: 'Wikipedia: Hellenic Parliament (current composition; election of 25 June 2023)',
  url: 'https://en.wikipedia.org/wiki/Hellenic_Parliament',
};

export const politics: Politics = {
  system: 'Parliamentary republic',
  systemDefinition:
    'A President elected by Parliament for five years is head of state with mostly ceremonial powers; the Prime Minister, who leads the largest party, runs the government and answers to the 300-seat Parliament. Under a "reinforced proportional" system the biggest party gets a bonus of up to 50 seats, so one-party governments are common.',
  headOfState: {
    title: 'President of the Republic',
    name: 'Konstantinos Tasoulas',
    since: '13 March 2025',
    portrait: tasoulasPortrait,
    portraitCredit: 'Kyriakos Samartzidis, CC BY 4.0, via Wikimedia Commons',
    bio: 'Born in 1959 in Ioannina, a lawyer by training, he sat in Parliament for Ioannina from 2000 for New Democracy and served as Minister of Culture and Sports (2014–2015). He was Speaker of Parliament before Parliament elected him President on 12 February 2025 with 160 of 300 votes, after four rounds of voting.',
    wiki: 'https://en.wikipedia.org/wiki/Konstantinos_Tasoulas',
  },
  headOfGovernment: {
    title: 'Prime Minister',
    name: 'Kyriakos Mitsotakis',
    party: 'New Democracy',
    since: '8 July 2019',
    portrait: mitsotakisPortrait,
    portraitCredit: '© European Union 2024, reuse with attribution, via Wikimedia Commons',
    bio: 'Born in Athens in 1968, son of former Prime Minister Konstantinos Mitsotakis, he studied at Harvard and Stanford and worked in banking and consulting before entering Parliament in 2004. He has led the centre-right New Democracy since January 2016, was Prime Minister from 2019, and returned after the June 2023 election that gave his party an outright majority. In December 2026 he said the next election will be held in spring 2027.',
    wiki: 'https://en.wikipedia.org/wiki/Kyriakos_Mitsotakis',
  },
  power: {
    holders: [
      {
        name: 'Prime Minister and cabinet',
        role: 'Run the country',
        detail: 'The leader of the biggest party is appointed Prime Minister by the President and picks the ministers. Since the June 2023 election New Democracy governs alone, with 156 of 300 seats.',
      },
      {
        name: 'Hellenic Parliament',
        role: 'Makes the laws, controls the government',
        detail: 'A single chamber of 300 seats, elected every four years by reinforced proportional vote. The government needs its confidence, and a motion of no confidence needs an absolute majority.',
      },
      {
        name: 'The President',
        role: 'Head of state, a referee',
        detail: 'Elected by Parliament (a two-thirds majority in the early rounds, three-fifths later), the President signs laws, appoints governments and acts on the advice of ministers. The 2019 constitutional revision trimmed the powers further.',
      },
      {
        name: 'The Church of Greece',
        role: 'Established church',
        detail: 'The Eastern Orthodox Church is named the "prevailing religion" in the Constitution; the President is sworn in with a religious oath unless he declines, and the Church shapes debates on family and education.',
      },
      {
        name: 'The European Union and lenders',
        role: 'Outside weight on fiscal choices',
        detail: 'Greece has been in the euro since 2001. Between 2010 and 2018 three bailout programmes made creditors a decisive voice in budgets; enhanced surveillance by the EU ended only in August 2022.',
      },
    ],
    source: { name: 'Constitution of Greece (English translation, Hellenic Parliament)', url: 'https://www.hellenicparliament.gr/en/Vouli-ton-Ellinon/To-Politevma/Syntagma/' },
  },
  parliament: {
    name: 'Hellenic Parliament',
    seats: 300,
    lastElection: '25 June 2023',
    nextElection: 'Spring 2027',
    source: PARLIAMENT,
    parties: [
      { short: 'ND', spectrum: 1.6, name: 'New Democracy', seats: 156, color: '#1f6fb8', ideology: 'Liberal-conservative, centre-right', inGovernment: true },
      { short: 'PASOK', spectrum: -1.2, name: 'Panhellenic Socialist Movement', seats: 33, color: '#2e9e5b', ideology: 'Social democratic, centre-left' },
      { short: 'KKE', spectrum: -3, name: 'Communist Party of Greece', seats: 21, color: '#c4141c', ideology: 'Communist, Marxist–Leninist' },
      { short: 'EL', spectrum: 3, name: 'Greek Solution', seats: 11, color: '#2b3a6b', ideology: 'Right-wing populist, nationalist' },
      { short: 'SYRIZA', spectrum: -2, name: 'Coalition of the Radical Left', seats: 10, color: '#e0457b', ideology: 'Left-wing, democratic socialist' },
      { short: 'Niki', spectrum: 2.6, name: 'Victory (Niki)', seats: 8, color: '#8a6d3b', ideology: 'Religious conservative, Orthodox nationalist' },
      { short: 'PE', spectrum: -2.4, name: 'Course of Freedom', seats: 5, color: '#d98a1c', ideology: 'Left-wing populist, Eurosceptic' },
      { short: 'Ind.', spectrum: 0, name: 'Independents and vacant', seats: 56, color: '#9a8f7a', ideology: '53 independents (many ex-SYRIZA, Nea Aristera and other defectors) and 3 vacant seats' },
    ],
  },
  ideas: [
    {
      title: 'A new left party and an election in 2027',
      text: 'Alexis Tsipras, former SYRIZA Prime Minister, launched a new party, ELAS, in May 2026; polls put it second behind New Democracy and just ahead of PASOK. Mitsotakis told Parliament in December 2026 that elections will be held in spring 2027, rejecting calls for an early vote, and has said he wants an outright majority.',
    },
    {
      title: 'A fragmenting opposition',
      text: 'SYRIZA, once the governing party, holds only 10 seats and about 2% in polls, and 53 deputies sit as independents. Polls give New Democracy 23% to 29% of voters, down from 41% in 2023, while no rival is above 17%.',
    },
    {
      title: 'Debt, surplus and rating',
      text: 'Public debt is 145% of GDP, the highest in the EU, but the budget is in surplus (2.0% in 2025) and S&P and Fitch rate Greece BBB, investment grade. The cost-of-living squeeze, with rents and food prices up, is the main source of discontent.',
    },
    {
      title: 'Wiretapping and Tempi',
      text: 'Scandals over spyware used on politicians and journalists, and over the 2023 Tempi rail crash that killed 57 people, still dog the government; a hearing in the wiretapping case is due on 21 December 2026.',
    },
    {
      title: 'Tougher migration rules',
      text: 'Since 2025 Greece has suspended asylum applications from sea arrivals on the Libya–Crete route for a period, passed a return law (September 2025) with longer entry bans, and implemented the EU migration pact in 2026, while expanding legal work-visa routes in a February 2026 law.',
    },
  ],
  laws: [
    { topic: 'Same-sex marriage', status: 'legal', since: '2024', summary: 'Greece became the first Orthodox-majority country to allow civil marriage for same-sex couples, in February 2024, with full adoption rights; civil partnerships have existed since 2015.', confidence: 'official' },
    { topic: 'Abortion', status: 'restricted', since: '1986', summary: 'Allowed on request up to 12 weeks, with a doctor and no waiting period; up to 19 weeks after rape or incest and up to 24 weeks for serious fetal abnormality, and at any time for serious risk to the woman’s life or health. Girls under 18 need a parent’s consent.', confidence: 'official' },
    { topic: "Women's rights", status: 'legal', since: '1952', summary: 'Women won the vote in 1952 (local elections from 1930) and equality of the sexes in the 1975 Constitution; the 1983 family law ended the husband’s legal headship. The 2001 revision added a duty for the state to promote equality in practice.', confidence: 'official' },
    { topic: 'Gender self-identification', status: 'restricted', since: '2017', summary: 'Law 4491/2017 lets adults change legal gender through a court application, without surgery or sterilisation; minors from 15 need a court and expert approval. It is a procedure, not a simple declaration.', confidence: 'estimate' },
    { topic: 'Assisted dying', status: 'banned', summary: 'Euthanasia and assisted suicide are crimes (killing at the victim’s request is punishable under the Penal Code); doctors may stop futile treatment and palliative sedation is allowed, but a 2024 petition to legalise it has not been enacted.', confidence: 'estimate' },
    { topic: 'Drug possession', status: 'restricted', since: '2013', summary: 'Possession for personal use remains an offence but is treated leniently: small amounts of cannabis usually lead to a fine or treatment rather than prison, while dealing carries long sentences. Medical cannabis has been legal since 2017.', confidence: 'estimate' },
    { topic: 'Face coverings', status: 'legal', summary: 'There is no general ban on covering the face in public; hiding the face to avoid identification at a demonstration is an offence, and the face must be visible for official photographs and some ceremonies.', confidence: 'estimate' },
    { topic: 'Citizenship', status: 'restricted', since: '2015', summary: 'Naturalisation after 7 years of legal residence with a language and history test; children born in Greece to long-resident parents, or with 6 years of Greek school, can become citizens. Dual nationality is allowed.', confidence: 'estimate' },
    { topic: 'Family reunification', status: 'restricted', since: '2023', summary: 'Under the 2023 Migration Code, third-country nationals can bring spouses and minor children after two years of residence and with proof of income and housing; recognised refugees face no waiting period. Greece joined eight other states in November 2026 in calling for tougher EU rules on refugees.', confidence: 'estimate' },
    { topic: 'Death penalty', status: 'banned', since: '2004', summary: 'The last execution was in 1972. Abolished for ordinary crimes in 1993 and for wartime crimes in 2004, after the 2001 revision of Article 7 of the Constitution.', confidence: 'official' },
  ],
  lawSources: [
    { name: 'Constitution of Greece (English translation, Hellenic Parliament)', url: 'https://www.hellenicparliament.gr/en/Vouli-ton-Ellinon/To-Politevma/Syntagma/' },
    { name: 'Wikipedia: Recognition of same-sex unions in Greece', url: 'https://en.wikipedia.org/wiki/Recognition_of_same-sex_unions_in_Greece' },
    { name: 'Wikipedia: Abortion in Greece', url: 'https://en.wikipedia.org/wiki/Abortion_in_Greece' },
    { name: 'Wikipedia: Legal gender change in Greece (LGBT rights in Greece)', url: 'https://en.wikipedia.org/wiki/LGBTQ_rights_in_Greece' },
    { name: 'Wikipedia: Greek nationality law', url: 'https://en.wikipedia.org/wiki/Greek_nationality_law' },
    { name: 'EUAA: Asylum overview Greece 2026 (return law 5226/2025, legal migration law 5275/2026)', url: 'https://www.euaa.europa.eu/sites/default/files/2026-05/2026_asylum_overview_greece_en.pdf' },
    { name: 'Protothema: Greece and eight other EU countries call for tougher rules on refugee family reunification (Nov 2026)', url: 'https://en.protothema.gr/2026/11/23/greece-and-eight-other-eu-countries-call-for-tougher-rules-on-refugee-family-reunification-in-letter-to-european-commission/' },
    { name: 'Protothema: Greece’s political landscape through four polls (18 Dec 2026)', url: 'https://en.protothema.gr/2026/12/18/greeces-political-landscape-through-four-polls-new-democracy-is-losing-voters-but-neither-tsipras-nor-androulakis-is-winning-them-over/' },
    { name: 'Greek Reporter: Mitsotakis confirms spring 2027 elections (15 Dec 2026)', url: 'https://greekreporter.com/2026/12/15/greece-elections-spring-mitsotakis/' },
    { name: 'Greek City Times: S&P keeps Greece at BBB (Oct 2026)', url: 'https://greekcitytimes.com/2026/10/24/greece-bbb-credit-rating-sp-stable-outlook/' },
  ],
};
