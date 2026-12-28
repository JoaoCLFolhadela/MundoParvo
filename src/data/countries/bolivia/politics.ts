import type { Politics, Leader } from '../../types';
// Portrait from Wikimedia Commons
import paz from './portraits/paz.jpg';

const PAZ: Omit<Leader, 'title'> = { name: 'Rodrigo Paz', since: '8 November 2025', portrait: paz, portraitCredit: 'Lula Oficial, CC BY-SA 4.0', bio: 'Born in Spain in 1967, the son of former president Jaime Paz Zamora, he was a deputy, mayor of Tarija and senator. In October 2025 he won the presidential runoff.', wiki: 'https://en.wikipedia.org/wiki/Rodrigo_Paz' };

export const politics: Politics = { system: 'Unitary presidential republic', systemDefinition: 'The President is elected by the people and heads both state and government. The Plurinational Legislative Assembly has two houses, the Chamber of Deputies and the Senate. Nine departments elect their own governors.', headOfState: { title: 'President', ...PAZ }, headOfGovernment: { title: 'President', party: 'Christian Democratic Party', ...PAZ }, power: { holders: [
{ name: 'President', role: 'Heads state and government', detail: 'Appoints ministers and can rule on much by decree. Rodrigo Paz took office in November 2025.' },
{ name: 'Vice President', role: 'Chairs the Assembly', detail: 'Edmand Lara broke with the President soon after taking office and now criticises him openly.' },
{ name: 'Legislative Assembly', role: 'Makes the laws', detail: 'No party has a majority alone, so the government needs shifting allies.' },
{ name: 'Constitutional Court', role: 'Guards the constitution', detail: 'Its rulings have decided who may run for president.' },
{ name: 'Unions and social movements', role: 'Power in the street', detail: 'Road blockades and marches can force a government to back down.' },
], source: { name: 'Constitution of Bolivia (2009)', url: 'https://www.constituteproject.org/constitution/Bolivia_2009' } }, parliament: { name: 'Chamber of Deputies', seats: 130, lastElection: 'August 2025', nextElection: '2030', source: { name: 'Wikipedia: Chamber of Deputies (Bolivia)', url: 'https://en.wikipedia.org/wiki/Chamber_of_Deputies_(Bolivia)' }, parties: [
{ short: 'MAS', spectrum: -2, name: 'Movement for Socialism', seats: 2, color: '#143a83', ideology: 'Left: ruled for most of 2006–2025' },
{ short: 'AP', spectrum: -1, name: 'Popular Alliance', seats: 8, color: '#2f8f5b', ideology: 'Left, split from the Movement for Socialism' },
{ short: 'BIA', spectrum: 0, name: 'BIA-Yuqui Indigenous Council', seats: 1, color: '#ef84ae', ideology: 'Reserved Indigenous seat' },
{ short: 'PDC', spectrum: 0, name: 'Christian Democratic Party', seats: 49, color: '#1f8a8a', ideology: 'Centre to centre-right: the President’s ticket', inGovernment: true },
{ short: 'Unidad', spectrum: 1, name: 'Unity Alliance', seats: 26, color: '#e0a020', ideology: 'Centre-right, business-friendly' },
{ short: 'Súmate', spectrum: 1, name: 'Autonomy for Bolivia – Súmate', seats: 5, color: '#511865', ideology: 'Centre-right, led by Manfred Reyes Villa' },
{ short: 'Libre', spectrum: 2, name: 'Liberty and Democracy', seats: 39, color: '#d7281f', ideology: 'Right: free-market, led by Jorge Quiroga' },
] }, ideas: [
{ title: 'End of an era', text: 'The 2025 elections ended almost two decades of rule by the Movement for Socialism.' },
{ title: 'Economic crisis', text: 'Shortages of dollars and fuel, and fast-rising prices, dominate politics.' },
{ title: 'Fuel subsidies', text: 'Cheap fuel drained public money; cutting the subsidy sparked protests.' },
{ title: 'A split at the top', text: 'The President and Vice President have fallen out.' },
{ title: 'Lithium', text: 'How to mine the salt flats, with whom, and who gains is fiercely argued.' },
{ title: 'Coca', text: 'The leaf is legal and traditional, but some feeds the cocaine trade.' },
{ title: 'East and highlands', text: 'Santa Cruz, the economic engine, often pulls against La Paz.' },
], laws: [
{ topic: 'Same-sex marriage', status: 'restricted', since: '2023', summary: 'Marriage is between a man and a woman under the constitution, but same-sex couples can register a civil union.', confidence: 'official' },
{ topic: 'Abortion', status: 'restricted', since: '1973', summary: 'A crime except after rape or incest, or to protect the woman’s life or health.', confidence: 'official' },
{ topic: 'Women\'s rights', status: 'legal', since: '2009', summary: 'The constitution guarantees equality and gender parity in elections. A 2013 law targets violence against women.', confidence: 'official' },
{ topic: 'Gender self-identification', status: 'restricted', since: '2016', summary: 'Adults may change name and sex on documents without surgery, after a psychological test. A court ruling limits some effects.', confidence: 'official' },
{ topic: 'Assisted dying', status: 'banned', summary: 'Helping someone die is a crime, though mercy motives can lighten the sentence.', confidence: 'estimate' },
{ topic: 'Drug possession', status: 'restricted', since: '1988', summary: 'Possession is illegal. Amounts for immediate personal use lead to treatment rather than prison.', confidence: 'official' },
{ topic: 'Face coverings', status: 'legal', summary: 'No national ban on religious face veils.', confidence: 'estimate' },
{ topic: 'Citizenship', status: 'legal', since: '2009', summary: 'Anyone born in Bolivia is a citizen, except children of foreign officials. Naturalisation usually takes three years of residence.', confidence: 'official' },
{ topic: 'Family reunification', status: 'legal', since: '2013', summary: 'The 2013 migration law lets residents be joined by close family.', confidence: 'estimate' },
{ topic: 'Death penalty', status: 'banned', since: '2009', summary: 'Abolished for all crimes; the constitution forbids it.', confidence: 'official' },
], lawSources: [
{ name: 'Constitution of Bolivia (2009)', url: 'https://www.constituteproject.org/constitution/Bolivia_2009' },
{ name: 'Wikipedia: LGBT rights in Bolivia', url: 'https://en.wikipedia.org/wiki/LGBT_rights_in_Bolivia' },
{ name: 'Wikipedia: Abortion in Bolivia', url: 'https://en.wikipedia.org/wiki/Abortion_in_Bolivia' },
{ name: 'Wikipedia: Capital punishment in Bolivia', url: 'https://en.wikipedia.org/wiki/Capital_punishment_in_Bolivia' },
{ name: 'Wikipedia: Cannabis in Bolivia', url: 'https://en.wikipedia.org/wiki/Cannabis_in_Bolivia' },
{ name: 'Wikipedia: Bolivian nationality law', url: 'https://en.wikipedia.org/wiki/Bolivian_nationality_law' },
] };
