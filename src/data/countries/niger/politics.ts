import type { Politics, Leader } from '../../types';
// Portraits from Wikimedia Commons
import tiani from './portraits/tiani.jpg';
import zeine from './portraits/zeine.jpg';

const TIANI: Leader = { title: 'President', name: 'Abdourahamane Tiani', since: '26 July 2023', portrait: tiani, portraitCredit: 'Unknown author Unknown author, Public domain', bio: 'An army general who commanded the Presidential Guard. He took power in the coup of July 2023 and was sworn in as president in March 2025 for a five-year transition.', wiki: 'https://en.wikipedia.org/wiki/Abdourahamane_Tchiani' };

export const politics: Politics = {
system: 'Military government',
systemDefinition: 'Officers who took power in 2023 govern by decree. A 2025 charter replaced the constitution, set a five-year transition and created an appointed advisory council in place of the elected National Assembly.',
headOfState: TIANI,
headOfGovernment: { title: 'Prime Minister', name: 'Ali Mahamane Lamine Zeine', party: 'No party', since: '9 August 2023', portrait: zeine, portraitCredit: 'U.S. Department of State, Public domain', bio: 'An economist born in Zinder in 1965. He was finance minister in the 2000s and worked for the African Development Bank before the military appointed him prime minister.', wiki: 'https://en.wikipedia.org/wiki/Ali_Lamine_Zeine' },
power: { holders: [
{ name: 'President', role: 'Heads the state', detail: 'Rules by decree, commands the armed forces and appoints the government and the advisory council.' },
{ name: 'National Council for the Safeguard of the Homeland', role: 'Military council', detail: 'The body of officers formed in the 2023 coup.' },
{ name: 'Prime Minister', role: 'Runs the government', detail: 'Leads a cabinet of soldiers and civilians.' },
{ name: 'Advisory Council for the Refoundation', role: 'Gives advice', detail: 'Its members are appointed; it has sat since June 2025.' },
{ name: 'Traditional chiefs', role: 'Local authority', detail: 'Sultans and village chiefs settle disputes and carry weight in daily life.' },
], source: { name: 'CIA World Factbook: Niger', url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/africa/ng.json' } },
compassRuler: { short: 'Tiani', name: 'Abdourahamane Tiani', ideology: 'Military government', color: '#4a6b2f' },
parliament: { name: 'Advisory Council for the Refoundation', seats: 194, lastElection: 'No election: members appointed in May 2025', nextElection: 'None set; the transition runs to 2030',
source: { name: 'CIA World Factbook: Niger', url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/africa/ng.json' },
parties: [
{ short: 'Speaker', spectrum: 0, name: 'Speaker', seats: 1, color: '#6b4f2a', ideology: 'Mamoudou Harouna Djingarey leads the council. These groups are not political blocs.' },
{ short: 'Women', spectrum: 0, name: 'Women members', seats: 38, color: '#8c3b2e', ideology: 'Appointed members.' },
{ short: 'Men', spectrum: 0, name: 'Other men members', seats: 155, color: '#4f6b7a', ideology: 'Appointed members.' },
{ short: 'Parties', spectrum: 0, name: 'Political parties', seats: 0, color: '#c9b99a', ideology: 'All parties were dissolved in March 2025.' },
] },
ideas: [
{ title: 'Security', text: 'Groups linked to al-Qaeda, Islamic State and Boko Haram attack villages and troops in the west and southeast.' },
{ title: 'Sovereignty', text: 'The government ended military cooperation with France and the United States and turned to new partners, including Russia.' },
{ title: 'Sahel alliance', text: 'With Mali and Burkina Faso it formed the Alliance of Sahel States and left the West African bloc ECOWAS in 2025.' },
{ title: 'Uranium and oil', text: 'The state took control of the Somaïr uranium mine from the French firm Orano, which disputes it. A pipeline to Benin carries crude for export.' },
{ title: 'Return to elections', text: 'No election date is set, and former president Mohamed Bazoum has been held since the coup.' },
{ title: 'Food and climate', text: 'Droughts and floods hit a fast-growing population that depends on rain-fed farming.' },
],
laws: [
{ topic: 'Same-sex marriage', status: 'banned', since: '2026', summary: 'Not recognised. A new penal code of June 2026 made same-sex relations a crime with 5 to 10 years in prison.', confidence: 'official' },
{ topic: 'Abortion', status: 'restricted', since: '2006', summary: 'Allowed only on medical grounds, such as a serious risk to the woman or a grave condition of the foetus.', confidence: 'estimate' },
{ topic: "Women's rights", status: 'restricted', summary: 'The law promises equality, but custom and religious practice shape marriage and inheritance, and many girls marry before 18.', confidence: 'estimate' },
{ topic: 'Gender self-identification', status: 'banned', summary: 'There is no legal way to change the sex on official records.', confidence: 'estimate' },
{ topic: 'Assisted dying', status: 'banned', summary: 'Euthanasia and assisted suicide are not permitted.', confidence: 'estimate' },
{ topic: 'Drug possession', status: 'banned', summary: 'Possessing illegal drugs, including cannabis, is a crime.', confidence: 'estimate' },
{ topic: 'Face coverings', status: 'restricted', since: '2015', summary: 'The full face veil was banned in the Diffa region after Boko Haram attacks. There is no national ban.', confidence: 'estimate' },
{ topic: 'Citizenship', status: 'restricted', summary: 'Passed on by a citizen parent; birth in the country alone is not enough. Dual citizenship is allowed.', confidence: 'official' },
{ topic: 'Family reunification', status: 'legal', summary: 'Foreign residents’ close family may generally join them; citizens of the Sahel alliance move freely.', confidence: 'estimate' },
{ topic: 'Death penalty', status: 'restricted', since: '1976', summary: 'Still in law, but no execution has been carried out since 1976.', confidence: 'estimate' },
],
lawSources: [
{ name: 'Africanews: same-sex relations criminalised (June 2026)', url: 'https://www.africanews.com/2026/06/11/nigers-military-run-government-criminalises-same-sex-relations/' },
{ name: 'CIA World Factbook: Niger', url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/africa/ng.json' },
{ name: 'Wikipedia: Abortion in Niger', url: 'https://en.wikipedia.org/wiki/Abortion_in_Niger' },
{ name: 'Wikipedia: Capital punishment in Niger', url: 'https://en.wikipedia.org/wiki/Capital_punishment_in_Niger' },
],
};
