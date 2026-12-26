import type { Politics, Source } from '../../types';
import hansAdamPortrait from './portraits/hans-adam.jpg';
import haasPortrait from './portraits/haas.jpg';

const ELECTION: Source = { name: 'Wikipedia, 2025 Liechtenstein general election', url: 'https://en.wikipedia.org/wiki/2025_Liechtenstein_general_election' };

export const politics: Politics = {
  system: 'Constitutional monarchy with direct democracy',
  systemDefinition:
    'A hereditary prince and the people share power. The prince can veto any law and dismiss the government; citizens can propose and vote on laws themselves, and even on ending the monarchy.',
  headOfState: {
    title: 'Prince',
    name: 'Hans-Adam II',
    since: '13 November 1989',
    portrait: hansAdamPortrait,
    portraitCredit: 'Roland Korner, attribution required, via Wikimedia Commons',
    bio: 'Born in 1945, he has headed the state since 1989. In 2004 he handed the daily duties to his son Alois, who acts as regent; Hans-Adam remains the formal head of state.',
    wiki: 'https://en.wikipedia.org/wiki/Hans-Adam_II,_Prince_of_Liechtenstein',
  },
  headOfGovernment: {
    title: 'Prime Minister',
    name: 'Brigitte Haas',
    party: 'VU (Patriotic Union)',
    since: '10 April 2025',
    portrait: haasPortrait,
    portraitCredit: 'Michael Zanghellini (Government of Liechtenstein), attribution required, via Wikimedia Commons',
    bio: 'Lawyer born in 1964 who ran the Chamber of Commerce and Industry before the 2025 election. She is the first woman to head the government, in coalition with the Progressive Citizens’ Party.',
    wiki: 'https://en.wikipedia.org/wiki/Brigitte_Haas',
  },
  power: {
    holders: [
      { name: 'Prince and regent', role: 'Can veto and dismiss', detail: 'No law takes effect without the signature of the prince or his regent, Hereditary Prince Alois. He can dissolve parliament, dismiss the government and issue emergency decrees.' },
      { name: 'Government', role: 'Runs the country', detail: 'A prime minister and four councillors, proposed by parliament and appointed by the prince. Both halves of the country must be represented.' },
      { name: 'Landtag', role: 'Makes the laws', detail: '25 members elected for four years by proportional vote. A party needs 8% of the vote to win seats.' },
      { name: 'The people', role: 'Vote on laws directly', detail: 'Citizens can force a referendum or propose laws and constitutional changes by collecting signatures.' },
      { name: 'Constitutional Court', role: 'Guards the constitution', detail: 'Rules on whether laws and government acts respect the constitution.' },
    ],
    source: { name: 'Wikipedia, Politics of Liechtenstein', url: 'https://en.wikipedia.org/wiki/Politics_of_Liechtenstein' },
  },
  parliament: {
    name: 'Landtag',
    seats: 25,
    lastElection: '9 February 2025',
    nextElection: '2029',
    source: ELECTION,
    parties: [
      { short: 'VU', spectrum: 0.6, name: 'Patriotic Union', seats: 10, color: '#a8322d', ideology: 'Conservative, centre to centre-right', inGovernment: true },
      { short: 'FBP', spectrum: 1.1, name: 'Progressive Citizens’ Party', seats: 7, color: '#2f5fa0', ideology: 'Conservative, centre-right', inGovernment: true },
      { short: 'DpL', spectrum: 2.4, name: 'Democrats for Liechtenstein', seats: 6, color: '#3f8fb5', ideology: 'National conservative, right-wing populist' },
      { short: 'FL', spectrum: -1.5, name: 'Free List', seats: 2, color: '#6f9a3a', ideology: 'Social democratic and green' },
    ],
  },
  ideas: [
    { title: 'The abortion veto', text: 'In September 2026 parliament voted 13 to 12 to allow abortion in the first twelve weeks. Alois refused to sign in October, so the ban stays; he offered smaller changes instead.' },
    { title: 'How much power for the prince', text: 'Voters widened the prince’s powers in 2003 and refused to curb his veto in 2012. The 2026 veto has reopened the argument.' },
    { title: 'Grand coalition', text: 'The two old parties, VU and FBP, govern together with 17 of 25 seats. In 2025 the FBP had its worst result and the DpL the best ever for a third party.' },
    { title: 'Clean finance', text: 'After a 2008 tax scandal the country dropped much of its banking secrecy and now swaps account data with other states.' },
    { title: 'Between Switzerland and the EU', text: 'It shares the franc and customs with Switzerland, yet unlike Switzerland belongs to the European Economic Area.' },
  ],
  laws: [
    { topic: 'Same-sex marriage', status: 'legal', since: '2025', summary: 'Marriage open to same-sex couples since 1 January 2025; full adoption rights since 2023.', confidence: 'official' },
    { topic: 'Abortion', status: 'restricted', since: '2015', summary: 'Allowed only for serious danger to the woman, after a sexual offence or if she was under age at conception. A time-limit law passed by parliament was vetoed in October 2026.', confidence: 'official' },
    { topic: "Women's rights", status: 'legal', since: '1984', summary: 'Women vote and stand for office since 1984, after three earlier refusals by male voters.', confidence: 'official' },
    { topic: 'Gender self-identification', status: 'restricted', summary: 'Legal gender can be changed without surgery, but a specialist’s diagnosis is needed.', confidence: 'official' },
    { topic: 'Assisted dying', status: 'banned', summary: 'Helping a suicide and killing on request are offences under the Criminal Code, which follows the Austrian model.', confidence: 'estimate' },
    { topic: 'Drug possession', status: 'banned', since: '1983', summary: 'Narcotics, cannabis included, are illegal for recreational use; hemp with more than 1% THC may not be grown or sold.', confidence: 'official' },
    { topic: 'Face coverings', status: 'legal', summary: 'No general ban on face veils was found.', confidence: 'estimate' },
    { topic: 'Citizenship', status: 'restricted', summary: 'Ordinary naturalisation needs 10 years and a vote of the residents of a commune, so most use longer routes by residence or marriage.', confidence: 'official' },
    { topic: 'Family reunification', status: 'restricted', summary: 'Residents from outside Europe may bring a spouse and children under 18 if they have means and housing and apply in advance with a language certificate.', confidence: 'official' },
    { topic: 'Death penalty', status: 'banned', since: '1989', summary: 'Abolished for murder in 1987 and for treason in 1989; the constitution forbids it. The last execution was in 1785.', confidence: 'official' },
  ],
  lawSources: [
    { name: 'Wikipedia: Abortion in Liechtenstein', url: 'https://en.wikipedia.org/wiki/Abortion_in_Liechtenstein' },
    { name: 'blue News: veto on abortion reform (21 October 2026)', url: 'https://www.bluewin.ch/en/news/international/crown-prince-alois-makes-good-on-his-threat-and-halts-abortion-reform-li.3643195' },
    { name: 'Wikipedia: LGBTQ rights in Liechtenstein', url: 'https://en.wikipedia.org/wiki/LGBTQ_rights_in_Liechtenstein' },
    { name: 'Government of Liechtenstein: third report on civil and political rights', url: 'https://www.llv.li/serviceportal2/amtsstellen/amt-fuer-auswaertige-angelegenheiten/menschenrechte-allgemein/dritter-laenderbericht-un-pakt-ii-en.pdf' },
    { name: 'Migration and Passport Office: family reunification', url: 'https://www.llv.li/serviceportal2/amtsstellen/auslaender-und-passamt/checkliste-familiennachzug-dritt_en.pdf' },
    { name: 'Wikipedia: Liechtensteiner nationality law', url: 'https://en.wikipedia.org/wiki/Liechtensteiner_nationality_law' },
    { name: 'Wikipedia: Cannabis in Liechtenstein', url: 'https://en.wikipedia.org/wiki/Cannabis_in_Liechtenstein' },
    { name: 'Wikipedia: Capital punishment in Liechtenstein', url: 'https://en.wikipedia.org/wiki/Capital_punishment_in_Liechtenstein' },
  ],
};
