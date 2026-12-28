import type { Politics } from '../../types';
// Portraits from Wikimedia Commons
import alimi from './portraits/alimi.jpg';
import zindani from './portraits/zindani.jpg';

export const politics: Politics = {
system: 'Divided republic at war',
systemDefinition: 'On paper a republic with a president and parliament. In practice the country is split. The internationally recognised government is led by an eight-member Presidential Leadership Council, while the Houthi movement runs its own administration from the capital, Sanaa.',
headOfState: { title: 'Chairman, Presidential Council', name: 'Rashad al-Alimi', since: '7 April 2022', portrait: alimi, portraitCredit: 'Ali mamon, CC BY-SA 4.0', bio: 'Born in Taiz governorate in 1954, he served as interior minister and deputy prime minister. He has chaired the Presidential Leadership Council since President Hadi handed it his powers in 2022.', wiki: 'https://en.wikipedia.org/wiki/Rashad_al-Alimi' },
headOfGovernment: { title: 'Prime Minister', name: 'Shaya al-Zindani', party: 'No party', since: 'January 2026', portrait: zindani, portraitCredit: 'Foreign, Commonwealth & Development Office, CC BY 4.0', bio: 'Born in Dhale in 1954, he is a career diplomat who served as ambassador to several countries and as foreign minister. He became prime minister of the recognised government in January 2026.', wiki: 'https://en.wikipedia.org/wiki/Shaya_al-Zindani' },
power: { holders: [
{ name: 'Presidential Leadership Council', role: 'Heads the recognised government', detail: 'Holds the powers of president. It is backed by Saudi Arabia and recognised by the United Nations.' },
{ name: 'Houthi movement', role: 'Rules Sanaa and much of the north', detail: 'Also called Ansar Allah. It is led by Abdul-Malik al-Houthi, runs its own council and cabinet, and is backed by Iran.' },
{ name: 'Saudi Arabia', role: 'Main foreign backer', detail: 'Supports the recognised government with money and air power.' },
{ name: 'Tribes', role: 'Local power', detail: 'Tribal leaders and their fighters carry great weight, above all in the north and east.' },
{ name: 'Southern movements', role: 'Seek autonomy or independence', detail: 'The Southern Transitional Council held Aden for years. It announced its own dissolution in January 2026, which some southern factions dispute.' },
], source: { name: 'Wikipedia: Yemeni civil war (2014–present)', url: 'https://en.wikipedia.org/wiki/Yemeni_civil_war_(2014%E2%80%93present)' } },
parliament: { name: 'House of Representatives', seats: 301, lastElection: 'April 2003', nextElection: 'None scheduled',
source: { name: 'CIA World Factbook: Yemen', url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/middle-east/ym.json' },
parties: [
{ short: 'YSP', spectrum: -2, name: 'Yemeni Socialist Party', seats: 8, color: '#b23a2e', ideology: 'Left: former ruling party of the south', inGovernment: true },
{ short: 'Nass', spectrum: -1, name: 'Nasserist Unionist People’s Organisation', seats: 3, color: '#c98b3a', ideology: 'Arab nationalist', inGovernment: true },
{ short: 'Baath', spectrum: -1, name: 'Arab Socialist Baath Party', seats: 2, color: '#6b3fa0', ideology: 'Arab nationalist' },
{ short: 'Ind', spectrum: 0, name: 'Independents', seats: 4, color: '#999999', ideology: 'No party' },
{ short: 'GPC', spectrum: 0, name: 'General People’s Congress', seats: 238, color: '#2f6fb0', ideology: 'Broad, pragmatic; now split into factions', inGovernment: true },
{ short: 'Islah', spectrum: 2, name: 'Yemeni Congregation for Reform', seats: 46, color: '#2f7a4d', ideology: 'Islamist and tribal', inGovernment: true },
] },
ideas: [
{ title: 'War', text: 'War between the Houthis and the government began in 2014. A 2022 truce broke down and full fighting resumed in September 2026.' },
{ title: 'Humanitarian crisis', text: 'Hunger, disease and displacement affect millions; more than half the people need aid.' },
{ title: 'North and south', text: 'Many southerners want to restore the separate state that ended in 1990.' },
{ title: 'Shipping lanes', text: 'The fight for the coast and the Bab al-Mandeb strait draws in outside powers.' },
{ title: 'A split economy', text: 'Two central banks, two exchange rates and unpaid salaries weigh on daily life.' },
{ title: 'Overdue elections', text: 'No parliament has been elected since 2003.' },
],
laws: [
{ topic: 'Same-sex marriage', status: 'banned', summary: 'Not recognised. Sex between people of the same sex is a crime, punishable by death in some cases.', confidence: 'official' },
{ topic: 'Abortion', status: 'restricted', summary: 'Allowed only to save the woman’s life.', confidence: 'official' },
{ topic: "Women's rights", status: 'restricted', summary: 'A woman needs a male guardian’s consent to marry, and family law favours men. There is no firm minimum age for marriage.', confidence: 'official' },
{ topic: 'Gender self-identification', status: 'banned', summary: 'A change of legal sex is not recognised.', confidence: 'estimate' },
{ topic: 'Assisted dying', status: 'banned', summary: 'Euthanasia and assisted suicide are not permitted.', confidence: 'estimate' },
{ topic: 'Drug possession', status: 'banned', summary: 'Drugs are a serious crime and alcohol is largely forbidden. Khat is legal and widely chewed.', confidence: 'estimate' },
{ topic: 'Face coverings', status: 'legal', summary: 'No ban. Most women cover the face in public, especially in the north.', confidence: 'estimate' },
{ topic: 'Citizenship', status: 'restricted', summary: 'Passed by descent, mainly through the father; a 2010 change widened mothers’ rights. Naturalisation takes ten years of residence, and dual citizenship is limited.', confidence: 'estimate' },
{ topic: 'Family reunification', status: 'restricted', summary: 'Residence for foreign relatives is granted case by case.', confidence: 'estimate' },
{ topic: 'Death penalty', status: 'legal', summary: 'In use for murder and a range of other offences, with executions in both government and Houthi areas.', confidence: 'official' },
],
lawSources: [
{ name: 'Human Rights Watch: World Report 2026, Yemen', url: 'https://www.hrw.org/world-report/2026/country-chapters/yemen' },
{ name: 'Wikipedia: LGBTQ rights in Yemen', url: 'https://en.wikipedia.org/wiki/LGBTQ_rights_in_Yemen' },
{ name: 'Wikipedia: Abortion in Yemen', url: 'https://en.wikipedia.org/wiki/Abortion_in_Yemen' },
{ name: 'Wikipedia: Women in Yemen', url: 'https://en.wikipedia.org/wiki/Women_in_Yemen' },
{ name: 'Wikipedia: Capital punishment in Yemen', url: 'https://en.wikipedia.org/wiki/Capital_punishment_in_Yemen' },
{ name: 'CIA World Factbook: Yemen', url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/middle-east/ym.json' },
],
};
