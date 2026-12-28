import type { Politics } from '../../types';
// Portraits from Wikimedia Commons
import akhundzada from './portraits/akhundzada.jpg';
import akhund from './portraits/akhund.jpg';

export const politics: Politics = { system: 'Theocratic emirate', systemDefinition: 'The Taliban have ruled since August 2021 as the Islamic Emirate. A religious Supreme Leader has the final word on everything and appoints the government. There is no constitution in force, no elected parliament and no legal parties. Most states do not recognise this government; Russia did in 2025.',
headOfState: { title: "Supreme Leader", name: "Hibatullah Akhundzada", since: "August 2021", portrait: akhundzada, portraitCredit: 'CREDIT_akhundzada', bio: "A religious scholar from Kandahar who served as a senior judge in the Taliban’s courts. He has led the movement since May 2016 and ruled the country since it took Kabul in 2021, rarely appearing in public.", wiki: "https://en.wikipedia.org/wiki/Hibatullah_Akhundzada" },
headOfGovernment: { title: "Prime Minister", party: 'Taliban', name: "Hasan Akhund", since: "7 September 2021", portrait: akhund, portraitCredit: 'CREDIT_akhund', bio: "A founding member of the Taliban who was foreign minister and deputy prime minister in its first government in the 1990s. He heads the cabinet, though real authority rests with the Supreme Leader.", wiki: "https://en.wikipedia.org/wiki/Hasan_Akhund" },
power: { holders: [
{ name: "Supreme Leader", role: "Final authority", detail: "Rules by decree from Kandahar, appoints officials and judges and can overrule any ministry." },
{ name: "Religious scholars", role: "Advise and interpret", detail: "Councils of clerics around the Leader shape rules drawn from Hanafi Islamic law." },
{ name: "Cabinet", role: "Runs the ministries", detail: "Based in Kabul and led by the Prime Minister and deputies." },
{ name: "Interior and Defence ministers", role: "Control armed forces", detail: "Sirajuddin Haqqani and Muhammad Yaqoob command large networks of their own." },
{ name: "Vice and virtue ministry", role: "Enforces morals", detail: "Polices dress, behaviour and the movement of women." },
], source: { name: "Long War Journal: Taliban emir consolidates power (December 2026)", url: "https://www.longwarjournal.org/archives/2026/12/taliban-emir-consolidates-power-as-afghanistans-economic-challenges-mount.php" } },
compassRuler: { short: 'Taliban', name: 'Taliban', ideology: 'Clerical rule under strict Islamic law', color: '#3d3d3d' },
parliament: { name: 'No parliament: the appointed cabinet', seats: 29, lastElection: 'None since the Taliban took power in 2021', nextElection: 'None planned', source: { name: "Wikipedia: Government of Afghanistan", url: "https://en.wikipedia.org/wiki/Government_of_Afghanistan" }, parties: [
{ short: "PM", spectrum: 0, name: "Prime Minister", seats: 1, color: '#6b4f2a', ideology: "Appointed. There are no parties: these groups are posts, not political blocs.", inGovernment: true },
{ short: "Deputies", spectrum: 0, name: "Deputy prime ministers", seats: 2, color: '#a8854b', ideology: "Appointed by the Supreme Leader.", inGovernment: true },
{ short: "Security", spectrum: 0, name: "Interior, defence and foreign ministers", seats: 3, color: '#8c3b2e', ideology: "Appointed by the Supreme Leader.", inGovernment: true },
{ short: "Ministers", spectrum: 0, name: "Other ministers", seats: 23, color: '#4f6b7a', ideology: "Appointed, nearly all Taliban members and all men.", inGovernment: true },
] }, ideas: [
{ title: "Recognition", text: "The government seeks seats and embassies abroad. Russia recognised it in 2025; most states have not." },
{ title: "Women and girls", text: "Girls are kept out of school beyond primary level and women out of universities and many jobs. The government says its rules follow Islamic law; the United Nations calls it severe exclusion." },
{ title: "Returns", text: "Millions of Afghans have been sent or gone back from Iran and Pakistan, straining homes and jobs." },
{ title: "Conflict with Pakistan", text: "Pakistan accuses Kabul of sheltering militants who attack it, which Kabul denies. Heavy fighting and air strikes followed in 2026." },
{ title: "Hunger and aid", text: "Drought, earthquakes and cuts in foreign aid leave many families short of food." },
{ title: "Opium ban", text: "A 2022 ban cut poppy growing sharply, taking away an income many farmers relied on." },
{ title: "Water", text: "Building the Qosh Tepa canal from the Amu Darya worries neighbours downstream." },
], laws: [
{ topic: "Same-sex marriage", status: 'banned', summary: "Not recognised. Sex between people of the same sex is a serious crime that can carry severe punishment.", confidence: 'official' },
{ topic: "Abortion", status: 'restricted', summary: "Forbidden except to save the woman’s life or where the foetus is severely disabled, under rules dating from before 2021.", confidence: 'estimate' },
{ topic: "Women's rights", status: 'banned', summary: "Girls may not attend school beyond primary level, women are barred from universities and most public work, and travel and public life are tightly limited.", since: '2021', confidence: 'official' },
{ topic: "Gender self-identification", status: 'banned', summary: "There is no legal way to change one’s recorded sex.", confidence: 'estimate' },
{ topic: "Assisted dying", status: 'banned', summary: "Euthanasia and assisted suicide are forbidden.", confidence: 'estimate' },
{ topic: "Drug possession", status: 'banned', summary: "Using, holding and growing drugs are crimes punished under Islamic law.", since: '2022', confidence: 'estimate' },
{ topic: "Face coverings", status: 'restricted', summary: "Women must cover their faces in public under the morality law.", since: '2024', confidence: 'estimate' },
{ topic: "Citizenship", status: 'restricted', summary: "Passed on mainly by an Afghan father. Birth in the country alone does not usually give it.", confidence: 'estimate' },
{ topic: "Family reunification", status: 'restricted', summary: "No clear published route for foreigners to bring relatives.", confidence: 'estimate' },
{ topic: "Death penalty", status: 'legal', summary: "Used for murder and other crimes, at times carried out in public.", confidence: 'official' },
], lawSources: [
{ name: "Wikipedia: LGBT rights in Afghanistan", url: "https://en.wikipedia.org/wiki/LGBT_rights_in_Afghanistan" },
{ name: "Wikipedia: Abortion in Afghanistan", url: "https://en.wikipedia.org/wiki/Abortion_in_Afghanistan" },
{ name: "UN Women: five years after the Taliban takeover", url: "https://www.unwomen.org/en/news-stories/press-release/2026/08/five-years-after-the-taliban-takeover-the-normalization-of-the-exclusion-of-women-and-girls-in-afghanistan" },
{ name: "Wikipedia: Capital punishment in Afghanistan", url: "https://en.wikipedia.org/wiki/Capital_punishment_in_Afghanistan" },
{ name: "Wikipedia: Afghan nationality law", url: "https://en.wikipedia.org/wiki/Afghan_nationality_law" },
] };
