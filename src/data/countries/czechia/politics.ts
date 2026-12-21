import type { Politics, Source } from '../../types';
// Portraits from Wikimedia Commons (see portraitCredit)
import pavelPortrait from './portraits/pavel.jpg';
import babisPortrait from './portraits/babis.jpg';

const PARLIAMENT: Source = {
  name: 'Wikipedia: 2025 Czech parliamentary election (seats in the Chamber of Deputies, 3–4 October 2025)',
  url: 'https://en.wikipedia.org/wiki/2025_Czech_parliamentary_election',
};

export const politics: Politics = {
  system: 'Unitary parliamentary republic',
  systemDefinition:
    'The President is head of state, directly elected for five years (two terms at most) and mostly ceremonial, but appoints the Prime Minister and the cabinet, picks the central bank board and can veto laws. The Prime Minister and cabinet need the confidence of the 200-seat Chamber of Deputies, elected by proportional vote in 14 regions with a 5% threshold (higher for coalitions). An 81-seat Senate, elected in two-round local contests, can delay and amend laws.',
  headOfState: {
    title: 'President',
    name: 'Petr Pavel',
    since: '9 March 2023',
    portrait: pavelPortrait,
    portraitCredit: 'Jana Jabůrková, Jiří Turek (J3T), CC BY-SA 4.0, via Wikimedia Commons',
    bio: 'Born in 1961 in Planá, he was a paratrooper and general who chaired the NATO Military Committee from 2018 to 2021, the first from a former Warsaw Pact state. He beat Andrej Babiš in the January 2023 runoff. He appointed Babiš Prime Minister in December 2025 after the October election and has since disagreed with the government over Ukraine and some ministers.',
    wiki: 'https://en.wikipedia.org/wiki/Petr_Pavel',
  },
  headOfGovernment: {
    title: 'Prime Minister',
    name: 'Andrej Babiš',
    party: 'ANO (coalition with SPD and Motorists)',
    since: '9 December 2025',
    portrait: babisPortrait,
    portraitCredit: 'Michal Turek, Seznam Zprávy, CC BY-SA 4.0, via Wikimedia Commons',
    bio: 'A Slovak-born billionaire businessman born in 1954 in Bratislava, he founded the agrochemical and food group Agrofert and entered politics with ANO in 2011. He was finance minister from 2014 to 2017 and Prime Minister from 2017 to 2021, then led the opposition until ANO won the October 2025 election with 34.5% of the vote. His third government has survived no-confidence votes, and conflict-of-interest questions over Agrofert continue.',
    wiki: 'https://en.wikipedia.org/wiki/Andrej_Babi%C5%A1',
  },
  power: {
    holders: [
      {
        name: 'Prime Minister and cabinet',
        role: 'Run the country',
        detail: 'The President names the Prime Minister, usually the leader of the strongest party, and the cabinet must win a confidence vote in the Chamber. Babiš’s third cabinet of ANO, SPD and the Motorists has 108 of 200 seats.',
      },
      {
        name: 'Chamber of Deputies',
        role: 'Makes the laws, controls the government',
        detail: 'The directly elected lower house (200 seats, four-year term). It can overrule a Senate rejection with an absolute majority and passes the budget.',
      },
      {
        name: 'Senate',
        role: 'Reviews laws and checks the Chamber',
        detail: '81 senators elected for six years, a third every two years. It can reject or amend laws, confirms Constitutional Court judges and has a veto on constitutional changes.',
      },
      {
        name: 'The President',
        role: 'Head of state with real checks',
        detail: 'Directly elected. Appoints the Prime Minister, ministers and judges, can return laws to parliament, and commands the armed forces. Can be tried by the Senate and the Constitutional Court for high treason.',
      },
      {
        name: 'Constitutional Court',
        role: 'Guards the Constitution',
        detail: 'Fifteen judges sit in Brno. It can annul laws and rule on rights complaints from citizens; it removed the sterilisation requirement for legal gender change in 2021.',
      },
    ],
    source: { name: 'Constitution of the Czech Republic (English), Czech Senate', url: 'https://www.psp.cz/en/docs/laws/constitution.html' },
  },
  parliament: {
    name: 'Chamber of Deputies',
    seats: 200,
    lastElection: '3–4 October 2025',
    nextElection: '2029',
    source: PARLIAMENT,
    parties: [
      { short: 'ANO', spectrum: 0.4, name: 'Action of Dissatisfied Citizens', seats: 80, color: '#3a2d8c', ideology: 'Populist, centrist, business-led', inGovernment: true },
      { short: 'ODS', spectrum: 2.2, name: 'Civic Democratic Party (SPOLU)', seats: 23, color: '#1f5fbf', ideology: 'Conservative, economically liberal' },
      { short: 'STAN', spectrum: 0.6, name: 'Mayors and Independents', seats: 22, color: '#5b8a3c', ideology: 'Liberal-conservative, municipal' },
      { short: 'Piráti', spectrum: -1.3, name: 'Czech Pirate Party', seats: 18, color: '#202020', ideology: 'Liberal, digital rights, progressive' },
      { short: 'KDU-ČSL', spectrum: 0.9, name: 'Christian and Democratic Union (SPOLU)', seats: 16, color: '#e8c52a', ideology: 'Christian-democratic, centre-right' },
      { short: 'SPD', spectrum: 3, name: 'Freedom and Direct Democracy', seats: 15, color: '#8c3b2e', ideology: 'Far-right, nationalist, eurosceptic', inGovernment: true },
      { short: 'TOP 09', spectrum: 1.4, name: 'Tradition Responsibility Prosperity (SPOLU)', seats: 13, color: '#7a2e8c', ideology: 'Conservative-liberal, pro-EU' },
      { short: 'Motoristé', spectrum: 2.4, name: 'Motorists for Themselves', seats: 13, color: '#c98b3a', ideology: 'Right-wing populist, anti-Green Deal', inGovernment: true },
    ],
  },
  ideas: [
    {
      title: 'Babiš returns',
      text: 'ANO won 80 seats on 3–4 October 2025 and Babiš formed a government with the far-right SPD and the Motorists, who hold 108 of 200 seats. President Pavel appointed it on 9 December 2025 after a dispute over ministers.',
    },
    {
      title: 'Agrofert and conflict of interest',
      text: 'Babiš’s food and chemicals empire was moved into trusts, but critics and EU auditors say he still controls it. He has also faced the Stork’s Nest subsidy-fraud case, and the dispute keeps returning to parliament and the courts.',
    },
    {
      title: 'Ukraine aid and the EU',
      text: 'The new government is more sceptical of military aid to Ukraine than its predecessor and has signalled changes to the Czech-led ammunition initiative. It is also wary of EU climate rules, especially emissions trading for heating and transport.',
    },
    {
      title: 'A record budget deficit',
      text: 'The 2027 budget plans a deficit of about CZK 310 bn, the largest in the country’s history, to pay for higher pensions and public salaries. Fitch has warned it raises doubts about consolidation. The government has survived two no-confidence votes since taking office.',
    },
    {
      title: 'Nuclear build-out',
      text: 'Czechia is building new units at Dukovany with KHNP of South Korea, with construction planned from 2029, and plans more at Temelín, to replace coal by about 2033.',
    },
  ],
  laws: [
    { topic: 'Same-sex marriage', status: 'restricted', since: '2006', summary: 'Marriage is defined as between a man and a woman, but registered partnerships have been legal since 2006. A 2025 law extended partners’ rights to inheritance, property and next-of-kin status. Same-sex couples cannot adopt jointly.', confidence: 'estimate' },
    { topic: 'Abortion', status: 'restricted', since: '1986', summary: 'Allowed on request up to 12 weeks of pregnancy; up to 24 weeks for serious foetal defects and later only if the woman’s life is at risk. A doctor must confirm; women pay unless medically needed.', confidence: 'official' },
    { topic: "Women's rights", status: 'legal', since: '1918', summary: 'Women have voted since 1920 and equality is guaranteed in the Charter of Fundamental Rights. Czechia has not ratified the Istanbul Convention on violence against women: the Senate rejected it in 2024.', confidence: 'official' },
    { topic: 'Gender self-identification', status: 'restricted', since: '2021', summary: 'A change of legal gender needs a medical diagnosis. The Constitutional Court struck down the compulsory sterilisation and surgery requirement in 2021; other conditions remain.', confidence: 'official' },
    { topic: 'Assisted dying', status: 'banned', summary: 'Euthanasia and assisted suicide are both illegal, though patients may refuse treatment and use advance directives. Bills to allow assisted dying have not passed.', confidence: 'official' },
    { topic: 'Drug possession', status: 'restricted', since: '2010', summary: 'Since 2010 possessing a “small amount” (for example up to 15 g of cannabis or 5 plants) is an administrative offence, not a crime; larger amounts are prosecuted. Medical cannabis is legal.', confidence: 'official' },
    { topic: 'Face coverings', status: 'legal', summary: 'No national ban on veils or face coverings in public. Individual employers, schools and some events may set their own rules.', confidence: 'estimate' },
    { topic: 'Citizenship', status: 'restricted', since: '2014', summary: 'Mostly by descent. Naturalisation needs five years of permanent residence, a Czech language and civics exam and a clean record. Dual nationality has been allowed since 2014.', confidence: 'official' },
    { topic: 'Family reunification', status: 'restricted', summary: 'Foreigners with long-term or permanent residence may bring a spouse and minor children, subject to a minimum stay, adequate income and housing. Refugees under temporary protection have fewer options. Exact waiting times were not checked.', confidence: 'estimate' },
    { topic: 'Death penalty', status: 'banned', since: '1990', summary: 'Czechoslovakia abolished it in 1990. The last execution was in 1989. The ban is held in the Charter of Fundamental Rights.', confidence: 'official' },
  ],
  lawSources: [
    { name: 'Constitution of the Czech Republic (English), Chamber of Deputies', url: 'https://www.psp.cz/en/docs/laws/constitution.html' },
    { name: 'Wikipedia: LGBT rights in the Czech Republic', url: 'https://en.wikipedia.org/wiki/LGBT_rights_in_the_Czech_Republic' },
    { name: 'Wikipedia: Abortion in the Czech Republic', url: 'https://en.wikipedia.org/wiki/Abortion_in_the_Czech_Republic' },
    { name: 'Wikipedia: Euthanasia in the Czech Republic', url: 'https://en.wikipedia.org/wiki/Euthanasia' },
    { name: 'Wikipedia: Drug policy of the Czech Republic', url: 'https://en.wikipedia.org/wiki/Drug_policy_of_the_Czech_Republic' },
    { name: 'Wikipedia: Czech nationality law', url: 'https://en.wikipedia.org/wiki/Czech_nationality_law' },
    { name: 'Wikipedia: Second Babiš cabinet and Third Babiš cabinet', url: 'https://en.wikipedia.org/wiki/Third_Babi%C5%A1_cabinet' },
    { name: 'Wikipedia: 2025 Czech parliamentary election', url: 'https://en.wikipedia.org/wiki/2025_Czech_parliamentary_election' },
    { name: 'Expats.cz: Czech government survives no-confidence vote', url: 'https://www.expats.cz/czech-news/article/czech-government-under-pm-babis-survives-second-no-confidence-vote' },
  ],
};
