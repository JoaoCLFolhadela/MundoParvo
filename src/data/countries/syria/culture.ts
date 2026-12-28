import type { Culture, Source } from '../../types';
import { heritage } from './heritage';
import { dress } from './dress';
import muhammara from './dishes/muhammara.jpg';
import kibbeh from './dishes/kibbeh.jpg';
import halawetjibn from './dishes/halawetjibn.jpg';
import arak from './drinks/arak.jpg';
import mate from './drinks/mate.jpg';
import jallab from './drinks/jallab.jpg';

const FB: Source = { name: 'CIA World Factbook: Syria', url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/middle-east/sy.json' };

export const culture: Culture = {
customs: { title: 'Customs', stats: [
{ label: 'Languages', value: 'Arabic', note: 'The official language. A 2026 decree recognised Kurdish as a national language; Armenian, Aramaic and Circassian are also spoken.', confidence: 'official', source: FB },
{ label: 'National day', value: '17 April', note: 'Evacuation Day, when the last French troops left in 1946. 8 December now also marks the fall of Assad.', confidence: 'official', source: FB },
{ label: 'UNESCO World Heritage sites', value: '6', year: '2026', note: 'All are listed as in danger.', confidence: 'official', source: { name: 'UNESCO: Syria', url: 'https://whc.unesco.org/en/statesparties/sy' } },
] },
heritage,
dress,
gastronomy: {
about: 'A Levantine kitchen of bulgur, chickpeas, olive oil and yoghurt, with Aleppo famous for spice and variety.',
ranking: { rank: 50, of: 100, score: 4.0, edition: '2026/27', hidden: true, source: { name: 'TasteAtlas (rank and score not read; placeholder kept hidden)', url: 'https://www.tasteatlas.com/best/cuisines' } },
dishes: [
{ course: 'starter', name: 'Muhammara', detail: 'A red dip from Aleppo of roasted peppers, walnuts and pomegranate molasses.', image: muhammara, imageCredit: 'Krista, CC BY 2.0' },
{ course: 'main', name: 'Kibbeh', detail: 'Bulgur and minced meat, stuffed and fried, baked or cooked in yoghurt.', image: kibbeh, imageCredit: 'Bazel, CC BY-SA 3.0' },
{ course: 'dessert', name: 'Halawet el-jibn', detail: 'Soft cheese and semolina rolls filled with cream, from Hama and Homs.', image: halawetjibn, imageCredit: '' },
],
drinks: [
{ name: 'Arak', kind: 'Spirit', detail: 'Aniseed spirit that turns milky with water.', image: arak, imageCredit: 'Preacher lad, CC BY-SA 4.0' },
{ name: 'Mate', kind: 'Hot drink', detail: 'South American herb tea, brought home by emigrants and shared at length.', image: mate, imageCredit: 'No machine-readable author provided. Jorgealfonso assumed (b, CC BY-SA 2.5' },
{ name: 'Jallab', kind: 'Soft drink', detail: 'Iced date or grape syrup with rose water and pine nuts.', image: jallab, imageCredit: 'Adam Jung, CC BY 2.0' },
],
},
music: [
{ name: 'Muwashshah', detail: 'Old sung poetry, cherished in Aleppo.' },
{ name: 'Qudud Halabiya', detail: 'Songs of Aleppo, on UNESCO’s list of living heritage.' },
{ name: 'Tarab', detail: 'Long, emotional singing; Sabah Fakhri was its Aleppo master.' },
{ name: 'Dabke', detail: 'A stamping line dance at weddings.' },
{ name: 'Sufi chant', detail: 'Devotional song and whirling in the Damascus tradition.' },
{ name: 'Modern song', detail: 'Stars such as Asmahan, George Wassouf and Omar Souleyman.' },
],
history: [
{ year: 'c. 2400 BC', event: 'The city of Ebla rules a rich kingdom in the north.' },
{ year: '64 BC', event: 'Rome makes Syria a province.' },
{ year: '661', event: 'Damascus becomes the capital of the Umayyad caliphate.' },
{ year: '1516', event: 'The Ottomans take Syria and hold it for four centuries.' },
{ year: '1920', event: 'France takes control under a League of Nations mandate.' },
{ year: '1946', event: 'Full independence as the last French troops leave.' },
{ year: '2011', event: 'Protests against Bashar al-Assad are crushed and become a long civil war.' },
{ year: '2024', event: 'A rebel offensive takes Damascus and Assad flees, ending his family’s rule since 1970.' },
],
// Temperament scores, 28 Dec 2026. Estimates: Hofstede publishes no full set for Syria; these follow
// the Arab countries group and neighbours. Long-term leans on the World Values Survey based figure.
// Trust: no Integrated Values Survey of Syria; judged from Iraq, Jordan and Lebanon.
behaviour: {
source: { name: 'Geert Hofstede, dimension data matrix (6 dimensions)', url: 'https://geerthofstede.com/research-and-vsm/dimension-data-matrix/' },
dimensions: [
{ id: 'powerDistance', name: 'Power distance', score: 80, low: 'Flat, equal', high: 'Hierarchical', example: 'Age, rank and title command respect.' },
{ id: 'individualism', name: 'Individualism', score: 35, low: 'Group & family first', high: 'Self first', example: 'Family is the first source of help and a shared reputation.' },
{ id: 'achievement', name: 'Achievement drive', score: 52, low: 'Consensus, quality of life', high: 'Competition, success', example: 'Trade and standing matter, as do ties and courtesy.' },
{ id: 'uncertainty', name: 'Uncertainty avoidance', score: 60, low: 'Relaxed with risk', high: 'Needs rules & security', example: 'Custom gives security, and years of war taught people to improvise.' },
{ id: 'longTerm', name: 'Long-term orientation', score: 30, low: 'Tradition, quick results', high: 'Pragmatic, saves', example: 'Tradition carries great weight.' },
{ id: 'indulgence', name: 'Indulgence', score: 34, low: 'Restrained', high: 'Enjoys life freely', example: 'Duty and restraint often come before pleasure.' },
{ id: 'trust', name: 'Trust in strangers', score: 12, low: 'Careful with strangers', high: 'Most people can be trusted', note: 'No survey of Syria was found; the mark follows neighbouring countries.', example: 'Trust runs mainly through family, neighbours and known names.', source: { name: 'Our World in Data: self-reported trust attitudes (neighbouring countries)', url: 'https://ourworldindata.org/grapher/self-reported-trust-attitudes' } },
],
traits: [
{ title: 'Hospitality', text: 'A visitor is offered coffee or a meal before any business.' },
{ title: 'Trade', text: 'Aleppo and Damascus merchants are famed for long practice in the souk.' },
{ title: 'Family', text: 'Large families stay close, even spread across the world.' },
{ title: 'Faiths side by side', text: 'Mosques and churches of many branches share old quarters.' },
{ title: 'Storytelling', text: 'Café storytellers and television dramas are much loved.' },
{ title: 'Sweets', text: 'Calls and feasts come with pastries from well-known shops.' },
],
},
};
