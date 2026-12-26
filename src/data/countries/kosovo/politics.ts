import type { Politics, Source } from '../../types';
// Portraits from Wikimedia Commons
import presidentPortrait from './portraits/shiroka-pula.jpg';
import kurtiPortrait from './portraits/kurti.jpg';

const ELECTION: Source = {
  name: 'Wikipedia: 2026 Kosovan parliamentary election (7 June 2026)',
  url: 'https://en.wikipedia.org/wiki/2026_Kosovan_parliamentary_election',
};

export const politics: Politics = {
  system: 'Parliamentary republic',
  systemDefinition:
    'The 120-seat Assembly elects the president and approves the prime minister, who runs the government. Twenty seats are reserved for Serbs and other minority communities. Kosovo declared independence in 2008; Serbia and a number of other states, including five EU members, do not recognise it.',
  headOfState: {
    title: 'President',
    name: 'Justina Shiroka Pula',
    since: 'October 2026',
    portrait: presidentPortrait,
    portraitCredit: 'Arben Llapashtica, CC BY 4.0, via Wikimedia Commons',
    bio: 'Born in 1953 in Pristina, she is an economist who taught for decades at the University of Pristina. She was minister of energy and mining from 2008 to 2011, a PDK member of the Assembly, and in 2025 became the first woman to head the Academy of Sciences and Arts. The Assembly elected her in October 2026 with 81 votes.',
    wiki: 'https://en.wikipedia.org/wiki/Justina_Shiroka_Pula',
  },
  headOfGovernment: {
    title: 'Prime Minister',
    name: 'Albin Kurti',
    party: 'Vetëvendosje (LVV)',
    since: '22 March 2021',
    portrait: kurtiPortrait,
    portraitCredit: '© European Union 2026, via Wikimedia Commons (attribution)',
    bio: 'Born in 1975 in Pristina, he was a student protest leader in 1997 and a political prisoner in Serbia from 1999 to 2001. He then built the Vetëvendosje (Self-Determination) movement. He was prime minister briefly in 2020 and has led the government since 2021, most recently sworn in for a new cabinet in September 2026.',
    wiki: 'https://en.wikipedia.org/wiki/Albin_Kurti',
  },
  power: {
    holders: [
      { name: 'Prime Minister and government', role: 'Run the country', detail: 'Kurti’s cabinet was approved on 13 September 2026 with 62 of 120 votes: his own party and nine minority deputies.' },
      { name: 'The Assembly (Kuvendi)', role: 'Makes laws, elects the government and president', detail: '120 members elected for up to four years. Deadlocks led to early elections in December 2025 and June 2026.' },
      { name: 'The President', role: 'Head of state', detail: 'Elected by the Assembly for five years. Represents the country, commands the Security Force and can return laws once.' },
      { name: 'Constitutional Court', role: 'Settles the deadlocks', detail: 'Its rulings on deadlines and quorums have shaped the recent crises; in September 2026 it upheld the new government.' },
      { name: 'NATO, the EU and the United States', role: 'Outside weight', detail: 'KFOR troops guard security, the EU runs a rule-of-law mission and the talks with Serbia, and US backing carries great weight.' },
    ],
    source: { name: 'Constitution of the Republic of Kosovo (2008)', url: 'https://gzk.rks-gov.net' },
  },
  parliament: {
    name: 'Assembly of Kosovo (Kuvendi)',
    seats: 120,
    lastElection: '7 June 2026',
    nextElection: 'due 2030',
    source: ELECTION,
    parties: [
      { short: 'LVV', spectrum: -1, name: 'Vetëvendosje', seats: 53, color: '#c8202c', ideology: 'Centre-left, Albanian nationalist', inGovernment: true },
      { short: 'PDK', spectrum: 0.8, name: 'Democratic Party of Kosovo', seats: 22, color: '#1d5fa8', ideology: 'Centre-right, born of the liberation army' },
      { short: 'LDK', spectrum: 0.9, name: 'Democratic League of Kosovo', seats: 18, color: '#2a3f7a', ideology: 'Centre-right, Christian democratic' },
      { short: 'AAK', spectrum: 1.4, name: 'Alliance for the Future of Kosovo', seats: 7, color: '#e8a21f', ideology: 'Conservative' },
      { short: 'SL', spectrum: 2, name: 'Serb List', seats: 9, color: '#7c3a8c', ideology: 'Serb minority, close to Belgrade' },
      { short: 'KDTP', spectrum: 0.5, name: 'Turkish Democratic Party of Kosovo', seats: 2, color: '#a02a2a', ideology: 'Turkish minority' },
      { short: 'Others', spectrum: 0, name: 'Nine smaller community lists, one seat each', seats: 9, color: '#9a8a6a', ideology: 'Serb, Bosniak, Roma, Ashkali, Egyptian and Gorani lists' },
    ],
  },
  ideas: [
    { title: 'Recognition', text: 'Kosovo declared independence in 2008. Serbia and a number of states, including Spain, Greece, Slovakia, Romania and Cyprus in the EU, do not recognise it. It is not a member of the United Nations.' },
    { title: 'Talks with Serbia', text: 'The EU has hosted a dialogue since 2011. The status of the Serb-majority north and a promised association of Serb municipalities remain the hardest points.' },
    { title: 'Europe and NATO', text: 'Kosovo applied for EU membership in December 2022 and for the Council of Europe in 2022. Its citizens have had visa-free travel to the Schengen area since January 2024.' },
    { title: 'Deadlock and elections', text: 'No government could be formed for most of 2025, and a failure to elect a president forced another vote in June 2026. A deal between Vetëvendosje and the PDK elected the president in October.' },
    { title: 'War crimes court', text: 'In September 2026 the Kosovo Specialist Chambers in The Hague convicted former president Hashim Thaçi and three other liberation army leaders of war crimes. Appeals are possible, and many in Kosovo reject the verdict.' },
  ],
  laws: [
    { topic: 'Same-sex marriage', status: 'banned', summary: 'The family law defines marriage as between persons of different sexes, and in 2022 the Assembly rejected a civil code allowing partnerships. Some argue the constitution would permit it.', confidence: 'estimate' },
    { topic: 'Abortion', status: 'restricted', since: '2008', summary: 'Allowed on request up to 10 weeks of pregnancy; later only on medical and some other grounds.', confidence: 'estimate' },
    { topic: "Women's rights", status: 'legal', since: '2008', summary: 'The constitution guarantees equality, a gender equality law applies, and each sex gets at least 30% of places on electoral lists. Women’s employment remains very low.', confidence: 'estimate' },
    { topic: 'Gender self-identification', status: 'restricted', summary: 'No administrative procedure. A court recognised one trans man’s change of name and sex in 2019 without surgery, but others must go to court.', confidence: 'estimate' },
    { topic: 'Assisted dying', status: 'banned', summary: 'Euthanasia and helping suicide are offences under the criminal code.', confidence: 'estimate' },
    { topic: 'Drug possession', status: 'banned', summary: 'Possession for personal use is a criminal offence, punished by a fine or prison; first offenders are usually fined.', confidence: 'estimate' },
    { topic: 'Face coverings', status: 'legal', summary: 'No national ban on face coverings. Rules on headscarves in public schools have been disputed for years.', confidence: 'estimate' },
    { topic: 'Citizenship', status: 'restricted', since: '2008', summary: 'Naturalisation usually needs five years of residence. Dual citizenship is allowed; birth in Kosovo alone does not give it.', confidence: 'official' },
    { topic: 'Family reunification', status: 'restricted', summary: 'Foreigners with residence permits can bring close family, subject to housing, income and insurance conditions.', confidence: 'estimate' },
    { topic: 'Death penalty', status: 'banned', since: '2008', summary: 'The constitution forbids capital punishment.', confidence: 'official' },
  ],
  lawSources: [
    { name: 'Constitution of the Republic of Kosovo (2008)', url: 'https://gzk.rks-gov.net' },
    { name: 'Wikipedia: LGBT rights in Kosovo', url: 'https://en.wikipedia.org/wiki/LGBT_rights_in_Kosovo' },
    { name: 'Wikipedia: Abortion in Kosovo', url: 'https://en.wikipedia.org/wiki/Abortion_in_Kosovo' },
    { name: 'Wikipedia: Kosovan nationality law', url: 'https://en.wikipedia.org/wiki/Kosovan_nationality_law' },
    { name: 'Wikipedia: Cannabis in Kosovo', url: 'https://en.wikipedia.org/wiki/Cannabis_in_Kosovo' },
    { name: 'Wikipedia: 2026 Kosovan presidential election', url: 'https://en.wikipedia.org/wiki/2026_Kosovan_presidential_election' },
  ],
};
