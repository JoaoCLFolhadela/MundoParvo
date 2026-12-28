import type { Culture } from '../../types';
import { heritage } from './heritage';
import { dress } from './dress';
// Dish and drink photos: Wikimedia Commons, credited on each
import bindaetteok from './dishes/bindaetteok.jpg';
import raengmyon from './dishes/raengmyon.jpg';
import yakgwa from './dishes/yakgwa.jpg';
import soju from './drinks/soju.jpg';
import sikhye from './drinks/sikhye.jpg';
import taedonggangBeer from './drinks/taedonggang-beer.jpg';

export const culture: Culture = {
customs: { title: 'Customs', stats: [
{ label: "Languages", value: "Korean", note: "The northern standard is based on Pyongyang speech and avoids many foreign loanwords.", confidence: "official", source: { name: "CIA World Factbook: North Korea", url: "https://raw.githubusercontent.com/factbook/factbook.json/master/east-n-southeast-asia/kn.json" } },
{ label: "National day", value: "9 September", note: "Founding of the Democratic People’s Republic in 1948.", confidence: "official", source: { name: "CIA World Factbook: North Korea", url: "https://raw.githubusercontent.com/factbook/factbook.json/master/east-n-southeast-asia/kn.json" } },
{ label: "UNESCO World Heritage sites", value: "3", year: "2026", note: "The newest, Mount Kumgang, was listed in 2025.", confidence: "official", source: { name: "Wikipedia: List of World Heritage Sites in North Korea", url: "https://en.wikipedia.org/wiki/List_of_World_Heritage_Sites_in_North_Korea" } },
] },
heritage,
dress,
gastronomy: {
about: 'Korean cooking of rice, noodles and kimchi, milder in the north, with maize and potatoes as everyday staples.',
ranking: { rank: 50, of: 100, score: 4.0, edition: '2026/27', hidden: true, source: { name: 'TasteAtlas (rank and score not read; placeholder kept hidden)', url: 'https://www.tasteatlas.com/best/cuisines' } },
dishes: [
{ course: "starter", name: "Nokdu jijim", detail: "A crisp mung bean pancake, a Pyongyang favourite.", image: bindaetteok, imageCredit: 'Korea.net / Korean Culture and Information Service, CC BY-SA 2.0' },
{ course: "main", name: "Pyongyang raengmyon", detail: "Cold buckwheat noodles in a clear, chilled broth.", image: raengmyon, imageCredit: 'wjlee4284, CC BY 2.5' },
{ course: "dessert", name: "Yakgwa", detail: "Deep-fried honey cakes of wheat flour and sesame oil, linked with Kaesong.", image: yakgwa, imageCredit: 'Korea.net / Korean Culture and Information Service, CC BY-SA 2.0' },
],
drinks: [
{ name: "Taedonggang beer", kind: "Beer", image: taedonggangBeer, frame: 'drawn', imageCredit: '', detail: "The best-known North Korean beer, brewed in Pyongyang." },
{ name: "Soju", kind: "Spirit", detail: "A clear spirit made from grain or starch, drunk with meals.", image: soju, imageCredit: 'Graham Hills, CC BY 2.0' },
{ name: "Sikhye", kind: "Soft drink", detail: "A sweet, cold rice drink served at holidays.", image: sikhye, imageCredit: 'Drpepper000, CC BY-SA 3.0' },
],
},
music: [
{ name: "Arirang", detail: "The best-loved Korean folk song, sung in many versions." },
{ name: "Folk song", detail: "Bright-voiced singing in the northwestern Sodo style." },
{ name: "Revolutionary opera", detail: "Large stage works such as Sea of Blood." },
{ name: "Pochonbo Electronic Ensemble", detail: "Synthesiser pop popular from the 1980s." },
{ name: "Moranbong Band", detail: "An all-women group formed in 2012." },
{ name: "Modernised instruments", detail: "Reworked folk instruments such as the ongnyugum harp." },
{ name: "Mass songs", detail: "Marches and anthems heard in public life." },
],
history: [
{ year: "37 BC", event: "Traditional founding date of Koguryo, which grew to rule the north and Manchuria." },
{ year: "918", event: "The Koryo dynasty is founded and soon rules from Kaesong; Korea takes its name from it." },
{ year: "1392", event: "The Choson dynasty begins, ruling for five centuries." },
{ year: "1910", event: "Japan annexes Korea." },
{ year: "1948", event: "After the division of 1945, the Democratic People’s Republic is proclaimed under Kim Il Sung." },
{ year: "1950–53", event: "The Korean War devastates the peninsula and ends in an armistice, not a peace treaty." },
{ year: "1990s", event: "Loss of Soviet support, floods and policy failures bring a deadly famine." },
{ year: "2006", event: "The first nuclear test leads to United Nations sanctions." },
],
// No published Hofstede or trust survey scores exist for North Korea: all seven scores below are estimates.
behaviour: {
source: { name: "Wikipedia: Culture of North Korea", url: "https://en.wikipedia.org/wiki/Culture_of_North_Korea" },
dimensions: [
{ id: "powerDistance", name: "Power distance", score: 85, low: "Flat, equal", high: "Hierarchical", example: "Loyalty to the leader and rank by family background shape careers." },
{ id: "individualism", name: "Individualism", score: 15, low: "Group & family first", high: "Self first", example: "Work units and neighbourhood groups organise much of daily life." },
{ id: "achievement", name: "Achievement drive", score: 45, low: "Consensus, quality of life", high: "Competition, success", example: "Praise and rewards often go to teams that beat their targets." },
{ id: "uncertainty", name: "Uncertainty avoidance", score: 75, low: "Relaxed with risk", high: "Needs rules & security", example: "Detailed rules cover travel, dress and media." },
{ id: "longTerm", name: "Long-term orientation", score: 75, low: "Tradition, quick results", high: "Pragmatic, saves", example: "Plans run for years and schooling is highly valued." },
{ id: "indulgence", name: "Indulgence", score: 25, low: "Restrained", high: "Enjoys life freely", example: "Public behaviour is reserved, though picnics and dancing mark holidays." },
{ id: "trust", name: "Trust in strangers", score: 20, low: "Careful with strangers", high: "Most people can be trusted", example: "People are reported to speak openly only with those they know well." },
],
traits: [
{ title: "Respect for elders", text: "Confucian manners still guide speech and greetings." },
{ title: "Collective life", text: "Study sessions, work drives and mass events fill the calendar." },
{ title: "Holidays", text: "Leaders’ birthdays sit beside old feasts such as the lunar new year." },
{ title: "Kimchi season", text: "Households and workplaces make winter kimchi together in late autumn." },
{ title: "Games and sport", text: "Ssirum wrestling, football and volleyball are popular." },
{ title: "Making do", text: "Market trade and home plots help many families get by." },
],
},
};
