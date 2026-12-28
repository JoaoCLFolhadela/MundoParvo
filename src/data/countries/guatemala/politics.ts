import type { Politics, Leader } from '../../types';
// Portrait from Wikimedia Commons
import arevalo from './portraits/arevalo.jpg';

const AREVALO: Omit<Leader, 'title'> = { name: 'Bernardo Arévalo', since: '15 January 2024', portrait: arevalo, portraitCredit: 'Gobierno de Guatemala, Public domain', bio: 'Born in Montevideo in 1958, where his father, a former president of Guatemala, was living abroad. A sociologist and diplomat, he sat in Congress before winning the 2023 election as an outsider on an anti-corruption platform.', wiki: 'https://en.wikipedia.org/wiki/Bernardo_Ar%C3%A9valo' };

export const politics: Politics = {
system: 'Presidential republic',
systemDefinition: 'The President is elected by the people, in two rounds if needed, and is both head of state and head of government. A President serves four years and may never be re-elected. Congress has a single house.',
headOfState: { title: 'President', ...AREVALO },
headOfGovernment: { title: 'President', party: 'Semilla', ...AREVALO },
power: { holders: [
{ name: 'President', role: 'Heads state and government', detail: 'Appoints ministers and governors, and holds office for a single term.' },
{ name: 'Congress', role: 'Makes the laws', detail: 'The governing side is a small minority and must bargain with many parties.' },
{ name: 'Constitutional Court', role: 'Guards the constitution', detail: 'Its rulings can block laws, parties and government acts.' },
{ name: 'Attorney General', role: 'Leads prosecutions', detail: 'A powerful post, independent of the President. Gabriel García Luna took it over in May 2026.' },
{ name: 'Business chambers', role: 'Speak for big firms', detail: 'The main employers’ federation, CACIF, carries great weight on economic policy.' },
], source: { name: 'Constitution of Guatemala (1985)', url: 'https://www.constituteproject.org/constitution/Guatemala_1993' } },
parliament: { name: 'Congress of the Republic', seats: 160, lastElection: 'June 2023', nextElection: 'June 2027',
source: { name: 'Wikipedia: Congress of the Republic of Guatemala; Infobae on the Semilla split', url: 'https://en.wikipedia.org/wiki/Congress_of_the_Republic_of_Guatemala' },
parties: [
{ short: 'URNG–Winaq', spectrum: -2, name: 'Winaq and URNG', seats: 1, color: '#e15d27', ideology: 'Left, Indigenous rights', inGovernment: true },
{ short: 'Semilla', spectrum: -1, name: 'Semilla Movement', seats: 10, color: '#00a8a5', ideology: 'Centre-left: anti-corruption', inGovernment: true },
{ short: 'Raíces', spectrum: -1, name: 'Raíces', seats: 14, color: '#7a9a3a', ideology: 'Centre-left, split from Semilla', inGovernment: true },
{ short: 'VOS', spectrum: -1, name: 'Will, Opportunity and Solidarity', seats: 4, color: '#652d92', ideology: 'Centre-left' },
{ short: 'UNE', spectrum: 0, name: 'National Unity of Hope', seats: 27, color: '#50a700', ideology: 'Social programmes, rural base' },
{ short: 'BIEN', spectrum: 0, name: 'National Welfare', seats: 4, color: '#e78c35', ideology: 'Centre' },
{ short: 'CREO', spectrum: 1, name: 'Commitment, Renewal and Order', seats: 3, color: '#d9ac00', ideology: 'Centre-right' },
{ short: 'TODOS', spectrum: 1, name: 'Todos', seats: 6, color: '#00838f', ideology: 'Centre-right' },
{ short: 'Victoria', spectrum: 1, name: 'Victory', seats: 3, color: '#e11829', ideology: 'Centre-right' },
{ short: 'PPN', spectrum: 1, name: 'Nosotros', seats: 5, color: '#cf152c', ideology: 'Right of centre' },
{ short: 'Elefante', spectrum: 1, name: 'Elephant Community', seats: 1, color: '#c9b400', ideology: 'Right of centre' },
{ short: 'Cambio', spectrum: 1, name: 'Change', seats: 1, color: '#b08d00', ideology: 'Right of centre' },
{ short: 'Azul', spectrum: 1, name: 'Blue Party', seats: 1, color: '#1f21aa', ideology: 'Right of centre' },
{ short: 'Vamos', spectrum: 2, name: 'Vamos', seats: 40, color: '#34478e', ideology: 'Conservative; party of former President Giammattei' },
{ short: 'CABAL', spectrum: 2, name: 'Cabal', seats: 18, color: '#1642fd', ideology: 'Right of centre' },
{ short: 'Valor', spectrum: 2, name: 'Valor', seats: 11, color: '#10656b', ideology: 'Right: conservative' },
{ short: 'VIVA', spectrum: 2, name: 'Vision with Values', seats: 9, color: '#00a3e6', ideology: 'Conservative, close to evangelicals' },
{ short: 'Unionista', spectrum: 2, name: 'Unionist Party', seats: 2, color: '#1f6592', ideology: 'Conservative' },
] },
ideas: [
{ title: 'Fighting corruption', text: 'Arévalo won on a promise to clean up the state, after years in which prosecutors pursued judges, journalists and his own party.' },
{ title: 'A new chief prosecutor', text: 'In May 2026 a new Attorney General replaced Consuelo Porras, long at odds with the government.' },
{ title: 'A divided governing side', text: 'The President’s party split in 2026, and the next election is in 2027.' },
{ title: 'Migration and remittances', text: 'Many families depend on money from relatives in the United States, so its migration policy matters greatly.' },
{ title: 'Poverty and hunger', text: 'Child undernourishment remains among the highest in the Americas.' },
{ title: 'Belize claim', text: 'A long-running claim to much of Belize is before the International Court of Justice.' },
],
laws: [
{ topic: 'Same-sex marriage', status: 'banned', summary: 'Neither marriage nor civil unions for same-sex couples are recognised.', confidence: 'official' },
{ topic: 'Abortion', status: 'restricted', since: '1973', summary: 'A crime except to save the woman’s life.', confidence: 'official' },
{ topic: "Women's rights", status: 'legal', since: '1985', summary: 'The constitution declares men and women equal, and a 2008 law punishes femicide and violence against women.', confidence: 'official' },
{ topic: 'Gender self-identification', status: 'banned', summary: 'People may change their name through a court, but not their legal sex.', confidence: 'official' },
{ topic: 'Assisted dying', status: 'banned', summary: 'Helping someone to die is a crime.', confidence: 'estimate' },
{ topic: 'Drug possession', status: 'banned', since: '1992', summary: 'Possession, even for own use, can bring prison.', confidence: 'estimate' },
{ topic: 'Face coverings', status: 'legal', summary: 'No national ban on religious face veils.', confidence: 'estimate' },
{ topic: 'Citizenship', status: 'legal', summary: 'Those born in the country are citizens, as are children born abroad to a Guatemalan parent. Naturalisation usually takes five years of residence.', confidence: 'official' },
{ topic: 'Family reunification', status: 'legal', since: '2016', summary: 'The Migration Code recognises family unity, so residents’ close relatives may apply to join them.', confidence: 'estimate' },
{ topic: 'Death penalty', status: 'restricted', since: '2017', summary: 'Struck down for civilian crimes; it remains only in military law. The last executions were in 2000.', confidence: 'official' },
],
lawSources: [
{ name: 'Constitution of Guatemala (1985)', url: 'https://www.constituteproject.org/constitution/Guatemala_1993' },
{ name: 'Wikipedia: LGBT rights in Guatemala', url: 'https://en.wikipedia.org/wiki/LGBT_rights_in_Guatemala' },
{ name: 'Wikipedia: Abortion in Guatemala', url: 'https://en.wikipedia.org/wiki/Abortion_in_Guatemala' },
{ name: 'Wikipedia: Capital punishment in Guatemala', url: 'https://en.wikipedia.org/wiki/Capital_punishment_in_Guatemala' },
],
};
