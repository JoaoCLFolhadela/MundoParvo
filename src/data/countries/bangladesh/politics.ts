import type { Politics } from '../../types';
// Portraits from Wikimedia Commons
import rahman from './portraits/rahman.jpg';
import alamgir from './portraits/alamgir.jpg';

export const politics: Politics = {
system: 'Parliamentary republic',
systemDefinition: 'Parliament chooses the President, whose role is mostly ceremonial. The Prime Minister, who must command a majority in the single-house Parliament, runs the government.',
headOfState: { title: 'President', name: 'Mirza Fakhrul Islam Alamgir', since: '21 August 2026', portrait: alamgir, portraitCredit: 'Press Information Department, Public domain', bio: 'Born in Thakurgaon in 1948, he taught economics before entering politics. He was long the secretary general of the Bangladesh Nationalist Party and became Minister of Local Government in February 2026. Parliament elected him president in August 2026.', wiki: 'https://en.wikipedia.org/wiki/Mirza_Fakhrul_Islam_Alamgir' },
headOfGovernment: { title: 'Prime Minister', party: 'Bangladesh Nationalist Party', name: 'Tarique Rahman', since: '17 February 2026', portrait: rahman, portraitCredit: 'Press Information Department, Public domain', bio: 'Born in Dhaka in 1968, he is the son of President Ziaur Rahman and Prime Minister Khaleda Zia. After years of exile in London he returned in December 2025, took over the party and led it to a large election win.', wiki: 'https://en.wikipedia.org/wiki/Tarique_Rahman' },
power: { holders: [
{ name: 'Prime Minister', role: 'Runs the government', detail: 'Leads the cabinet and the majority party; holds most real power.' },
{ name: 'Parliament', role: 'Makes the laws', detail: 'Members have usually been bound to vote with their party.' },
{ name: 'President', role: 'Head of state', detail: 'Mostly ceremonial; acts largely on the Prime Minister’s advice.' },
{ name: 'Supreme Court', role: 'Interprets the constitution', detail: 'Can strike down laws and constitutional amendments.' },
{ name: 'Army', role: 'A weighty institution', detail: 'It has ruled in the past and played a key part in the change of power in 2024.' },
], source: { name: 'Constitution of the People’s Republic of Bangladesh', url: 'http://bdlaws.minlaw.gov.bd/act-367.html' } },
parliament: { name: 'Jatiya Sangsad', seats: 350, lastElection: 'February 2026', nextElection: 'Due by 2031',
source: { name: 'Wikipedia: Jatiya Sangsad', url: 'https://en.wikipedia.org/wiki/Jatiya_Sangsad' },
parties: [
{ short: 'GSA', spectrum: -2, name: 'Ganosanhati Andolan', seats: 1, color: '#c0392b', ideology: 'Left-wing democratic movement', inGovernment: true },
{ short: 'GOP', spectrum: -1, name: 'Gono Odhikar Parishad', seats: 1, color: '#d9822b', ideology: 'Born of student protests', inGovernment: true },
{ short: 'NCP', spectrum: 0, name: 'National Citizen Party', seats: 8, color: '#7a3fa0', ideology: 'Centrist party of the 2024 student uprising' },
{ short: 'Ind', spectrum: 0, name: 'Independents', seats: 10, color: '#9a9a9a', ideology: 'No party; most support the government' },
{ short: 'BNP', spectrum: 1, name: 'Bangladesh Nationalist Party', seats: 246, color: '#1f7a4d', ideology: 'Centre-right nationalist', inGovernment: true },
{ short: 'BJP', spectrum: 1, name: 'Bangladesh Jatiya Party', seats: 1, color: '#2e86c1', ideology: 'Centre-right, allied with the BNP', inGovernment: true },
{ short: 'Jamaat', spectrum: 2, name: 'Bangladesh Jamaat-e-Islami', seats: 75, color: '#0b4f3a', ideology: 'Islamist, main opposition' },
{ short: 'BKM', spectrum: 3, name: 'Bangladesh Khelafat Majlis', seats: 3, color: '#6b4a2a', ideology: 'Religious conservative' },
{ short: 'JGP', spectrum: 2, name: 'Jatiya Ganotantrik Party', seats: 1, color: '#34495e', ideology: 'Nationalist, in the opposition alliance' },
{ short: 'IAB', spectrum: 3, name: 'Islami Andolan Bangladesh', seats: 1, color: '#c9a400', ideology: 'Islamist' },
{ short: 'KM', spectrum: 3, name: 'Khelafat Majlis', seats: 1, color: '#2a9d8f', ideology: 'Islamist' },
{ short: 'Vacant', spectrum: 0, name: 'Vacant seats', seats: 2, color: '#d8cdb0', ideology: 'Not filled' },
] },
ideas: [
{ title: 'After the uprising', text: 'Student-led protests in 2024 ended Sheikh Hasina’s long rule. An interim government under Muhammad Yunus led the country to the 2026 election.' },
{ title: 'Constitutional reform', text: 'How far to carry out the July Charter of reforms is a central argument.' },
{ title: 'The banned party', text: 'The Awami League, which ruled until 2024, was barred from the 2026 election.' },
{ title: 'Prices and jobs', text: 'High inflation and scarce good jobs for graduates press the government.' },
{ title: 'India', text: 'Relations with the large neighbour are tense over Hasina’s refuge there, borders and water.' },
{ title: 'The Rohingya', text: 'More than a million refugees remain, with no safe return to Myanmar in sight.' },
],
laws: [
{ topic: 'Same-sex marriage', status: 'banned', summary: 'Not recognised. Sex between men is a crime under a colonial-era law, though rarely prosecuted.', confidence: 'official' },
{ topic: 'Abortion', status: 'restricted', since: '1860', summary: 'Legal only to save the woman’s life. Early menstrual regulation is offered by health services.', confidence: 'official' },
{ topic: "Women's rights", status: 'restricted', summary: 'The constitution grants equality in public life, but family and inheritance follow religious law. Marriage age is 18 for women, with exceptions, and child marriage is common.', confidence: 'official' },
{ topic: 'Gender self-identification', status: 'restricted', since: '2013', summary: 'Hijras are recognised as a third gender, but there is no procedure to change a gender marker.', confidence: 'official' },
{ topic: 'Assisted dying', status: 'banned', summary: 'Euthanasia and helping suicide are crimes.', confidence: 'estimate' },
{ topic: 'Drug possession', status: 'banned', since: '2018', summary: 'A crime under the Narcotics Control Act, with heavy penalties that reach death for large amounts.', confidence: 'official' },
{ topic: 'Face coverings', status: 'legal', summary: 'No national ban on face veils.', confidence: 'estimate' },
{ topic: 'Citizenship', status: 'restricted', summary: 'Passed on mainly by a citizen parent, not by birth on the soil. Naturalisation takes five years and knowledge of Bengali.', confidence: 'official' },
{ topic: 'Family reunification', status: 'restricted', summary: 'Foreign spouses and children may get visas, but no general right to settle was found.', confidence: 'estimate' },
{ topic: 'Death penalty', status: 'legal', summary: 'Used for murder, terrorism, rape and drug trafficking, among other crimes.', confidence: 'official' },
],
lawSources: [
{ name: 'UK Home Office: sexual orientation and gender identity, Bangladesh', url: 'https://assets.publishing.service.gov.uk/media/69f0817108ecdb5c6f34b05d/BGD_CPIN_Sexual_orientation_and_gender_identity_and_expression__1_.pdf' },
{ name: 'Center for Reproductive Rights: abortion laws', url: 'https://reproductiverights.org/maps/abortion-laws-by-country/bangladesh/' },
{ name: 'UK Home Office: women and gender-based violence, Bangladesh', url: 'https://www.gov.uk/government/publications/bangladesh-country-policy-and-information-notes/country-policy-and-information-note-women-fearing-gender-based-violence-bangladesh-december-2026-accessible' },
{ name: 'Wikipedia: Bangladeshi nationality law', url: 'https://en.wikipedia.org/wiki/Bangladeshi_nationality_law' },
{ name: 'Oxford Death Penalty Research Unit: Bangladesh', url: 'https://www.law.ox.ac.uk/sites/default/files/2026-09/Bangladesh%20Country%20Report%20DPRU.pdf' },
],
};
