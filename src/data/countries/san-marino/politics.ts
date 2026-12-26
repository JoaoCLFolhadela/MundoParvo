import type { Politics, Source } from '../../types';
import regentPortrait from './portraits/regent.jpg';
import beccariPortrait from './portraits/beccari.jpg';

const ELECTION: Source = { name: 'Wikipedia, 2024 San Marino general election', url: 'https://en.wikipedia.org/wiki/2024_San_Marino_general_election' };

export const politics: Politics = {
  system: 'Parliamentary republic with two heads of state',
  systemDefinition:
    'Parliament elects two Captains Regent who serve together as head of state for six months, and a cabinet called the Congress of State that runs the government. There is no prime minister.',
  headOfState: {
    title: 'Captains Regent',
    name: 'Gerardo Giovagnoli and William Casali',
    since: '1 October 2026',
    portrait: regentPortrait,
    portraitCredit: 'The Palazzo Pubblico at an investiture, their seat (no free photo of the pair). Nickel Chromo, public domain',
    bio: 'Giovagnoli (born 1976), an engineer from the Party of Socialists and Democrats, and Casali (born 1976), a Christian Democrat who once chaired San Marino RTV, took office together. Their term ends on 1 April 2027.',
    wiki: 'https://en.wikipedia.org/wiki/Captains_Regent',
  },
  headOfGovernment: {
    title: 'Secretary of State for Foreign Affairs',
    name: 'Luca Beccari',
    party: 'PDCS (Christian Democratic Party)',
    since: '8 January 2020',
    portrait: beccariPortrait,
    portraitCredit: 'Begni2020, CC BY-SA 4.0, via Wikimedia Commons',
    bio: 'An economics graduate born in 1974, he worked at the Central Bank before politics and was Captain Regent in 2014. His post is the closest thing the country has to a prime minister.',
    wiki: 'https://en.wikipedia.org/wiki/Luca_Beccari',
  },
  power: {
    holders: [
      { name: 'Great and General Council', role: 'Makes the laws', detail: 'Sixty members elected for up to five years. It also chooses the Captains Regent and the government.' },
      { name: 'Congress of State', role: 'Governs', detail: 'Ten Secretaries of State picked from the Council, each running a group of departments.' },
      { name: 'Captains Regent', role: 'Head the state', detail: 'Two people with equal power who preside over the Council and the cabinet without a vote there. Six months is all they get.' },
      { name: 'Secretary for Foreign Affairs', role: 'Leads in practice', detail: 'The most senior member of the cabinet and the country’s voice abroad.' },
      { name: 'Guarantors’ Panel', role: 'Guards the constitution', detail: 'Judges whether laws fit the constitution and settles disputes between state bodies.' },
    ],
    source: { name: 'Wikipedia, Congress of State and Captains Regent', url: 'https://en.wikipedia.org/wiki/Congress_of_State' },
  },
  parliament: {
    name: 'Great and General Council',
    seats: 60,
    lastElection: '9 June 2024',
    nextElection: '2029',
    source: ELECTION,
    parties: [
      { short: 'PDCS', name: 'Sammarinese Christian Democratic Party', seats: 22, color: '#3c66b2', ideology: 'Christian democratic, centre-right', spectrum: 1, inGovernment: true },
      { short: 'Libera–PS', name: 'Free San Marino and Socialist Party', seats: 10, color: '#c2453a', ideology: 'Democratic socialist, centre-left', spectrum: -1.3, inGovernment: true },
      { short: 'PSD', name: 'Party of Socialists and Democrats', seats: 8, color: '#d9657a', ideology: 'Social democratic, centre-left', spectrum: -1, inGovernment: true },
      { short: 'RF', name: 'Future Republic', seats: 8, color: '#2f8fb5', ideology: 'Liberal, centre', spectrum: 0, },
      { short: 'DML', name: 'Domani – Motus Liberi', seats: 5, color: '#2a3f7a', ideology: 'Conservative liberal, centre-right', spectrum: 1.5 },
      { short: 'AR', name: 'Reformist Alliance', seats: 4, color: '#5a9ad0', ideology: 'Centrist alliance', spectrum: 0.4, inGovernment: true },
      { short: 'RETE', name: 'RETE Movement', seats: 3, color: '#6b5a8a', ideology: 'Green and progressive, left-wing', spectrum: -2 },
    ],
  },
  ideas: [
    { title: 'A broad coalition', text: 'The Christian Democrats govern with Libera and the Socialist Party, the Socialists and Democrats and the Reformist Alliance, holding 44 of the 60 seats.' },
    { title: 'Closer to the European Union', text: 'San Marino negotiated an association agreement that would open the EU single market to it while it stays outside the Union.' },
    { title: 'Rebuilding the banks', text: 'After the banking troubles of the 2010s the state took on debt. Rating agencies raised their scores in 2025 and 2026 as it fell.' },
    { title: 'Citizenship without renouncing', text: 'In February 2026 parliament dropped the rule that new citizens must give up their old passport.' },
    { title: 'Rights by referendum', text: 'A 2021 referendum with 77% in favour ended one of Europe’s last total bans on abortion.' },
    { title: 'Neighbour of Italy', text: 'With open borders and thousands of Italians commuting in daily, tax, work and energy agreements with Rome are constant business.' },
  ],
  laws: [
    { topic: 'Same-sex marriage', status: 'restricted', since: '2018', summary: 'No same-sex marriage. Civil unions, open to any couple, have been available since 2019 under a law of 2018, with only some of the rights of marriage.', confidence: 'official' },
    { topic: 'Abortion', status: 'legal', since: '2022', summary: 'On request in the first 12 weeks, and later for a serious risk to health, after rape or incest or for certain conditions of the foetus. In force since September 2022.', confidence: 'official' },
    { topic: "Women's rights", status: 'legal', summary: 'Women share almost all political and social rights with men. A 1973 law opened every public post to them, and the first woman Captain Regent served in 1981.', confidence: 'official' },
    { topic: 'Gender self-identification', status: 'banned', summary: 'There is no general procedure to change legal gender on documents; the few exceptions often required surgery, according to the Equaldex database.', confidence: 'estimate' },
    { topic: 'Assisted dying', status: 'banned', since: '2026', summary: 'A law of November 2026 lets people refuse treatment in advance, but rules out euthanasia and assisted suicide.', confidence: 'official' },
    { topic: 'Drug possession', status: 'banned', summary: 'Drugs, cannabis included, remain illegal. The exact treatment of small amounts for personal use was not verified.', confidence: 'estimate' },
    { topic: 'Face coverings', status: 'legal', summary: 'No general ban on face veils was found. Checked against public reports only, not the statute book.', confidence: 'estimate' },
    { topic: 'Citizenship', status: 'restricted', since: '2026', summary: 'Mostly by descent. Naturalisation takes many years of residence, shorter for spouses. Since 2026 new citizens may keep their old nationality.', confidence: 'estimate' },
    { topic: 'Family reunification', status: 'restricted', summary: 'Foreign residents can have close family join them subject to permit, income and housing conditions.', confidence: 'estimate' },
    { topic: 'Death penalty', status: 'banned', since: '1865', summary: 'Abolished in 1848, briefly restored in 1853 and removed for good by the 1865 penal code. No execution since at least 1677.', confidence: 'official' },
  ],
  lawSources: [
    { name: 'Wikipedia: LGBTQ rights in San Marino', url: 'https://en.wikipedia.org/wiki/LGBTQ_rights_in_San_Marino' },
    { name: 'Wikipedia: Abortion in San Marino', url: 'https://en.wikipedia.org/wiki/Abortion_in_San_Marino' },
    { name: 'Wikipedia: Women in San Marino', url: 'https://en.wikipedia.org/wiki/Women_in_San_Marino' },
    { name: 'Equaldex: San Marino', url: 'https://www.equaldex.com/region/san-marino' },
    { name: 'Avvenire: end-of-life law, November 2026', url: 'https://www.avvenire.it/vita-e-cura/fine-vita-ora-san-marino-ha-la-sua-legge-che-non-prevede-il-suicidio-assistito-ma-non-lo-impedisce_116816' },
    { name: 'Milano Finanza: dual citizenship, February 2026', url: 'https://www.milanofinanza.it/news/san-marino-abolito-il-divieto-di-doppia-cittadinanza-202602191755082328' },
    { name: 'Wikipedia: San Marino nationality law', url: 'https://en.wikipedia.org/wiki/San_Marino_nationality_law' },
    { name: 'Wikipedia: Capital punishment in San Marino', url: 'https://en.wikipedia.org/wiki/Capital_punishment_in_San_Marino' },
  ],
};
