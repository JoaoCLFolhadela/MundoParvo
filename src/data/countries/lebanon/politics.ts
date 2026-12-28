import type { Politics } from '../../types';
// Portraits from Wikimedia Commons
import aoun from './portraits/aoun.jpg';
import salam from './portraits/salam.jpg';

export const politics: Politics = {
system: 'Parliamentary republic',
systemDefinition: 'Parliament elects the president, who names a prime minister after consulting its members. The government needs parliament’s confidence. Top offices and seats are shared among religious communities.',
headOfState: { title: 'President', name: 'Joseph Aoun', since: '9 January 2025', portrait: aoun, portraitCredit: 'Republic of Lebanon, CC BY 4.0', bio: 'Born in 1964 in Sin el-Fil, he joined the army in 1983 and commanded it from 2017 to 2025. Parliament elected him president after more than two years without one.', wiki: 'https://en.wikipedia.org/wiki/Joseph_Aoun' },
headOfGovernment: { title: 'Prime Minister', party: 'Independent', name: 'Nawaf Salam', since: '8 February 2025', portrait: salam, portraitCredit: 'Andrea Renault, CC BY 4.0', bio: 'Born in Beirut in 1953, he is a jurist and diplomat. He was Lebanon’s ambassador to the United Nations from 2007 to 2017, then a judge and president of the International Court of Justice.', wiki: 'https://en.wikipedia.org/wiki/Nawaf_Salam' },
power: { holders: [
{ name: 'President', role: 'Head of state', detail: 'By custom a Maronite Christian. Commands the armed forces in name and co-signs key decisions.' },
{ name: 'Council of Ministers', role: 'Runs the country', detail: 'Led by a Sunni prime minister and shared among the main communities.' },
{ name: 'Speaker of Parliament', role: 'Leads the assembly', detail: 'By custom a Shia Muslim. Nabih Berri has held the post since 1992.' },
{ name: 'Party leaders', role: 'Broker deals', detail: 'Leaders of community-based parties shape who gets office and what passes.' },
{ name: 'Hezbollah', role: 'Party and armed movement', detail: 'Sits in parliament and keeps its own forces. The government has moved to bring all arms under state control.' },
], source: { name: 'CIA World Factbook: Lebanon', url: 'https://www.cia.gov/the-world-factbook/countries/lebanon/' } },
parliament: { name: 'Chamber of Deputies', seats: 128, lastElection: 'May 2022', nextElection: 'Postponed to 2028',
source: { name: 'Wikipedia: 2022 Lebanese general election', url: 'https://en.wikipedia.org/wiki/2022_Lebanese_general_election' },
parties: [
{ short: 'Taq', spectrum: -1, name: 'Taqaddom', seats: 2, color: '#d9822b', ideology: 'Centre-left reform movement' },
{ short: 'PSP', spectrum: -1, name: 'Progressive Socialist Party', seats: 8, color: '#b23a2e', ideology: 'Social democratic in name; rooted in the Druze community', inGovernment: true },
{ short: 'Amal', spectrum: 0, name: 'Amal Movement', seats: 15, color: '#3a8f3a', ideology: 'Shia movement led by the speaker', inGovernment: true },
{ short: 'Marada', spectrum: 0, name: 'Marada Movement', seats: 2, color: '#6cae75', ideology: 'Christian party based in the north' },
{ short: 'Tashnag', spectrum: 0, name: 'Armenian Revolutionary Federation', seats: 3, color: '#e0902f', ideology: 'Main Armenian party', inGovernment: true },
{ short: 'Ind', spectrum: 0, name: 'Independents and small groups', seats: 41, color: '#9a9a8c', ideology: 'Mixed, including reform candidates and former Future Movement allies' },
{ short: 'IM', spectrum: 1, name: 'Independence Movement', seats: 2, color: '#5aa0d8', ideology: 'Opposed to Syrian and Hezbollah influence' },
{ short: 'FPM', spectrum: 1, name: 'Free Patriotic Movement', seats: 17, color: '#f28c28', ideology: 'Christian-based nationalist party' },
{ short: 'Hezb', spectrum: 1, name: 'Hezbollah', seats: 15, color: '#d9b80f', ideology: 'Shia Islamist party and armed movement', inGovernment: true },
{ short: 'Kataeb', spectrum: 2, name: 'Kataeb Party', seats: 4, color: '#2f6b3f', ideology: 'Christian-based, centre-right', inGovernment: true },
{ short: 'LF', spectrum: 2, name: 'Lebanese Forces', seats: 19, color: '#9b1c31', ideology: 'Christian-based, right; opposed to Hezbollah’s arms', inGovernment: true },
] },
ideas: [
{ title: 'Sharing power', text: 'Offices are split by religious community. Critics want a system beyond sect; others see the balance as a safeguard.' },
{ title: 'Arms and the state', text: 'Whether and how Hezbollah gives up its weapons is the sharpest dispute.' },
{ title: 'War in the south', text: 'Fighting between Israel and Hezbollah in 2024 and again in 2026 displaced more than a million people.' },
{ title: 'Bank losses', text: 'Savers lost access to their deposits after 2019, and who bears the losses is still contested.' },
{ title: 'Refugees', text: 'The return of Syrians is a major question since Syria’s change of government in 2024.' },
{ title: 'Delayed vote', text: 'In March 2026 parliament extended its own term by two years.' },
],
laws: [
{ topic: 'Same-sex marriage', status: 'banned', summary: 'Not recognised. The penal code still punishes relations “against nature”, though some courts have refused to apply it to gay people.', confidence: 'official' },
{ topic: 'Abortion', status: 'restricted', since: '1943', summary: 'A crime except to save the woman’s life.', confidence: 'official' },
{ topic: "Women's rights", status: 'restricted', summary: 'Equal before the constitution, with laws against domestic violence and harassment. Marriage, divorce and custody follow religious courts that often treat women unequally.', confidence: 'estimate' },
{ topic: 'Gender self-identification', status: 'restricted', summary: 'No self-declaration. Changing the recorded sex needs a court ruling.', confidence: 'estimate' },
{ topic: 'Assisted dying', status: 'banned', summary: 'Euthanasia and assisted suicide are crimes.', confidence: 'estimate' },
{ topic: 'Drug possession', status: 'banned', since: '1998', summary: 'Possession for own use is an offence; users can be offered treatment instead. Farming cannabis for medicine has been legal under licence since 2020.', confidence: 'estimate' },
{ topic: 'Face coverings', status: 'legal', summary: 'No national ban on face veils.', confidence: 'estimate' },
{ topic: 'Citizenship', status: 'restricted', since: '1925', summary: 'Passed on by the father. A Lebanese mother married to a foreigner generally cannot pass it to her children.', confidence: 'official' },
{ topic: 'Family reunification', status: 'restricted', summary: 'Residence for relatives depends on the sponsor’s permit and is at the authorities’ discretion.', confidence: 'estimate' },
{ topic: 'Death penalty', status: 'banned', since: '2026', summary: 'Abolished by parliament in August 2026 and replaced by life imprisonment. There had been no executions since 2004.', confidence: 'official' },
],
lawSources: [
{ name: 'Wikipedia: LGBTQ rights in Lebanon', url: 'https://en.wikipedia.org/wiki/LGBTQ_rights_in_Lebanon' },
{ name: 'Wikipedia: Abortion in Lebanon', url: 'https://en.wikipedia.org/wiki/Abortion_in_Lebanon' },
{ name: 'Wikipedia: Cannabis in Lebanon', url: 'https://en.wikipedia.org/wiki/Cannabis_in_Lebanon' },
{ name: 'Wikipedia: Lebanese nationality law', url: 'https://en.wikipedia.org/wiki/Lebanese_nationality_law' },
{ name: 'Death Penalty Information Center: Lebanon abolishes the death penalty', url: 'https://deathpenaltyinfo.org/lebanon-parliament-abolishes-death-penalty-after-22-year-long-unofficial-moratorium' },
],
};
