import type { Politics } from '../../types';
// Portraits from Wikimedia Commons
import khamenei from './portraits/khamenei.jpg';
import pezeshkian from './portraits/pezeshkian.jpg';

export const politics: Politics = {
system: 'Islamic republic',
systemDefinition: 'A Shia cleric, the Supreme Leader, stands above the state and has the last word. A President and parliament are elected, but a Guardian Council decides who may stand and can block laws.',
headOfState: { title: 'Supreme Leader', name: 'Mojtaba Khamenei', since: '8 March 2026', portrait: khamenei, portraitCredit: 'This is a file from the Ali Khamenei website, which states i, CC BY 4.0', bio: 'Born in Mashhad in 1969, he is a cleric and a son of Ali Khamenei, the previous leader, killed on 28 February 2026. The Assembly of Experts chose him. He was hurt in the same strike and has not been seen in public since.', wiki: 'https://en.wikipedia.org/wiki/Mojtaba_Khamenei' },
headOfGovernment: { title: 'President', party: 'Reformist camp', name: 'Masoud Pezeshkian', since: '28 July 2024', portrait: pezeshkian, portraitCredit: 'khamenei.ir, CC BY 4.0', bio: 'Born in Mahabad in 1954, he is a heart surgeon who served as health minister and then as a member of parliament for Tabriz. He won the 2024 election as a moderate. Iran has no prime minister, so the President leads the cabinet.', wiki: 'https://en.wikipedia.org/wiki/Masoud_Pezeshkian' },
power: { holders: [
{ name: 'Supreme Leader', role: 'Highest authority', detail: 'Commands the armed forces and names the head of the judiciary and of state broadcasting.' },
{ name: 'Revolutionary Guards', role: 'Military and economic power', detail: 'A force separate from the regular army. Its weight in decisions has grown during the 2026 war.' },
{ name: 'President', role: 'Runs the government', detail: 'Elected for four years; heads the cabinet under the Leader’s authority.' },
{ name: 'Guardian Council', role: 'Vets laws and candidates', detail: 'Twelve members, half clerics named by the Leader and half jurists approved by parliament.' },
{ name: 'Parliament', role: 'Passes laws', detail: 'Known as the Majlis. Its laws need the Guardian Council’s approval.' },
{ name: 'National Security Council', role: 'Sets war and security policy', detail: 'Chaired by the President; its decisions need the Leader’s approval.' },
], source: { name: 'Wikipedia: Politics of Iran', url: 'https://en.wikipedia.org/wiki/Politics_of_Iran' } },
parliament: { name: 'Islamic Consultative Assembly', seats: 290, lastElection: 'March and May 2024', nextElection: 'Due 2028',
source: { name: 'Wikipedia: 12th legislature of the Islamic Republic of Iran', url: 'https://en.wikipedia.org/wiki/12th_legislature_of_the_Islamic_Republic_of_Iran' },
parties: [
{ short: 'Ref', spectrum: -1, name: 'Reformists', seats: 43, color: '#2f7f6f', ideology: 'Seeks gradual change within the Islamic republic; the President’s camp', inGovernment: true },
{ short: 'Ind', spectrum: 0, name: 'Independents', seats: 44, color: '#a89c84', ideology: 'No declared camp' },
{ short: 'Prin', spectrum: 2, name: 'Principlists', seats: 198, color: '#3f5a3a', ideology: 'Conservatives loyal to the principles of the 1979 revolution' },
{ short: 'Vac', spectrum: 0, name: 'Vacant', seats: 5, color: '#d8cdb0', ideology: 'Empty seats' },
] },
ideas: [
{ title: 'War with the US and Israel', text: 'War began on 28 February 2026. Ceasefires and a June agreement broke down, and in December there were no serious talks.' },
{ title: 'A blockaded economy', text: 'A US naval blockade has cut oil exports, the rial has sunk to record lows and prices are soaring.' },
{ title: 'Protest and repression', text: 'Mass protests early in 2026 were put down with great loss of life.' },
{ title: 'A new Leader', text: 'Power passed from father to son, while the new Leader stays out of sight and the Revolutionary Guards weigh more.' },
{ title: 'The nuclear programme', text: 'Iran says it is peaceful. The US and Israel say it must not lead to a weapon.' },
{ title: 'Headscarf rules', text: 'Many women go uncovered in defiance, and the authorities still press the law.' },
],
laws: [
{ topic: 'Same-sex marriage', status: 'banned', summary: 'Not recognised. Sexual relations between people of the same sex are crimes, punishable by flogging or death.', confidence: 'official' },
{ topic: 'Abortion', status: 'restricted', since: '2021', summary: 'Allowed only early in pregnancy for a serious threat to the woman’s life or grave foetal defects, with official approval. A 2021 law tightened the rules.', confidence: 'official' },
{ topic: "Women's rights", status: 'restricted', summary: 'Women vote and hold office, but the law treats them unequally in marriage, divorce, inheritance and custody.', confidence: 'official' },
{ topic: 'Gender self-identification', status: 'restricted', summary: 'Legal sex can be changed only after medical approval and surgery.', confidence: 'estimate' },
{ topic: 'Assisted dying', status: 'banned', summary: 'Euthanasia and assisted suicide are not permitted.', confidence: 'estimate' },
{ topic: 'Drug possession', status: 'banned', summary: 'Possession is a crime, with fines, flogging or prison. Large-scale trafficking can bring the death penalty.', confidence: 'official' },
{ topic: 'Face coverings', status: 'legal', summary: 'Face veils are allowed. Covering the hair is compulsory for women in public.', confidence: 'official' },
{ topic: 'Citizenship', status: 'restricted', since: '2019', summary: 'Passes mainly from the father. Since 2019 mothers married to foreigners can also apply for their children, subject to security checks.', confidence: 'official' },
{ topic: 'Family reunification', status: 'restricted', summary: 'No general right. Residence for relatives of foreigners is at the authorities’ discretion.', confidence: 'estimate' },
{ topic: 'Death penalty', status: 'legal', summary: 'In wide use: more than 2,000 people were executed in 2025.', confidence: 'official' },
],
lawSources: [
{ name: 'Human Rights Watch, World Report 2026: Iran', url: 'https://www.hrw.org/world-report/2026/country-chapters/iran' },
{ name: 'ecoi.net: 2021 population and family law', url: 'https://www.ecoi.net/en/document/2064012.html' },
{ name: 'Wikipedia: Abortion in Iran', url: 'https://en.wikipedia.org/wiki/Abortion_in_Iran' },
{ name: 'Wikipedia: Transgender rights in Iran', url: 'https://en.wikipedia.org/wiki/Transgender_rights_in_Iran' },
{ name: 'Wikipedia: Iranian nationality law', url: 'https://en.wikipedia.org/wiki/Iranian_nationality_law' },
],
};
