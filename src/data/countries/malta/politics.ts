import type { Politics, Source } from '../../types';
// Portraits from Wikimedia Commons (the photos used on each English Wikipedia article)
import spiteriPortrait from './portraits/spiteri-debono.jpg';
import abelaPortrait from './portraits/abela.jpg';

const PARLIAMENT: Source = {
  name: 'Wikipedia: 2026 Maltese general election (seats in the House of Representatives, 30 May 2026)',
  url: 'https://en.wikipedia.org/wiki/2026_Maltese_general_election',
};

export const politics: Politics = {
  system: 'Parliamentary republic',
  systemDefinition:
    'A President chosen by Parliament is head of state with mostly ceremonial powers; the Prime Minister, who leads the party with a majority in the House of Representatives, runs the government. Malta uses the single transferable vote in 13 districts, which in practice produces a two-party system: the Labour Party and the Nationalist Party hold almost every seat.',
  headOfState: {
    title: 'President of Malta',
    name: 'Myriam Spiteri Debono',
    since: '4 April 2024',
    portrait: spiteriPortrait,
    portraitCredit: '© European Union 2024, reuse with attribution, via Wikimedia Commons',
    bio: 'A lawyer and former Speaker of the House (2022–2024), she was elected President by a unanimous vote of Parliament in March 2024, and is the third woman to hold the office. She sat in Parliament for the Labour Party from 2013 and holds office as President for a five-year term.',
    wiki: 'https://en.wikipedia.org/wiki/Myriam_Spiteri_Debono',
  },
  headOfGovernment: {
    title: 'Prime Minister',
    name: 'Robert Abela',
    party: 'Labour Party (PL)',
    since: '13 January 2020',
    portrait: abelaPortrait,
    portraitCredit: 'Media Relations Office, Office of the Prime Minister of Malta, CC BY-SA 4.0, via Wikimedia Commons',
    bio: 'A lawyer, he became Labour leader and Prime Minister in January 2020 after Joseph Muscat resigned amid the Daphne Caruana Galizia murder inquiry. He led Labour to victory in 2022 and again on 30 May 2026, the party’s fourth consecutive win, and was sworn in for a third term on 1 June 2026. His father, George Abela, was President of Malta from 2009 to 2014.',
    wiki: 'https://en.wikipedia.org/wiki/Robert_Abela',
  },
  power: {
    holders: [
      {
        name: 'Prime Minister and cabinet',
        role: 'Run the country',
        detail: 'The President appoints the leader of the party that commands a majority in the House. With one party nearly always holding a clear majority, the Prime Minister is by far the most powerful figure, and cabinet is drawn almost entirely from the governing benches.',
      },
      {
        name: 'House of Representatives',
        role: 'Makes the laws, controls the government',
        detail: 'A single chamber of 79 seats (65 elected plus corrective seats to match vote share), elected for five years by the single transferable vote. A government that loses its confidence must resign or ask for dissolution.',
      },
      {
        name: 'The President',
        role: 'Head of state, a referee',
        detail: 'Elected by Parliament for five years (a two-thirds vote is needed, otherwise the Prime Minister and opposition leader must agree on a name). Signs laws and can dissolve Parliament on the Prime Minister’s advice, but rarely uses discretion.',
      },
      {
        name: 'Courts and Commission for the Administration of Justice',
        role: 'Check the executive',
        detail: 'The Constitutional Court can strike down laws that breach fundamental rights. Judicial appointments were reformed after criticism from the Council of Europe’s Venice Commission.',
      },
      {
        name: 'The European Union',
        role: 'Sets the rules for a small member',
        detail: 'Malta joined in 2004 and the euro in 2008. EU law, funds and court rulings, such as the 2025 judgment on citizenship by investment, shape domestic policy.',
      },
    ],
    source: { name: 'The Constitution of Malta (Justice Services Malta)', url: 'https://legislation.mt/eli/const/eng' },
  },
  parliament: {
    name: 'House of Representatives',
    seats: 79,
    lastElection: '30 May 2026',
    nextElection: '2031',
    source: PARLIAMENT,
    parties: [
      { short: 'PL', spectrum: -1.2, name: 'Labour Party', seats: 42, color: '#d3202c', ideology: 'Social democratic, populist centre-left', inGovernment: true },
      { short: 'PN', spectrum: 1.0, name: 'Nationalist Party', seats: 37, color: '#2a6ebb', ideology: 'Christian democratic, centre-right' },
      { short: 'AD+PD', spectrum: -2.0, name: 'Alternattiva Demokratika + Partit Demokratiku', seats: 0, color: '#3f9d45', ideology: 'Green, liberal; 1.3% of the vote, no seats' },
      { short: 'Momentum', spectrum: -2.4, name: 'Momentum', seats: 0, color: '#8e5ba8', ideology: 'Left-green offshoot of AD+PD; 1.5% of the vote, no seats' },
    ],
  },
  ideas: [
    {
      title: 'Fourth consecutive Labour win',
      text: 'On 30 May 2026 Labour took 51.8% to the Nationalists’ 44.7% and won 42 of 79 seats, to the PN’s 37. Turnout was 87.4%, still among the highest in Europe. Robert Abela was sworn in for a third term on 1 June.',
    },
    {
      title: 'Citizenship by investment',
      text: 'In April 2025 the EU Court of Justice ruled that selling citizenship for a payment breaches EU law. Malta’s scheme, which grants passports to wealthy applicants, had to be rewritten, and the Commission keeps a close eye on it.',
    },
    {
      title: 'Rule of law and the Caruana Galizia case',
      text: 'The 2017 car-bomb murder of journalist Daphne Caruana Galizia led to the resignation of Prime Minister Joseph Muscat (announced December 2019, effective January 2020) and to inquiries and justice-system reforms.',
    },
    {
      title: 'Growth, housing and crowding',
      text: 'The economy has grown faster than any other in the euro area, driven by immigration (nearly a third of residents are foreign), gaming and tourism. The price is rising rents, building sites and traffic on an island of 315 km².',
    },
    {
      title: 'Neutrality and migration',
      text: 'Malta is constitutionally neutral and outside NATO, yet an EU member. Its search-and-rescue zone covers much of the central Mediterranean, and it presses other EU states to share the burden of boat arrivals.',
    },
  ],
  laws: [
    { topic: 'Same-sex marriage', status: 'legal', since: '2017', summary: 'Marriage equality passed in July 2017, almost unanimously. Civil unions had been legal since 2014, and joint adoption has been allowed since 2014.', confidence: 'official' },
    { topic: 'Abortion', status: 'banned', since: '2023', summary: 'Abortion was a crime in all circumstances until 2023. An amendment that year allows termination only when the woman’s life is at serious risk or her health in grave danger before viability; rape, incest and fatal fetal abnormality are still not grounds.', confidence: 'official' },
    { topic: "Women's rights", status: 'legal', since: '1964', summary: 'The Constitution bars sex discrimination and the law guarantees equal pay. Women gained the vote in 1947, and Malta has had three women Presidents, though never a woman Prime Minister.', confidence: 'official' },
    { topic: 'Gender self-identification', status: 'legal', since: '2015', summary: 'The Gender Identity, Gender Expression and Sex Characteristics Act of 2015 lets adults change their legal gender by a declaration, with no medical requirement. It also bans surgery on intersex children without consent.', confidence: 'official' },
    { topic: 'Assisted dying', status: 'banned', since: '1854', summary: 'Euthanasia and assisted suicide remain crimes under the Criminal Code. A parliamentary debate on end-of-life choices has gone no further than consultation.', confidence: 'estimate' },
    { topic: 'Drug possession', status: 'restricted', since: '2021', summary: 'The 2021 cannabis law lets adults carry up to 7 g, grow up to four plants at home and join non-profit cannabis associations. Possession of other drugs is a crime, though small amounts are treated as a civil matter and can lead to a fine or treatment.', confidence: 'official' },
    { topic: 'Face coverings', status: 'legal', summary: 'Malta has no national ban on covering the face in public.', confidence: 'estimate' },
    { topic: 'Citizenship', status: 'restricted', since: '2025', summary: 'By descent, birth in Malta to a Maltese parent, marriage or naturalisation after residence. Citizenship by investment came under challenge from the EU Court of Justice in April 2025, which found that granting passports for payment breaches EU law, and the scheme was rewritten.', confidence: 'estimate' },
    { topic: 'Family reunification', status: 'restricted', since: '2018', summary: 'Third-country nationals can bring spouses and children under the EU directive, but must show stable income and housing; sponsors face minimum-income thresholds, and delays are long.', confidence: 'estimate' },
    { topic: 'Death penalty', status: 'banned', since: '2000', summary: 'The death penalty was abolished for civil crimes in 1971 and for military offences in 2000. The Constitution now forbids it.', confidence: 'official' },
  ],
  lawSources: [
    { name: 'The Constitution of Malta (Justice Services Malta)', url: 'https://legislation.mt/eli/const/eng' },
    { name: 'Wikipedia: Abortion in Malta', url: 'https://en.wikipedia.org/wiki/Abortion_in_Malta' },
    { name: 'Wikipedia: Cannabis in Malta', url: 'https://en.wikipedia.org/wiki/Cannabis_in_Malta' },
    { name: 'Wikipedia: Recognition of same-sex unions in Malta', url: 'https://en.wikipedia.org/wiki/Recognition_of_same-sex_unions_in_Malta' },
    { name: 'Wikipedia: Euthanasia in Malta', url: 'https://en.wikipedia.org/wiki/Euthanasia_in_Malta' },
    { name: 'Wikipedia: Maltese nationality law', url: 'https://en.wikipedia.org/wiki/Maltese_nationality_law' },
    { name: 'Wikipedia: 2026 Maltese general election', url: 'https://en.wikipedia.org/wiki/2026_Maltese_general_election' },
    { name: 'Wikipedia: Capital punishment in Malta', url: 'https://en.wikipedia.org/wiki/Capital_punishment_in_Malta' },
  ],
};
