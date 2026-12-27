import type { Politics } from '../../types';
// Portraits from Wikimedia Commons
import charles from './portraits/charles.jpg';
import luxon from './portraits/luxon.jpg';

export const politics: Politics = {
system: 'Parliamentary constitutional monarchy',
systemDefinition: 'The King is head of state, represented by a Governor-General. The government is led by a Prime Minister who needs the support of the one-house Parliament. There is no single written constitution.',
headOfState: { title: 'King', name: 'Charles III', since: '8 September 2022', portrait: charles, portraitCredit: 'White House, Public domain', bio: 'Born in 1948, he became King on the death of Elizabeth II. He also reigns over the United Kingdom, Canada, Australia and other realms. In New Zealand the Governor-General, Dame Cindy Kiro, acts for him.', wiki: 'https://en.wikipedia.org/wiki/Charles_III' },
headOfGovernment: { title: 'Prime Minister', name: 'Christopher Luxon', party: 'National Party', since: '27 November 2023', portrait: luxon, portraitCredit: 'New Zealand National Party, CC BY-SA 4.0', bio: 'Born in Christchurch in 1970, he worked for Unilever and headed Air New Zealand before entering Parliament in 2020. Since the November 2026 election he has led a caretaker government while talks on a new one go on.', wiki: 'https://en.wikipedia.org/wiki/Christopher_Luxon' },
power: { holders: [
{ name: 'Prime Minister and Cabinet', role: 'Run the government', detail: 'They must keep the confidence of the House. Between an election and a new government they act only as caretakers.' },
{ name: 'House of Representatives', role: 'Makes the laws', detail: 'A single chamber with no upper house, so a majority can act quickly.' },
{ name: 'Governor-General', role: 'Acts for the King', detail: 'Appoints ministers and signs laws, almost always on ministers’ advice.' },
{ name: 'Courts', role: 'Apply the law', detail: 'The Supreme Court is the highest. Judges cannot strike down Acts of Parliament.' },
{ name: 'Reserve Bank', role: 'Sets interest rates', detail: 'Works independently towards an inflation target.' },
], source: { name: 'Constitution Act 1986', url: 'https://www.legislation.govt.nz/act/public/1986/0114/latest/DLM94204.html' } },
parliament: { name: 'House of Representatives', seats: 130, lastElection: '7 November 2026', nextElection: 'Due by late 2029',
source: { name: 'Wikipedia: 2026 New Zealand general election', url: 'https://en.wikipedia.org/wiki/2026_New_Zealand_general_election' },
parties: [
{ short: 'Green', spectrum: -2, name: 'Green Party', seats: 17, color: '#098137', ideology: 'Left: environment and social justice' },
{ short: 'TPM', spectrum: -2, name: 'Te Pāti Māori', seats: 5, color: '#8b0a1e', ideology: 'Left: Māori rights and self-rule' },
{ short: 'Lab', spectrum: -1, name: 'Labour Party', seats: 36, color: '#d82a20', ideology: 'Centre-left, led by Chris Hipkins' },
{ short: 'Opp', spectrum: 0, name: 'Opportunity Party', seats: 7, color: '#2ab7a9', ideology: 'Centre, led by Qiulae Wong; holds the balance' },
{ short: 'Nat', spectrum: 1, name: 'National Party', seats: 40, color: '#00529f', ideology: 'Centre-right', inGovernment: true },
{ short: 'NZF', spectrum: 1, name: 'New Zealand First', seats: 12, color: '#2b2b2b', ideology: 'Nationalist and populist, led by Winston Peters', inGovernment: true },
{ short: 'ACT', spectrum: 2, name: 'ACT New Zealand', seats: 13, color: '#e8c100', ideology: 'Right: free-market liberal', inGovernment: true },
] },
ideas: [
{ title: 'A hung Parliament', text: 'National, ACT and NZ First won 65 seats, one short of a majority. At 26 December 2026 they were still bargaining, mainly with Opportunity, and no government had been formed.' },
{ title: 'A second vote?', text: 'Election officials have prepared in case the talks fail and voters are called back.' },
{ title: 'Voting rules', text: 'Ten extra seats made this Parliament unusually large, which restarted the debate on reforming the voting system.' },
{ title: 'Treaty of Waitangi', text: 'The meaning of the 1840 treaty between Māori chiefs and the British Crown, and the Māori seats, remain hotly argued.' },
{ title: 'Cost of living', text: 'A weak economy, dear groceries and a supermarket trade dominated by two groups are lasting complaints.' },
{ title: 'Nuclear free', text: 'Keeping nuclear weapons and nuclear-powered ships out has been policy since the 1980s.' },
],
laws: [
{ topic: 'Same-sex marriage', status: 'legal', since: '2013', summary: 'Legal since August 2013, including joint adoption by married couples.', confidence: 'official' },
{ topic: 'Abortion', status: 'legal', since: '2020', summary: 'On request up to 20 weeks; later if a health practitioner finds it appropriate.', confidence: 'official' },
{ topic: "Women's rights", status: 'legal', since: '1893', summary: 'Women won the vote in 1893. The Human Rights Act bans sex discrimination and equal pay is required by law.', confidence: 'official' },
{ topic: 'Gender self-identification', status: 'legal', since: '2023', summary: 'People can change the sex on their birth certificate by declaration, without surgery or a court.', confidence: 'official' },
{ topic: 'Assisted dying', status: 'legal', since: '2021', summary: 'Allowed for adults with a terminal illness and about six months or less to live, after a 2020 referendum.', confidence: 'official' },
{ topic: 'Drug possession', status: 'restricted', summary: 'An offence, though police are told to prefer health help where that serves better. Voters narrowly rejected legal cannabis in 2020.', confidence: 'official' },
{ topic: 'Face coverings', status: 'legal', summary: 'No national ban on religious face veils.', confidence: 'estimate' },
{ topic: 'Citizenship', status: 'restricted', since: '2006', summary: 'Birth gives citizenship only if a parent is a citizen or may stay for good. Naturalisation usually takes five years of residence.', confidence: 'official' },
{ topic: 'Family reunification', status: 'restricted', summary: 'Partners and dependent children can join residents. Places for parents are limited.', confidence: 'estimate' },
{ topic: 'Death penalty', status: 'banned', since: '1989', summary: 'Abolished for murder in 1961 and for all crimes in 1989.', confidence: 'official' },
],
lawSources: [
{ name: 'New Zealand Legislation', url: 'https://www.legislation.govt.nz/' },
{ name: 'Wikipedia: Abortion in New Zealand', url: 'https://en.wikipedia.org/wiki/Abortion_in_New_Zealand' },
{ name: 'End of Life Choice Act 2019', url: 'https://www.legislation.govt.nz/act/public/2019/67/en/2021-10-28.pdf' },
{ name: 'Wikipedia: New Zealand nationality law', url: 'https://en.wikipedia.org/wiki/New_Zealand_nationality_law' },
{ name: 'Wikipedia: LGBTQ rights in New Zealand', url: 'https://en.wikipedia.org/wiki/LGBTQ_rights_in_New_Zealand' },
{ name: 'Wikipedia: Cannabis in New Zealand', url: 'https://en.wikipedia.org/wiki/Cannabis_in_New_Zealand' },
],
};
