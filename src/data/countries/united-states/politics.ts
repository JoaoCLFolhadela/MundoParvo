import type { Politics } from '../../types';
// Portrait from Wikimedia Commons
import trump from './portraits/trump.jpg';

const trumpBio = 'Born in New York City in 1946, he ran his family’s property business and hosted the television show The Apprentice before entering politics. He was President from 2017 to 2021, lost in 2020 and won again in 2024.';

export const politics: Politics = { system: 'Federal presidential republic', systemDefinition: 'The President is both head of state and head of government and is chosen for four years through the Electoral College. Congress (the House and the Senate) makes federal law, and federal courts can strike laws down. Each of the 50 states has its own government with wide powers of its own.', headOfState: { title: 'President', name: 'Donald Trump', since: '20 January 2025', portrait: trump, portraitCredit: 'Daniel Torok (White House), Public domain, via Wikimedia Commons', bio: trumpBio, wiki: 'https://en.wikipedia.org/wiki/Donald_Trump' }, headOfGovernment: { title: 'President (head of government)', name: 'Donald Trump', party: 'Republican Party', since: '20 January 2025', portrait: trump, portraitCredit: 'Daniel Torok (White House), Public domain, via Wikimedia Commons', bio: 'The United States has no prime minister: the President runs the federal government and names the cabinet, which the Senate confirms. JD Vance is Vice President.', wiki: 'https://en.wikipedia.org/wiki/Second_presidency_of_Donald_Trump' }, power: { holders: [
{ name: 'President', role: 'Runs the federal government', detail: 'Commands the armed forces, signs or vetoes laws and issues executive orders, which courts can block.' },
{ name: 'Congress', role: 'Writes laws and holds the purse', detail: 'The Senate also confirms judges and ministers and approves treaties. Republicans run both houses until 3 January 2027, when Democrats take them over.' },
{ name: 'Supreme Court', role: 'Has the last word on the Constitution', detail: 'Nine justices appointed for life. Six were appointed by Republican presidents and three by Democrats.' },
{ name: 'State governments', role: 'Govern daily life', detail: 'Governors and state legislatures set most criminal, family, school and election law.' },
{ name: 'Federal Reserve', role: 'Sets interest rates', detail: 'An independent central bank, chaired since 2026 by Kevin Warsh.' },
{ name: 'Donors and interest groups', role: 'Shape campaigns and bills', detail: 'Campaigns are very expensive; political committees and lobbyists have much weight.' },
], source: { name: 'Constitution of the United States (National Archives)', url: 'https://www.archives.gov/founding-docs/constitution-transcript' } }, parliament: { name: 'House of Representatives', seats: 435, lastElection: '5 November 2024 (a new House was elected on 3 November 2026)', nextElection: 'The new House sits from 3 January 2027', source: { name: 'Wikipedia: 119th United States Congress, party summary, 21 December 2026', url: 'https://en.wikipedia.org/wiki/119th_United_States_Congress' }, parties: [
{ short: 'Rep', spectrum: 2, name: 'Republican Party', seats: 217, color: '#c4413a', ideology: 'Conservative and nationalist: lower taxes, tight borders, tariffs', inGovernment: true },
{ short: 'Dem', spectrum: -1, name: 'Democratic Party', seats: 213, color: '#2a62a8', ideology: 'Centre to centre-left: health care, labour and civil rights' },
{ short: 'Ind', spectrum: 1, name: 'Independent', seats: 1, color: '#8a8f98', ideology: 'A member who left the Republican Party in 2026 but sits with its caucus' },
{ short: 'Vacant', spectrum: 0, name: 'Vacant seats', seats: 4, color: '#9a7f6a', ideology: 'Left empty until the new Congress' },
] }, ideas: [
{ title: 'A Democratic wave', text: 'In November 2026 the Democrats won back both houses: 260 of 435 seats in the House and a majority in the Senate. The new Congress meets on 3 January 2027.' },
{ title: 'Prices and tariffs', text: 'The cost of living led the campaign. Tariffs on imports have been raised sharply, and the Federal Reserve lifted rates again in December 2026.' },
{ title: 'Immigration', text: 'Mass deportations and tighter borders are central to the government’s programme and fiercely contested.' },
{ title: 'Limits of presidential power', text: 'Courts, Congress and states dispute how far executive orders can reach; in June 2026 the Supreme Court blocked an order limiting birthright citizenship.' },
{ title: 'Debt and deficits', text: 'The federal government spent $2 trillion more than it raised in the year to September 2026, and debt is above the size of the economy.' },
{ title: 'Two-party system', text: 'First-past-the-post elections leave little room for third parties, so the main fights happen inside the two parties and in primaries.' },
], laws: [
{ topic: 'Same-sex marriage', status: 'legal', since: '2015', summary: 'Legal in every state since the Supreme Court’s Obergefell ruling; a 2022 federal law also requires marriages to be recognised.', confidence: 'official' },
{ topic: 'Abortion', status: 'restricted', since: '2022', summary: 'Since the Supreme Court ended the national right in 2022, each state decides. About a dozen ban it at almost all stages; others allow it until viability or later.', confidence: 'official' },
{ topic: "Women's rights", status: 'legal', since: '1964', summary: 'Sex discrimination at work and in schooling is banned by federal law. The Equal Rights Amendment has not been accepted into the Constitution.', confidence: 'official' },
{ topic: 'Gender self-identification', status: 'restricted', since: '2025', summary: 'Federal documents such as passports now record sex at birth. Rules for birth certificates and driving licences differ by state: some allow self-identification, some allow no change.', confidence: 'official' },
{ topic: 'Assisted dying', status: 'restricted', summary: 'Medical aid in dying for terminally ill adults is allowed in 13 states and Washington, D.C., including Montana by court ruling; elsewhere it is illegal. Euthanasia is banned everywhere.', confidence: 'official' },
{ topic: 'Drug possession', status: 'restricted', since: '1970', summary: 'Federal law bans most drugs, including recreational cannabis. About half the states have legalised recreational cannabis; medical cannabis under state licence was moved to a lower federal class in April 2026.', confidence: 'official' },
{ topic: 'Face coverings', status: 'legal', summary: 'No national ban; religious veils are protected. Some states and cities have old or new laws against masks worn to hide identity.', confidence: 'official' },
{ topic: 'Citizenship', status: 'legal', since: '1868', summary: 'Nearly everyone born in the country is a citizen (14th Amendment), upheld by the Supreme Court in June 2026. New orders of August 2026 deny it to some narrow groups. Naturalisation usually needs 5 years as a permanent resident.', confidence: 'official' },
{ topic: 'Family reunification', status: 'restricted', since: '1965', summary: 'Citizens may sponsor spouses, children, parents and siblings, and permanent residents spouses and unmarried children. Yearly caps mean waits of many years for some, and travel bans affect a number of countries.', confidence: 'official' },
{ topic: 'Death penalty', status: 'legal', since: '1976', summary: 'Allowed by federal and military law and in 27 states, some of which have paused executions. The army carried out its first execution in 65 years in December 2026.', confidence: 'official' },
], lawSources: [
{ name: 'Wikipedia: Same-sex marriage in the United States', url: 'https://en.wikipedia.org/wiki/Same-sex_marriage_in_the_United_States' },
{ name: 'Wikipedia: Abortion law in the United States by state', url: 'https://en.wikipedia.org/wiki/Abortion_law_in_the_United_States_by_state' },
{ name: 'Wikipedia: Transgender rights in the United States', url: 'https://en.wikipedia.org/wiki/Transgender_rights_in_the_United_States' },
{ name: 'Wikipedia: Assisted suicide in the United States', url: 'https://en.wikipedia.org/wiki/Assisted_suicide_in_the_United_States' },
{ name: 'Wikipedia: Cannabis in the United States', url: 'https://en.wikipedia.org/wiki/Cannabis_in_the_United_States' },
{ name: 'Wikipedia: Anti-mask law', url: 'https://en.wikipedia.org/wiki/Anti-mask_law' },
{ name: 'Wikipedia: Birthright citizenship in the United States', url: 'https://en.wikipedia.org/wiki/Birthright_citizenship_in_the_United_States' },
{ name: 'Wikipedia: Capital punishment in the United States', url: 'https://en.wikipedia.org/wiki/Capital_punishment_in_the_United_States' },
] };
