import type { Politics, Source } from '../../types';
// Portraits from Wikimedia Commons (the photos used on each English Wikipedia article)
import iotovaPortrait from './portraits/iotova.jpg';
import radevPortrait from './portraits/radev.jpg';

const PARLIAMENT: Source = {
  name: 'Wikipedia: 2026 Bulgarian parliamentary election (seats in the National Assembly, 19 April 2026)',
  url: 'https://en.wikipedia.org/wiki/2026_Bulgarian_parliamentary_election',
};

export const politics: Politics = {
  system: 'Parliamentary republic',
  systemDefinition:
    'A directly elected President is head of state with mostly ceremonial powers: the President appoints caretaker governments, can return laws to parliament and commands the armed forces. The Prime Minister and cabinet answer to the single-chamber National Assembly. After a failed coalition the President names a caretaker government and calls an election, which made the President unusually powerful in 2021–26.',
  headOfState: {
    title: 'President',
    name: 'Iliana Iotova',
    since: '23 January 2026',
    portrait: iotovaPortrait,
    portraitCredit: 'Office of the President of Bulgaria (author not named), CC BY 2.5 BG, via Wikimedia Commons',
    bio: 'Born in 1964 in Sofia, she worked as a journalist and Socialist Party press chief before serving as an MP, MEP and, from 2017 to 2026, Vice President under Rumen Radev. She became Bulgaria’s first woman president on 23 January 2026 when Radev resigned to enter party politics, and won the November 2026 election for a full term.',
    wiki: 'https://en.wikipedia.org/wiki/Iliana_Iotova',
  },
  headOfGovernment: {
    title: 'Prime Minister',
    name: 'Rumen Radev',
    party: 'Progressive Bulgaria',
    since: '8 May 2026',
    portrait: radevPortrait,
    portraitCredit: 'Government of Bulgaria, CC BY 4.0, via Wikimedia Commons',
    bio: 'Born in 1963 in Dimitrovgrad, he was a fighter pilot and Commander of the Air Force before being elected President in 2016 and re-elected in 2021. He resigned in January 2026, founded Progressive Bulgaria and won a single-party majority in the April 2026 election. Parliament made him Prime Minister on 8 May 2026.',
    wiki: 'https://en.wikipedia.org/wiki/Rumen_Radev',
  },
  power: {
    holders: [
      {
        name: 'Prime Minister and cabinet',
        role: 'Run the country',
        detail: 'Elected by the National Assembly. Radev’s cabinet has four deputy prime ministers and 18 ministers, and it is the first single-party government after years of fragile coalitions and caretaker rule.',
      },
      {
        name: 'National Assembly',
        role: 'Makes the laws, controls the government',
        detail: 'A single chamber of 240 members elected for four years by proportional vote. Progressive Bulgaria holds 131 seats, a majority on its own.',
      },
      {
        name: 'The President',
        role: 'Head of state, a referee',
        detail: 'Directly elected for five years, up to two terms. Appoints caretaker governments, can veto laws (the Assembly can override), and commands the armed forces. Radev used these powers heavily between 2021 and 2026.',
      },
      {
        name: 'Constitutional Court',
        role: 'Guards the Constitution',
        detail: 'Twelve judges: four chosen by the Assembly, four appointed by the President and four elected by the judges of the supreme courts. It accepted Radev’s resignation in January 2026, which made Iotova president.',
      },
      {
        name: 'Prosecutor General and judiciary',
        role: 'A contested centre of power',
        detail: 'The Supreme Judicial Council runs judges and prosecutors. Weak accountability of the Prosecutor General has long been criticised by the EU and by Bulgarian protesters.',
      },
    ],
    source: { name: 'Constitution of Bulgaria (English, National Assembly)', url: 'https://www.parliament.bg/en/const' },
  },
  parliament: {
    name: 'National Assembly',
    seats: 240,
    lastElection: '19 April 2026',
    nextElection: '2030',
    source: PARLIAMENT,
    parties: [
      { short: 'PB', spectrum: -0.5, name: 'Progressive Bulgaria', seats: 131, color: '#2b7a4b', ideology: 'Centre-left populist, anti-corruption', inGovernment: true },
      { short: 'GERB–SDS', spectrum: 1.3, name: 'Citizens for European Development of Bulgaria – Union of Democratic Forces', seats: 39, color: '#1a56a0', ideology: 'Conservative, centre-right' },
      { short: 'PP–DB', spectrum: 0.2, name: 'We Continue the Change – Democratic Bulgaria', seats: 37, color: '#e8a31a', ideology: 'Liberal, pro-reform' },
      { short: 'DPS', spectrum: 0.3, name: 'Movement for Rights and Freedoms', seats: 21, color: '#6a4a8a', ideology: 'Liberal, represents the Turkish minority' },
      { short: 'Revival', spectrum: 3, name: 'Revival', seats: 12, color: '#7a2e3a', ideology: 'Ultranationalist, far-right' },
    ],
  },
  ideas: [
    {
      title: 'Years of snap elections',
      text: 'Bulgaria held repeated early elections after April 2021 as coalitions kept collapsing. The Zhelyazkov cabinet resigned in December 2025 after mass protests over the budget, and a caretaker government ran the April 2026 election.',
    },
    {
      title: 'A single-party majority',
      text: 'Progressive Bulgaria won 131 of 240 seats on 19 April 2026, turnout 50.7%, and Radev became Prime Minister on 8 May (124 votes for, 70 against, 36 abstentions). Only five parties entered parliament.',
    },
    {
      title: 'Euro and Schengen',
      text: 'Bulgaria joined the euro on 1 January 2026 and has been a full Schengen member since 1 January 2025, when land border checks ended. Fitch moved its BBB+ rating to a positive outlook in September 2026.',
    },
    {
      title: 'Energy and Russia',
      text: 'The Burgas refinery, the country’s second-largest firm, lost €204.5 m in 2025 after sanctions on its Russian owner, Lukoil. Radev, who as president questioned arms aid to Ukraine, now sets the line.',
    },
    {
      title: 'Shrinking population',
      text: 'Deaths outnumber births almost two to one and the median age is 47. Bulgaria has lost nearly a third of its people since 1988, and the minimum wage of €620 is the EU’s lowest.',
    },
  ],
  laws: [
    { topic: 'Same-sex marriage', status: 'banned', since: '1991', summary: 'The Constitution defines marriage as a union of a man and a woman and there is no civil partnership. A 2025 EU court ruling requires Bulgaria to recognise same-sex marriages concluded in other EU states, but the rules for doing so have not been set.', confidence: 'official' },
    { topic: 'Abortion', status: 'restricted', since: '1956', summary: 'Allowed on request up to 12 weeks of pregnancy (a minor needs a parent’s consent); later only for medical or legal reasons. Legal since 1956.', confidence: 'official' },
    { topic: "Women's rights", status: 'legal', since: '1991', summary: 'The Constitution guarantees equality before the law. Parliament did not ratify the Istanbul Convention: the Constitutional Court ruled it unconstitutional in 2018.', confidence: 'official' },
    { topic: 'Gender self-identification', status: 'restricted', since: '2022', summary: 'No administrative procedure exists; a change of legal gender needs a court decision and courts have ruled both ways. A 2024 law bans promoting non-traditional gender identities in schools.', confidence: 'estimate' },
    { topic: 'Assisted dying', status: 'banned', since: '1968', summary: 'Euthanasia and assisted suicide are crimes; a doctor who ends a patient’s life can be prosecuted for homicide. Refusing treatment is allowed.', confidence: 'estimate' },
    { topic: 'Drug possession', status: 'banned', since: '1999', summary: 'Possessing illegal drugs is a crime, with up to several years in prison; courts may treat very small amounts for personal use as a minor case.', confidence: 'estimate' },
    { topic: 'Face coverings', status: 'banned', since: '2016', summary: 'A law of 2016 bans covering the face in public places, including the burqa and niqab; fines apply. Health and work exemptions exist.', confidence: 'official' },
    { topic: 'Citizenship', status: 'restricted', since: '2022', summary: 'Mostly by descent. Foreigners can naturalise after five years of residence with a language test; people of Bulgarian origin have a shorter route. The investor-citizenship scheme was closed in 2022.', confidence: 'official' },
    { topic: 'Family reunification', status: 'restricted', since: '2002', summary: 'Foreign residents with long-term or permanent status can bring spouses and minor children, with proof of income and housing; refugees have easier terms.', confidence: 'estimate' },
    { topic: 'Death penalty', status: 'banned', since: '1998', summary: 'Last execution in 1989; a moratorium followed in 1990 and the penalty was abolished in 1998.', confidence: 'official' },
  ],
  lawSources: [
    { name: 'Constitution of Bulgaria (English, National Assembly)', url: 'https://www.parliament.bg/en/const' },
    { name: 'Wikipedia: Abortion in Bulgaria', url: 'https://en.wikipedia.org/wiki/Abortion_in_Bulgaria' },
    { name: 'Wikipedia: LGBT rights in Bulgaria', url: 'https://en.wikipedia.org/wiki/LGBT_rights_in_Bulgaria' },
    { name: 'Wikipedia: Euthanasia in Bulgaria / right to die by country', url: 'https://en.wikipedia.org/wiki/Euthanasia_laws_by_country' },
    { name: 'Wikipedia: Drug policy of Bulgaria', url: 'https://en.wikipedia.org/wiki/Legality_of_cannabis_by_country' },
    { name: 'Wikipedia: Bulgarian nationality law', url: 'https://en.wikipedia.org/wiki/Bulgarian_nationality_law' },
    { name: 'Wikipedia: Capital punishment in Bulgaria', url: 'https://en.wikipedia.org/wiki/Capital_punishment_in_Bulgaria' },
    { name: 'BTA: Progressive Bulgaria secures majority as Radev takes office (May 2026)', url: 'https://novinite.com/articles/238410/Progressive+Bulgaria+Secures+Majority+as+Radev+Takes+Office+as+Prime+Minister' },
    { name: 'BTA: Iliana Iotova becomes president after Constitutional Court ruling (Jan 2026)', url: 'https://www.bta.bg/en/news/1049637-iliana-iotova-becomes-bulgaria-s-president-after-constitutional-court-ruling' },
  ],
};
