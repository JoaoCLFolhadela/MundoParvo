import type { Politics, Source } from '../../types';
// Portraits from Wikimedia Commons (credited on each leader)
import stubbPortrait from './portraits/stubb.jpg';
import orpoPortrait from './portraits/orpo.jpg';

const PARLIAMENT: Source = {
  name: 'Parliament of Finland (Eduskunta), 2023 election result',
  url: 'https://www.eduskunta.fi/EN/kansanedustajat/Pages/default.aspx',
};

export const politics: Politics = {
  system: 'Parliamentary republic',
  systemDefinition:
    'A unitary republic where the people elect a parliament of 200 members every four years and a president every six. Since the constitution of 2000 the cabinet, led by the prime minister, runs domestic policy and answers to parliament, while the president leads foreign policy together with the government and commands the defence forces.',
  headOfState: {
    title: 'President of the Republic',
    name: 'Alexander Stubb',
    since: '1 March 2024',
    portrait: stubbPortrait,
    portraitCredit: 'The White House, public domain, via Wikimedia Commons (File:Finnish President Alexander Stubb arrives to the South Portico of the White House ... (cropped 2).jpg)',
    bio: 'Former prime minister (2014-2015) and finance minister, and a university lecturer and MEP. Elected in the second round on 11 February 2024 with 51.6% against the Greens\' Pekka Haavisto. Holds a doctorate in international relations, and is a keen triathlete and cyclist. His term runs to 2030.',
    wiki: 'https://en.wikipedia.org/wiki/Alexander_Stubb',
  },
  headOfGovernment: {
    title: 'Prime Minister',
    name: 'Petteri Orpo',
    party: 'NCP (National Coalition Party)',
    since: '20 June 2023',
    portrait: orpoPortrait,
    portraitCredit: 'Lauri Heikkinen, Prime Minister\'s Office, CC BY 4.0, via Wikimedia Commons (File:Petteri-Orpo-01 (cropped).jpg)',
    bio: 'Leader of the National Coalition Party since 2016, former finance and interior minister. Leads a four-party centre-right coalition of NCP, the Finns Party, the Swedish People\'s Party and the Christian Democrats, with deep spending cuts and labour-market reforms. The next election is due in April 2027.',
    wiki: 'https://en.wikipedia.org/wiki/Petteri_Orpo',
  },
  power: {
    holders: [
      {
        name: 'Parliament (Eduskunta)',
        role: 'Makes laws, approves the budget and controls the government',
        detail: 'A single chamber of 200 members elected by proportional representation in 13 districts, plus Åland. It can dismiss the government by a vote of no confidence.',
      },
      {
        name: 'Government (Council of State)',
        role: 'Runs domestic policy',
        detail: 'The prime minister and about 19 ministers from a majority coalition. The prime minister is picked by parliament after the election and formally appointed by the president.',
      },
      {
        name: 'President',
        role: 'Foreign policy and defence',
        detail: 'Directs foreign policy in cooperation with the government, is commander-in-chief of the Defence Forces, and appoints officials. Elected by direct vote for six years, with a limit of two consecutive terms.',
      },
      {
        name: 'Chancellor of Justice and courts',
        role: 'Guard the rule of law',
        detail: 'Two overseers, the Chancellor of Justice and the Parliamentary Ombudsman, check that officials follow the law. A Constitutional Law Committee in parliament, not a court, judges whether laws fit the constitution.',
      },
      {
        name: 'Municipalities and Åland',
        role: 'Run schools, local services and (since 2023) health care',
        detail: 'Local councils tax incomes and run daily life; 21 wellbeing services counties took over health and social care in 2023. The Åland Islands have their own parliament and law-making in many areas.',
      },
    ],
    source: { name: 'Constitution of Finland', url: 'https://www.finlex.fi/en/laki/kaannokset/1999/en19990731.pdf' },
  },
  parliament: {
    name: 'Parliament of Finland (Eduskunta)',
    seats: 200,
    lastElection: '2 April 2023',
    nextElection: 'April 2027',
    source: PARLIAMENT,
    parties: [
      { short: 'NCP', spectrum: 1.5, name: 'National Coalition Party', seats: 48, color: '#006288', ideology: 'Liberal-conservative, pro-EU', inGovernment: true },
      { short: 'PS', spectrum: 2.6, name: 'Finns Party', seats: 46, color: '#ffde55', ideology: 'National-conservative, right-wing populist', inGovernment: true },
      { short: 'SDP', spectrum: -1.7, name: 'Social Democratic Party', seats: 43, color: '#e11931', ideology: 'Social democratic' },
      { short: 'Kesk', spectrum: 0, name: 'Centre Party', seats: 23, color: '#01954b', ideology: 'Agrarian centrist' },
      { short: 'Greens', spectrum: -2.4, name: 'Green League', seats: 13, color: '#61bf1a', ideology: 'Green, centre-left' },
      { short: 'Left', spectrum: -3, name: 'Left Alliance', seats: 11, color: '#f00a64', ideology: 'Democratic socialist' },
      { short: 'SFP', spectrum: 0.8, name: 'Swedish People\'s Party', seats: 9, color: '#ffdd93', ideology: 'Liberal, Swedish-speaking minority', inGovernment: true },
      { short: 'KD', spectrum: 1.8, name: 'Christian Democrats', seats: 5, color: '#18359b', ideology: 'Christian-democratic, social-conservative', inGovernment: true },
      { short: 'Others', spectrum: 0, name: 'Movement Now and Åland', seats: 2, color: '#9a7f6a', ideology: 'One seat each: Movement Now and the Åland representative' },
    ],
  },
  ideas: [
    {
      title: 'Consensus government',
      text: 'The proportional system gives no party a majority, so cabinets are broad coalitions that write a long programme before taking office. Every party in parliament is expected to be part of the deal-making.',
    },
    {
      title: 'Nordic welfare state',
      text: 'Income taxes pay for free schools, universities and health care. The 2023-2027 government has cut social benefits to bring down the deficit, which sparked strikes in 2024.',
    },
    {
      title: 'Security after NATO',
      text: 'After 2022 public support for membership jumped from about 25% to over 75%. Finland joined NATO on 4 April 2023 and has closed its border with Russia since 2023-2024.',
    },
    {
      title: 'Education and equality',
      text: 'A comprehensive school with no tracking before age 16, free school meals since the 1940s, and strong equality of the sexes shape the national self-image, though PISA scores have slipped since 2012.',
    },
    {
      title: 'Bilingualism',
      text: 'Finnish and Swedish are both national languages. Swedish speakers are about 5% but keep the right to services in their language, and Sámi languages are recognised in the north.',
    },
    {
      title: 'Debt and ageing',
      text: 'With one of the oldest populations in the EU, low growth and debt rising towards 90% of GDP, balancing the budget dominates debate between the right and the left.',
    },
  ],
  laws: [
    { topic: 'Same-sex marriage', status: 'legal', since: '2017', summary: 'Gender-neutral marriage came into force on 1 March 2017 after a citizens\' initiative, with joint adoption included. Registered partnerships had existed since 2002.', confidence: 'official' },
    { topic: 'Abortion', status: 'legal', since: '1970', summary: 'Legal under the 1970 Act: available in the first 12 weeks, on grounds that include social circumstances, and later (up to 20-24 weeks) with the permission of the health authority. A reform toward abortion on request has been debated; check the current text.', confidence: 'estimate' },
    { topic: "Women's rights", status: 'legal', since: '1906', summary: 'Finland was the first European country to give women the vote and the right to stand (1906); 19 women entered parliament in 1907. The Act on Equality between Women and Men dates from 1986; women have held the posts of president, prime minister and a majority of ministers.', confidence: 'official' },
    { topic: 'Gender self-identification', status: 'legal', since: '2023', summary: 'A new Act on legal gender recognition in force since 1 April 2023 lets adults change legal gender by declaration, without sterilisation or medical diagnosis; for minors the question is still unsettled.', confidence: 'official' },
    { topic: 'Assisted dying', status: 'banned', since: '', summary: 'Euthanasia and assisted suicide are not allowed. Passive measures such as refusing treatment are legal, and parliament rejected a citizens\' initiative on euthanasia in 2018.', confidence: 'estimate' },
    { topic: 'Drug possession', status: 'restricted', since: '', summary: 'Possession and use of narcotics, including cannabis, are criminal offences, punished by fines or up to six months in prison for personal use. Medical cannabis is possible with a licence.', confidence: 'official' },
    { topic: 'Face coverings', status: 'legal', since: '', summary: 'There is no national ban on face coverings, such as veils, in public. Masks may be banned at demonstrations by police order.', confidence: 'estimate' },
    { topic: 'Citizenship', status: 'restricted', since: '2003', summary: 'Naturalisation needs a language test and clean record, and residence has been 5 years (continuous) or 7 years in total; the government has legislated to lengthen it to 8 years. Dual citizenship has been allowed since 2003.', confidence: 'estimate' },
    { topic: 'Family reunification', status: 'restricted', since: '', summary: 'Spouses and minor children of residents can join if the sponsor has a secure income and housing; the income test was tightened in the 2020s, especially for refugees.', confidence: 'estimate' },
    { topic: 'Death penalty', status: 'banned', since: '1949', summary: 'Abolished for peacetime crimes in 1949 and for all crimes in 1972; last peacetime execution in 1825 and the last wartime executions in 1944.', confidence: 'official' },
  ],
  lawSources: [
    { name: 'Government of Finland: current Government and ministers', url: 'https://valtioneuvosto.fi/en/government' },
    { name: 'President of the Republic of Finland', url: 'https://www.presidentti.fi/en/home/' },
    { name: 'Wikipedia: LGBT rights in Finland', url: 'https://en.wikipedia.org/wiki/LGBT_rights_in_Finland' },
    { name: 'Wikipedia: Abortion in Finland', url: 'https://en.wikipedia.org/wiki/Abortion_in_Finland' },
    { name: 'Wikipedia: Women\'s suffrage in Finland', url: 'https://en.wikipedia.org/wiki/Women%27s_suffrage_in_Finland' },
    { name: 'Wikipedia: Euthanasia in Finland', url: 'https://en.wikipedia.org/wiki/Euthanasia' },
    { name: 'Wikipedia: Legal status of cannabis in Finland', url: 'https://en.wikipedia.org/wiki/Legal_status_of_cannabis' },
    { name: 'Wikipedia: Finnish nationality law', url: 'https://en.wikipedia.org/wiki/Finnish_nationality_law' },
    { name: 'Wikipedia: Capital punishment in Finland', url: 'https://en.wikipedia.org/wiki/Capital_punishment_in_Finland' },
    { name: 'Finnish Immigration Service: family ties', url: 'https://migri.fi/en/family' },
  ],
};
