import type { Politics, Source } from '../../types';
// Portraits from Wikimedia Commons (the photos used on each English Wikipedia article)
import albertPortrait from './portraits/albert.jpg';
import mirmandPortrait from './portraits/mirmand.jpg';

const COUNCIL: Source = {
  name: 'Monaco-Hebdo, National Council vote on the 2027 budget (17 December 2026)',
  url: 'https://monaco-hebdo.com/politique/le-budget-de-letat-2027-adopte-par-19-voix-malgre-des-desaccords-persistants/',
};

export const politics: Politics = {
  system: 'Constitutional monarchy under a ruling prince',
  systemDefinition:
    'A monarchy with a constitution in which the monarch still governs. In Monaco the Prince holds executive power, appoints the government and must approve every law; the elected National Council votes on laws and the budget but cannot remove the government.',
  headOfState: {
    title: 'Sovereign Prince',
    name: 'Albert II',
    since: '6 April 2005',
    portrait: albertPortrait,
    portraitCredit: 'Cabinet Public Affairs Office of Japan, CC BY 4.0, via Wikimedia Commons',
    bio: 'Born in 1958, the son of Prince Rainier III and the American actress Grace Kelly. He competed in bobsleigh at five Winter Olympics and is a member of the International Olympic Committee. He married Charlene Wittstock in 2011; their twins were born in 2014.',
    wiki: 'https://en.wikipedia.org/wiki/Albert_II,_Prince_of_Monaco',
  },
  headOfGovernment: {
    title: 'Minister of State',
    name: 'Christophe Mirmand',
    party: 'Independent',
    since: '21 July 2025',
    portrait: mirmandPortrait,
    portraitCredit: 'Claudio Centonze, CC BY 4.0, via Wikimedia Commons (cropped)',
    bio: 'French senior official born in 1961, formerly prefect of Provence-Alpes-Côte d’Azur and secretary general of the French interior ministry. Appointed by Prince Albert II, he leads the Council of Government and answers to the Prince.',
    wiki: 'https://en.wikipedia.org/wiki/Christophe_Mirmand',
  },
  power: {
    holders: [
      { name: 'Sovereign Prince', role: 'Holds the executive', detail: 'Appoints the government, proposes laws and must sanction each one. In November 2025 he refused to take forward a National Council proposal to legalise abortion.' },
      { name: 'Minister of State', role: 'Leads the government', detail: 'Chairs the Council of Government, runs the police and speaks for the government before the National Council. Appointed by the Prince and often French.' },
      { name: 'Council of Government', role: 'Runs the ministries', detail: 'Councillor-ministers for the interior, finance, social affairs, public works and foreign relations work under the Minister of State.' },
      { name: 'National Council', role: 'Votes laws and budget', detail: 'Twenty-four members elected for five years. It can propose laws and amend bills, but only the government can turn a proposal into a bill.' },
      { name: 'Supreme Court', role: 'Guards the constitution', detail: 'Rules on constitutional rights and on challenges to government decisions.' },
    ],
    source: { name: 'Wikipedia, Politics of Monaco', url: 'https://en.wikipedia.org/wiki/Politics_of_Monaco' },
  },
  parliament: {
    name: 'National Council (Conseil National)',
    seats: 24,
    lastElection: '5 February 2023',
    nextElection: '2028',
    source: COUNCIL,
    parties: [
      { short: 'L’Union', spectrum: 1.5, name: 'L’Union (majority group)', seats: 20, color: '#8c3b2e', ideology: 'Monarchist, conservative and liberal', inGovernment: false },
      { short: 'EAM', spectrum: 1, name: 'En Avant Monaco', seats: 3, color: '#c98b3a', ideology: 'Breakaway minority group, formed 2026' },
      { short: 'Ind.', spectrum: 0.5, name: 'Independent', seats: 1, color: '#9a7f6a', ideology: 'Left the majority in December 2026' },
      { short: 'NIM', spectrum: -1, name: 'New Ideas for Monaco', seats: 0, color: '#4f6b7a', ideology: 'Centre-left and green; 10% in 2023' },
    ],
  },
  ideas: [
    { title: 'A majority coming apart', text: 'One list, the Monegasque National Union, took all 24 seats in 2023. Departures in 2026 have left its group with 20, ahead of the 2028 election.' },
    { title: 'Housing for citizens', text: 'With some of the dearest property in the world, state-built flats for Monegasques are a constant demand of the National Council.' },
    { title: 'No income tax', text: 'Residents have paid no personal income tax since 1869; French nationals are the main exception, taxed by France under a 1963 treaty.' },
    { title: 'Off the grey list', text: 'The Financial Action Task Force put Monaco on its money-laundering watch list in June 2024 and took it off on 30 October 2026 after a run of reforms.' },
    { title: 'Europe without joining', text: 'Talks on an association agreement with the European Union stopped in 2023, to protect rules that favour citizens in work and housing.' },
    { title: 'Faith and family law', text: 'Catholicism is the state religion. After the Prince blocked legal abortion in 2025, the government promised a civil union bill for early 2027.' },
  ],
  laws: [
    { topic: 'Same-sex marriage', status: 'banned', summary: 'Not allowed. A cohabitation contract has given limited rights since 2020, and the government has promised a civil union bill in early 2027.', confidence: 'official' },
    { topic: 'Abortion', status: 'restricted', since: '2009', summary: 'Legal only for danger to the woman’s life or health, serious foetal illness or rape. Women have not been punished since 2019. The Prince blocked full legalisation in November 2025.', confidence: 'official' },
    { topic: "Women's rights", status: 'legal', since: '1962', summary: 'Women vote and stand for the National Council on equal terms. Brigitte Boccone-Pagès became its first woman president in 2022.', confidence: 'estimate' },
    { topic: 'Gender self-identification', status: 'banned', summary: 'There is no procedure for changing legal gender.', confidence: 'estimate' },
    { topic: 'Assisted dying', status: 'banned', summary: 'Euthanasia and assisted suicide are illegal. A 2025 law sets rules for palliative and end-of-life care without allowing either.', confidence: 'official' },
    { topic: 'Drug possession', status: 'banned', summary: 'Possessing cannabis or other drugs is a crime, though minor cannabis cases often end with a warning.', confidence: 'estimate' },
    { topic: 'Face coverings', status: 'legal', summary: 'No general ban on face veils in public was found; identity checks can require the face to be shown. Not checked against the statute book.', confidence: 'estimate' },
    { topic: 'Citizenship', status: 'restricted', summary: 'Mainly by descent. Naturalisation needs 10 years of residence as an adult, giving up other nationalities and the Prince’s approval; a spouse may opt after 20 years of marriage.', confidence: 'official' },
    { topic: 'Family reunification', status: 'restricted', summary: 'Every resident needs a residence card, and relatives must show suitable housing and means of support.', confidence: 'estimate' },
    { topic: 'Death penalty', status: 'banned', since: '1962', summary: 'Abolished by the 1962 constitution. The last execution was in 1847.', confidence: 'official' },
  ],
  lawSources: [
    { name: 'Wikipedia: LGBTQ rights in Monaco', url: 'https://en.wikipedia.org/wiki/LGBTQ_rights_in_Monaco' },
    { name: 'Wikipedia: Abortion in Monaco', url: 'https://en.wikipedia.org/wiki/Abortion_in_Monaco' },
    { name: 'Monaco Tribune: abortion bill shelved (2025)', url: 'https://www.monaco-tribune.com/en/2025/12/abortion-in-monaco-government-shelves-bill-despite-opposition-from-the-national-council/' },
    { name: 'Monaco Life: exit from the FATF grey list', url: 'https://monacolife.net/monaco-exits-fatf-grey-list-the-reforms-and-sanctions-behind-the-breakthrough/' },
    { name: 'Monaco Life: end-of-life care law', url: 'https://monacolife.net/monaco-passes-first-ever-law-on-end-of-life-care/' },
    { name: 'Wikipedia: Cannabis in Monaco', url: 'https://en.wikipedia.org/wiki/Cannabis_in_Monaco' },
    { name: 'Wikipedia: Monégasque nationality law', url: 'https://en.wikipedia.org/wiki/Mon%C3%A9gasque_nationality_law' },
    { name: 'Wikipedia: Capital punishment in Monaco', url: 'https://en.wikipedia.org/wiki/Capital_punishment_in_Monaco' },
    { name: 'Monaco Life: 2027 budget and civil union pledge', url: 'https://monacolife.net/monaco-budget-2027-carlo-cashback-civil-union/' },
  ],
};
