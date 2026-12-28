import type { Politics, Leader } from '../../types';
// Portraits from Wikimedia Commons
import amidi from './portraits/amidi.jpg';
import zaidi from './portraits/zaidi.jpg';

const AMIDI: Omit<Leader, 'title'> = { name: 'Nizar Amidi', since: '12 April 2026', portrait: amidi, portraitCredit: 'المكتب الإعلامي لرئيس الوزراء (يوتيوب), CC BY 4.0', bio: 'A Kurdish politician of the Patriotic Union of Kurdistan, born in 1968 and trained as an engineer. He was chief of staff to several presidents and environment minister before parliament elected him.', wiki: 'https://en.wikipedia.org/wiki/Nizar_Amidi' };
const ZAIDI: Omit<Leader, 'title'> = { name: 'Ali al-Zaidi', since: '14 May 2026', portrait: zaidi, portraitCredit: 'White House https://x.com/WhiteHouse%7CThe White House, Public domain', bio: 'A banker and businessman born in Baghdad, with degrees in law and in finance. He had held no political office before the Shia Coordination Framework put him forward as a compromise choice.', wiki: 'https://en.wikipedia.org/wiki/Ali_al-Zaidi' };

export const politics: Politics = {
system: 'Federal parliamentary republic',
systemDefinition: 'Parliament elects a mostly ceremonial President, who asks the candidate of the largest bloc to form a government led by a Prime Minister. The Kurdistan Region governs many of its own affairs.',
headOfState: { title: 'President', ...AMIDI },
headOfGovernment: { title: 'Prime Minister', party: 'Independent', ...ZAIDI },
power: { holders: [
{ name: 'Prime Minister', role: 'Heads the government', detail: 'Runs the ministries and commands the armed forces.' },
{ name: 'Council of Representatives', role: 'Makes the laws', detail: 'No party comes near a majority, so governments rest on broad bargains. By custom the Speaker is a Sunni Arab, the President a Kurd and the Prime Minister a Shia Arab.' },
{ name: 'Coordination Framework', role: 'Largest Shia alliance', detail: 'A grouping of Shia parties that chose the present Prime Minister.' },
{ name: 'Kurdistan Regional Government', role: 'Governs the Kurdish north', detail: 'Has its own parliament and security forces; the KDP and PUK are its two main parties.' },
{ name: 'Religious authority in Najaf', role: 'Moral weight', detail: 'Grand Ayatollah Ali al-Sistani holds no office but is widely heeded.' },
{ name: 'Armed groups', role: 'Force outside party politics', detail: 'Several factions have their own fighters; bringing all arms under the state is a live dispute.' },
], source: { name: 'Constitution of Iraq (2005)', url: 'https://www.constituteproject.org/constitution/Iraq_2005' } },
parliament: { name: 'Council of Representatives', seats: 329, lastElection: '11 November 2025', nextElection: 'By 2029',
source: { name: 'Wikipedia: Council of Representatives (Iraq)', url: 'https://en.wikipedia.org/wiki/Council_of_Representatives_(Iraq)' },
parties: [
{ short: 'RDC', spectrum: 0, name: 'Reconstruction and Development', seats: 46, color: '#2f7d8c', ideology: 'Alliance led by former Prime Minister Sudani', inGovernment: true },
{ short: 'SoL', spectrum: 1, name: 'State of Law Coalition', seats: 29, color: '#538727', ideology: 'Shia Islamist and conservative, led by Nouri al-Maliki', inGovernment: true },
{ short: 'Sadiqoun', spectrum: 2, name: 'Al-Sadiqoun Bloc', seats: 27, color: '#8fa843', ideology: 'Shia Islamist, linked to Asaib Ahl al-Haq', inGovernment: true },
{ short: 'Taqaddum', spectrum: 0, name: 'Progress Party', seats: 27, color: '#c97b2c', ideology: 'Mainly Sunni, led by Mohamed al-Halbousi', inGovernment: true },
{ short: 'KDP', spectrum: 1, name: 'Kurdistan Democratic Party', seats: 26, color: '#d9b23d', ideology: 'Kurdish nationalist, led by Masoud Barzani', inGovernment: true },
{ short: 'Badr', spectrum: 2, name: 'Badr Organisation', seats: 18, color: '#3a3a3a', ideology: 'Shia Islamist, with an armed wing', inGovernment: true },
{ short: 'PUK', spectrum: -1, name: 'Patriotic Union of Kurdistan', seats: 15, color: '#2e8b57', ideology: 'Kurdish, social democratic in origin', inGovernment: true },
{ short: 'Azm', spectrum: 1, name: 'Azm Alliance', seats: 15, color: '#8c6d46', ideology: 'Mainly Sunni', inGovernment: true },
{ short: 'Babylon', spectrum: 0, name: 'Babylon Movement', seats: 2, color: '#77225d', ideology: 'Holds Christian reserved seats', inGovernment: true },
{ short: 'NSF', spectrum: 0, name: 'Alliance of Nation State Forces', seats: 18, color: '#4f6b9a', ideology: 'Moderate Shia alliance; backs the government bloc without a ministry' },
{ short: 'Al-Asas', spectrum: 0, name: 'Al-Asas Coalition', seats: 8, color: '#00777d', ideology: 'In the government bloc without a ministry' },
{ short: 'Tasmim', spectrum: 0, name: 'Tasmim Alliance', seats: 6, color: '#a85b7a', ideology: 'Basra-based; in the government bloc without a ministry' },
{ short: 'Huqouq', spectrum: 2, name: 'Rights Movement', seats: 6, color: '#2e2566', ideology: 'Linked to Kataib Hezbollah; no ministry' },
{ short: 'Siyadah', spectrum: 1, name: 'Sovereignty Alliance', seats: 8, color: '#1f2a44', ideology: 'Mainly Sunni, led by Khamis al-Khanjar' },
{ short: 'Ishraqat', spectrum: 0, name: 'Ishraqat Kanoon', seats: 8, color: '#4ec6c7', ideology: 'Civic list from the south' },
{ short: 'Other', spectrum: 0, name: 'Smaller lists and reserved seats', seats: 70, color: '#b0a48a', ideology: 'Many small parties, minority seats and independents' },
] },
ideas: [
{ title: 'Sharing power', text: 'Top posts and ministries are divided among Shia, Sunni and Kurdish parties, which makes governments slow to form.' },
{ title: 'Weapons and the state', text: 'Whether armed factions should give up their weapons divides the ruling camp.' },
{ title: 'Between neighbours', text: 'Baghdad tries to balance its ties with Iran, the United States, Turkey and the Arab states.' },
{ title: 'Baghdad and Erbil', text: 'The federal and Kurdish governments argue over oil, budgets, salaries and disputed areas.' },
{ title: 'Living on oil', text: 'Oil pays for most of the budget and a very large public payroll.' },
{ title: 'Water and power', text: 'Drought, dams upstream and summer power cuts drive public anger.' },
],
laws: [
{ topic: 'Same-sex marriage', status: 'banned', summary: 'Not recognised. A 2024 amendment made same-sex relations punishable by 10 to 15 years in prison.', since: '2024', confidence: 'official' },
{ topic: 'Abortion', status: 'banned', summary: 'A crime under the Penal Code, with a lighter penalty in some circumstances.', since: '1969', confidence: 'official' },
{ topic: "Women's rights", status: 'restricted', summary: 'The constitution promises equality. A 2025 change lets couples use a religious code for family matters, which rights groups say weakens women’s protection.', since: '2025', confidence: 'official' },
{ topic: 'Gender self-identification', status: 'banned', summary: 'Not allowed. The 2024 amendment also punishes medical transition.', since: '2024', confidence: 'official' },
{ topic: 'Assisted dying', status: 'banned', summary: 'Euthanasia and assisted suicide are not permitted.', confidence: 'estimate' },
{ topic: 'Drug possession', status: 'banned', summary: 'Holding drugs for personal use is a crime; courts may order treatment instead of prison.', since: '2017', confidence: 'estimate' },
{ topic: 'Face coverings', status: 'legal', summary: 'No national ban on face veils.', confidence: 'estimate' },
{ topic: 'Citizenship', status: 'restricted', summary: 'A child of an Iraqi mother or father is a citizen. Naturalisation generally needs ten years of residence, or five through marriage to an Iraqi man.', since: '2006', confidence: 'official' },
{ topic: 'Family reunification', status: 'restricted', summary: 'Relatives of foreign residents need their own residence permits, granted at the authorities’ discretion.', confidence: 'estimate' },
{ topic: 'Death penalty', status: 'legal', summary: 'In use, by hanging, including for terrorism offences. The United Nations and rights groups have criticised unfair trials.', confidence: 'official' },
],
lawSources: [
{ name: 'Human Rights Watch: World Report 2026, Iraq', url: 'https://www.hrw.org/world-report/2026/country-chapters/iraq' },
{ name: 'Wikipedia: Abortion in Iraq', url: 'https://en.wikipedia.org/wiki/Abortion_in_Iraq' },
{ name: 'Wikipedia: Iraqi nationality law', url: 'https://en.wikipedia.org/wiki/Iraqi_nationality_law' },
{ name: 'Wikipedia: Capital punishment in Iraq', url: 'https://en.wikipedia.org/wiki/Capital_punishment_in_Iraq' },
],
};
