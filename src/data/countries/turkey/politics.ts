import type { Politics } from '../../types';
import erdogan from './portraits/erdogan.jpg';

export const politics: Politics = { system: 'Presidential republic', systemDefinition: 'The President is elected by the people and is both head of state and head of government; there is no prime minister since 2018. A single chamber, the Grand National Assembly, makes the laws.', headOfState: { title: 'President', name: 'Recep Tayyip Erdoğan', since: '28 August 2014', portrait: erdogan, portraitCredit: 'Rory Arnold, CC BY 2.0', bio: 'Born in Istanbul in 1954, he was mayor of the city in the 1990s and co-founded the Justice and Development Party. He was prime minister from 2003 to 2014 and has been president since, gaining wide powers after the 2017 referendum.', wiki: 'https://en.wikipedia.org/wiki/Recep_Tayyip_Erdo%C4%9Fan' }, headOfGovernment: { title: 'President', party: 'Justice and Development Party', name: 'Recep Tayyip Erdoğan', since: '28 August 2014', portrait: erdogan, portraitCredit: 'Rory Arnold, CC BY 2.0', bio: 'Born in Istanbul in 1954, he was mayor of the city in the 1990s and co-founded the Justice and Development Party. He was prime minister from 2003 to 2014 and has been president since, gaining wide powers after the 2017 referendum.', wiki: 'https://en.wikipedia.org/wiki/Recep_Tayyip_Erdo%C4%9Fan' }, parliament: { name: 'Grand National Assembly', seats: 600, lastElection: 'May 2023', nextElection: 'By May 2028', source: { name: 'Wikipedia: Grand National Assembly of Turkey', url: 'https://en.wikipedia.org/wiki/Grand_National_Assembly_of_Turkey' }, parties: [
{ short: 'TİP', spectrum: -3, name: 'Workers’ Party of Turkey', seats: 3, color: '#b30000', ideology: 'Far left: socialist' },
{ short: 'EMEP', spectrum: -3, name: 'Labour Party', seats: 2, color: '#e0301e', ideology: 'Far left: socialist' },
{ short: 'DEM', spectrum: -2, name: 'Peoples’ Equality and Democracy Party', seats: 56, color: '#7b2d8e', ideology: 'Left, pro-Kurdish' },
{ short: 'DBP', spectrum: -2, name: 'Democratic Regions Party', seats: 2, color: '#3d9b35', ideology: 'Left, Kurdish regional' },
{ short: 'DSP', spectrum: -1, name: 'Democratic Left Party', seats: 1, color: '#1f8fc4', ideology: 'Centre-left; backs the government' },
{ short: 'YENİ', spectrum: -1, name: 'New Party', seats: 89, color: '#ff9e9e', ideology: 'Centre-left; split from the CHP in July 2026, main opposition' },
{ short: 'CHP', spectrum: -1, name: 'Republican People’s Party', seats: 43, color: '#e30a17', ideology: 'Centre-left, secular; Atatürk’s party' },
{ short: 'Ind.', spectrum: 0, name: 'Independents and vacant seats', seats: 23, color: '#a0a0a0', ideology: '14 independents and 9 empty seats' },
{ short: 'DP', spectrum: 1, name: 'Democrat Party', seats: 1, color: '#c0392b', ideology: 'Centre-right' },
{ short: 'Yeni Yol', spectrum: 1, name: 'New Path group', seats: 20, color: '#006d9e', ideology: 'Joint group of DEVA, Felicity and Future members' },
{ short: 'İYİ', spectrum: 1, name: 'Good Party', seats: 26, color: '#3ab5e6', ideology: 'Centre-right nationalist' },
{ short: 'AKP', spectrum: 2, name: 'Justice and Development Party', seats: 280, color: '#f29200', ideology: 'Right: conservative, Erdoğan’s party', inGovernment: true },
{ short: 'SP', spectrum: 2, name: 'Felicity Party', seats: 1, color: '#d9232e', ideology: 'Islamist conservative' },
{ short: 'MHP', spectrum: 3, name: 'Nationalist Movement Party', seats: 46, color: '#c4122f', ideology: 'Nationalist right; ally of the government', inGovernment: true },
{ short: 'YRP', spectrum: 3, name: 'New Welfare Party', seats: 3, color: '#0b7a3b', ideology: 'Islamist right' },
{ short: 'HÜDA PAR', spectrum: 3, name: 'Free Cause Party', seats: 4, color: '#1b5e20', ideology: 'Kurdish Islamist; backs the government' }
] }, power: { holders: [
{ name: 'President', role: 'Heads state and government', detail: 'Appoints ministers and senior judges, issues decrees and leads the ruling party.' },
{ name: 'Grand National Assembly', role: 'Makes the laws', detail: '600 members. The president’s alliance holds a majority but not enough to change the constitution alone.' },
{ name: 'Constitutional Court', role: 'Reviews laws', detail: 'Some of its rulings have been resisted by lower courts.' },
{ name: 'Nationalist Movement Party', role: 'Government ally', detail: 'Devlet Bahçeli’s party gives the president his majority.' },
{ name: 'Armed forces', role: 'Once a political power', detail: 'Brought firmly under civilian control, especially after the failed coup of 2016.' }
], source: { name: 'Constitution of Turkey (1982)', url: 'https://global.tbmm.gov.tr/docs/constitution_en.pdf' } }, ideas: [
{ title: 'Cost of living', text: 'Years of very high inflation have eaten into wages and savings.' },
{ title: 'Courts and opposition', text: 'In May 2026 a court removed the CHP leadership; its leader Özgür Özel then founded the New Party.' },
{ title: 'İmamoğlu in jail', text: 'Istanbul’s mayor, seen as Erdoğan’s main rival, was arrested in March 2025 on corruption charges his supporters call political.' },
{ title: 'Kurdish peace process', text: 'The PKK announced in 2025 that it would disband, ending four decades of armed struggle.' },
{ title: 'Secularism and religion', text: 'Debate goes on over the place of Islam in a state founded as strictly secular.' },
{ title: 'Next election', text: 'Erdoğan can only run again with an early election or a constitutional change.' }
], laws: [
{ topic: 'Same-sex marriage', status: 'banned', summary: 'Not recognised. Same-sex relations themselves are legal.', confidence: 'official' },
{ topic: 'Abortion', status: 'restricted', since: '1983', summary: 'Legal on request up to ten weeks, with a husband’s consent if married. In practice hard to get in many public hospitals.', confidence: 'official' },
{ topic: 'Women\'s rights', status: 'legal', since: '1934', summary: 'Equal rights in law and the vote since 1934. Violence against women remains serious, and Turkey left the Istanbul Convention in 2021.', confidence: 'official' },
{ topic: 'Gender self-identification', status: 'restricted', since: '1988', summary: 'Changing legal gender needs a court’s approval and surgery.', confidence: 'official' },
{ topic: 'Assisted dying', status: 'banned', summary: 'Euthanasia and assisted suicide are crimes.', confidence: 'official' },
{ topic: 'Drug possession', status: 'banned', summary: 'Possession for own use is a crime with prison terms, though courts may order treatment or probation instead.', confidence: 'official' },
{ topic: 'Face coverings', status: 'legal', summary: 'No general ban; old limits on headscarves in public bodies were lifted by 2013.', confidence: 'estimate' },
{ topic: 'Citizenship', status: 'restricted', summary: 'Passed on by a Turkish parent. Naturalisation usually needs five years of residence; large investors can qualify much faster.', confidence: 'official' },
{ topic: 'Family reunification', status: 'legal', since: '2014', summary: 'Citizens and many permit holders can bring a spouse and children on a family residence permit, with income conditions.', confidence: 'official' },
{ topic: 'Death penalty', status: 'banned', since: '2004', summary: 'Abolished in full. No one has been executed since 1984.', confidence: 'official' }
], lawSources: [
{ name: 'Constitution of Turkey (1982)', url: 'https://global.tbmm.gov.tr/docs/constitution_en.pdf' },
{ name: 'Wikipedia: LGBT rights in Turkey', url: 'https://en.wikipedia.org/wiki/LGBT_rights_in_Turkey' },
{ name: 'Wikipedia: Abortion in Turkey', url: 'https://en.wikipedia.org/wiki/Abortion_in_Turkey' },
{ name: 'Wikipedia: Women in Turkey', url: 'https://en.wikipedia.org/wiki/Women_in_Turkey' },
{ name: 'Wikipedia: Turkish nationality law', url: 'https://en.wikipedia.org/wiki/Turkish_nationality_law' },
{ name: 'Wikipedia: Capital punishment in Turkey', url: 'https://en.wikipedia.org/wiki/Capital_punishment_in_Turkey' }
] };
