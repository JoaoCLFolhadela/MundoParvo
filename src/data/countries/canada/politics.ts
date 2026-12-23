import type { Politics } from '../../types';
// Portraits from Wikimedia Commons
import charles from './portraits/charles.jpg';
import carney from './portraits/carney.jpg';

export const politics: Politics = {
system: 'Federal parliamentary monarchy',
systemDefinition: 'The King is head of state, represented in Canada by the Governor General. The Prime Minister governs for as long as the elected House of Commons supports the government. Senators are appointed. The ten provinces have their own legislatures with wide powers, including health, education and natural resources.',
headOfState: { title: 'King', name: 'Charles III', since: '8 September 2022', portrait: charles, portraitCredit: 'White House, Public domain', bio: 'Born in 1948, he was Prince of Wales for more than six decades before succeeding his mother, Elizabeth II. He is King of Canada as well as of the United Kingdom and other realms. In Canada his duties are carried out by Governor General Louise Arbour, a former Supreme Court judge sworn in on 8 June 2026.', wiki: 'https://en.wikipedia.org/wiki/Charles_III' },
headOfGovernment: { title: 'Prime Minister', name: 'Mark Carney', party: 'Liberal Party', since: '14 March 2025', portrait: carney, portraitCredit: 'Bryan Berlin, CC BY-SA 4.0', bio: 'Born in Fort Smith in the Northwest Territories in 1965, he is an economist who headed the Bank of Canada and then the Bank of England. He won the Liberal leadership in March 2025 and the election that April, entering Parliament for the first time.', wiki: 'https://en.wikipedia.org/wiki/Mark_Carney' },
power: { holders: [
{ name: 'Prime Minister and cabinet', role: 'Run the federal government', detail: 'With a majority in the Commons since April 2026, the government can usually pass its bills.' },
{ name: 'House of Commons', role: 'Elected lawmakers', detail: 'Can bring down the government. Party discipline is strong.' },
{ name: 'Provincial premiers', role: 'Govern health, schools and resources', detail: 'Quebec, Alberta and Ontario carry great weight in national politics.' },
{ name: 'Supreme Court', role: 'Guards the constitution', detail: 'Nine judges who can strike down laws under the Charter of Rights and Freedoms.' },
{ name: 'Senate', role: 'Reviews laws', detail: '105 appointed members who can amend bills but rarely block them.' },
{ name: 'Bank of Canada', role: 'Sets interest rates', detail: 'Independent in its day-to-day decisions.' },
], source: { name: 'Constitution Acts, 1867 to 1982 (Justice Laws)', url: 'https://laws-lois.justice.gc.ca/eng/const/' } },
parliament: { name: 'House of Commons', seats: 343, lastElection: '28 April 2025 (by-elections since, latest 7 December 2026)', nextElection: 'Due by October 2029',
source: { name: 'Wikipedia: 46th Canadian federal election, current seats, December 2026', url: 'https://en.wikipedia.org/wiki/46th_Canadian_federal_election' },
parties: [
{ short: 'Lib', spectrum: 0, name: 'Liberal Party', seats: 176, color: '#d71920', ideology: 'Centre: markets with social programmes; under Carney, more focus on growth and defence', inGovernment: true },
{ short: 'Con', spectrum: 2, name: 'Conservative Party', seats: 137, color: '#1a4782', ideology: 'Centre-right to right: lower taxes, resource development, tougher on crime. Leader: Pierre Poilievre' },
{ short: 'BQ', spectrum: -1, name: 'Bloc Québécois', seats: 21, color: '#33b2cc', ideology: 'Quebec sovereignty, social democracy. Leader: Yves-François Blanchet' },
{ short: 'NDP', spectrum: -2, name: 'New Democratic Party', seats: 7, color: '#f37021', ideology: 'Social democratic, close to labour unions. Leader: Avi Lewis' },
{ short: 'Green', spectrum: -2, name: 'Green Party', seats: 1, color: '#3d9b35', ideology: 'Environment and climate' },
{ short: 'Vacant', spectrum: 0, name: 'Vacant seat', seats: 1, color: '#9a7f6a', ideology: 'Parry Sound–Muskoka, awaiting a by-election' },
] },
ideas: [
{ title: 'Standing up to the United States', text: 'American tariffs and talk of annexation reshaped the 2025 election. The government wants to sell more to other countries and rely less on its neighbour.' },
{ title: 'A majority built between elections', text: 'The Liberals fell short in 2025, then reached a majority in April 2026 through by-elections and opposition members crossing the floor.' },
{ title: 'Quebec', text: 'The Parti Québécois, which wants independence, won the provincial election of October 2026 without a majority.' },
{ title: 'Alberta', text: 'In October 2026 Albertans voted clearly, about three to one, to stay in Canada.' },
{ title: 'Housing and cost of living', text: 'High house prices and rents are a leading concern, especially for the young.' },
{ title: 'Immigration', text: 'After very fast growth, the government has cut temporary residents and the population has dipped.' },
{ title: 'Big projects and defence', text: 'Pipelines, mines, ports and a much larger military budget are central to the government’s plans.' },
],
laws: [
{ topic: 'Same-sex marriage', status: 'legal', since: '2005', summary: 'Legal nationwide under the Civil Marriage Act.', confidence: 'official' },
{ topic: 'Abortion', status: 'legal', since: '1988', summary: 'No criminal law limits it since the Supreme Court’s Morgentaler ruling. It is a health service, but access varies between provinces and rural areas.', confidence: 'official' },
{ topic: "Women's rights", status: 'legal', since: '1982', summary: 'The Charter of Rights and Freedoms guarantees equality of men and women, and human rights laws ban discrimination.', confidence: 'official' },
{ topic: 'Gender self-identification', status: 'legal', since: '2017', summary: 'Gender identity is protected by federal law, and passports may show F, M or X. Provinces set rules for birth certificates, and Alberta has restricted some care and school practices for minors.', confidence: 'official' },
{ topic: 'Assisted dying', status: 'legal', since: '2016', summary: 'Medical assistance in dying is legal for adults with a serious, incurable condition. Mental illness alone is excluded; a bill before Parliament in December 2026 would keep it so and allow requests in advance.', confidence: 'official' },
{ topic: 'Drug possession', status: 'restricted', since: '2018', summary: 'Cannabis has been legal for adults since 2018. Possessing other illegal drugs is a federal offence; British Columbia’s trial of decriminalisation ended in January 2026.', confidence: 'official' },
{ topic: 'Face coverings', status: 'restricted', since: '2019', summary: 'No national ban. In Quebec, public services must be given and received with the face uncovered in many cases, and some public employees may not wear religious symbols; the Supreme Court largely upheld that law in November 2026.', confidence: 'official' },
{ topic: 'Citizenship', status: 'legal', summary: 'Anyone born in the country is a citizen, with rare exceptions. Permanent residents may apply after 3 years of presence in the last 5. A December 2025 law widened citizenship by descent.', confidence: 'official' },
{ topic: 'Family reunification', status: 'restricted', summary: 'Citizens and permanent residents may sponsor partners and dependent children. New applications to sponsor parents and grandparents were paused in July 2026.', confidence: 'official' },
{ topic: 'Death penalty', status: 'banned', since: '1976', summary: 'Abolished for ordinary crimes in 1976 and for military offences in 1998. The last executions were in 1962.', confidence: 'official' },
],
lawSources: [
{ name: 'Health Canada: medical assistance in dying, legislation', url: 'https://www.canada.ca/en/health-canada/services/health-services-benefits/medical-assistance-dying/legislation-canada.html' },
{ name: 'Al Jazeera: Supreme Court ruling on Quebec’s religious symbols law', url: 'https://www.aljazeera.com/news/2026/11/27/canadas-top-court-largely-upholds-quebecs-religious-symbols-ban' },
{ name: 'Immigration, Refugees and Citizenship Canada: Parents and Grandparents Program', url: 'https://www.canada.ca/en/immigration-refugees-citizenship/news/notices/responsibly-manage-parent-grandparent-program.html' },
{ name: 'Wikipedia: Same-sex marriage in Canada', url: 'https://en.wikipedia.org/wiki/Same-sex_marriage_in_Canada' },
{ name: 'Wikipedia: Abortion in Canada', url: 'https://en.wikipedia.org/wiki/Abortion_in_Canada' },
{ name: 'Wikipedia: Transgender rights in Canada', url: 'https://en.wikipedia.org/wiki/Transgender_rights_in_Canada' },
{ name: 'Wikipedia: Cannabis in Canada', url: 'https://en.wikipedia.org/wiki/Cannabis_in_Canada' },
{ name: 'Wikipedia: Canadian nationality law', url: 'https://en.wikipedia.org/wiki/Canadian_nationality_law' },
{ name: 'Wikipedia: Capital punishment in Canada', url: 'https://en.wikipedia.org/wiki/Capital_punishment_in_Canada' },
],
};
