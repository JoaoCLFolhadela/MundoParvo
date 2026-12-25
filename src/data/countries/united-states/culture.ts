import type { Culture } from '../../types';
import { heritage } from './heritage';
import { dress } from './dress';
// Dish and drink photos: Wikimedia Commons, credited on each
import chowder from './dishes/chowder.jpg';
import burger from './dishes/burger.jpg';
import pie from './dishes/pie.jpg';
import bourbon from './drinks/bourbon.jpg';
import wine from './drinks/wine.jpg';
import tea from './drinks/tea.jpg';
import rootbeer from './drinks/rootbeer.jpg';

export const culture: Culture = { customs: { title: 'Customs', stats: [
{ label: 'Languages', value: 'English', note: 'English was declared official by executive order in 2025; many states had done so before. About 13% speak Spanish at home, and hundreds of other languages are used.', confidence: 'official', source: { name: 'CIA World Factbook: United States', url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/north-america/us.json' } },
{ label: 'National day', value: '4 July', note: 'Independence Day, marking the Declaration of 1776.', confidence: 'official', source: { name: 'CIA World Factbook: United States', url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/north-america/us.json' } },
{ label: 'UNESCO World Heritage sites', value: '27', year: '2026', note: 'The newest is the Okefenokee National Wildlife Refuge, listed in 2026. The count includes sites in territories.', confidence: 'official', source: { name: 'Wikipedia: List of World Heritage Sites in the United States', url: 'https://en.wikipedia.org/wiki/List_of_World_Heritage_Sites_in_the_United_States' } },
] }, heritage: heritage, dress: dress, gastronomy: { about: 'A mix of Native American foods such as maize, beans and squash with the cooking of European, African, Asian and Latin American arrivals, with strong regional styles.', ranking: { rank: 8, of: 100, score: 4.4, edition: '2026/27', hidden: true, source: { name: 'TasteAtlas (rank and score not read; placeholder kept hidden)', url: 'https://www.tasteatlas.com/best/cuisines' } }, dishes: [
{ course: 'starter', name: 'New England clam chowder', detail: 'A thick, milky soup of clams and potatoes.', image: chowder, imageCredit: 'Jon Sullivan, Public domain' },
{ course: 'main', name: 'Hamburger', detail: 'A beef patty in a bun, the best-known American dish.', image: burger, imageCredit: 'Hongreddotbrewhouse, CC BY-SA 3.0' },
{ course: 'dessert', name: 'Apple pie', detail: 'A double-crusted fruit pie, often served with ice cream.', image: pie, imageCredit: 'Shisma, CC BY 4.0' },
], drinks: [
{ name: 'Bourbon', kind: 'Whiskey', detail: 'Made mostly from maize and aged in new charred oak; most comes from Kentucky.', image: bourbon, imageCredit: 'Decatur Wine & Spirits, CC BY 3.0' },
{ name: 'California wine', kind: 'Wine', detail: 'California makes most of the country’s wine, with Napa and Sonoma the best known.', image: wine, imageCredit: 'Stan Shebs, CC BY-SA 3.0' },
{ name: 'Iced tea', kind: 'Soft drink', detail: 'Served cold everywhere, and very sweet in the South.', image: tea, imageCredit: 'Melissa Doroquez, CC BY-SA 2.0' },
{ name: 'Root beer', kind: 'Soft drink', detail: 'A sweet fizzy drink first flavoured with sassafras root.', image: rootbeer, imageCredit: 'Markmark28, CC BY-SA 4.0' },
] }, music: [
{ name: 'Blues', detail: 'Born among Black Americans in the South, the root of much later popular music.' },
{ name: 'Jazz', detail: 'Grew up in New Orleans; Louis Armstrong and Duke Ellington made it world famous.' },
{ name: 'Country', detail: 'Rural songs with guitar and fiddle, centred on Nashville.' },
{ name: 'Rock and roll', detail: 'Arose in the 1950s, with Chuck Berry and Elvis Presley.' },
{ name: 'Hip-hop', detail: 'Started in the Bronx in the 1970s and now heard everywhere.' },
{ name: 'Broadway and film', detail: 'Musicals and film scores, from George Gershwin to John Williams.' },
], history: [
{ year: 'c. 1100', event: 'Cahokia, near today’s St Louis, is at its height.' },
{ year: '1607', event: 'Jamestown becomes the first lasting English settlement.' },
{ year: '1619', event: 'The first enslaved Africans are brought to English Virginia.' },
{ year: '1776', event: 'The thirteen colonies declare independence.' },
{ year: '1789', event: 'The Constitution takes effect and George Washington becomes the first President.' },
{ year: '1803', event: 'The Louisiana Purchase doubles the country’s size.' },
{ year: '1830', event: 'The Indian Removal Act begins the forced moves known as the Trail of Tears.' },
{ year: '1846–1848', event: 'War with Mexico brings California and the Southwest.' },
{ year: '1861–1865', event: 'Civil War; slavery is abolished.' },
{ year: '1920', event: 'Women win the vote nationwide.' },
{ year: '1929', event: 'The stock market crash opens the Great Depression.' },
{ year: '1941–1945', event: 'The country fights in the Second World War and drops atomic bombs on Japan.' },
{ year: '1964', event: 'The Civil Rights Act bans segregation and discrimination.' },
{ year: '1969', event: 'Americans walk on the Moon.' },
{ year: '1991', event: 'The Soviet Union falls, leaving one superpower.' },
{ year: '2001', event: 'Attacks on 11 September kill nearly 3,000 people.' },
{ year: '2008', event: 'A financial crisis; Barack Obama is elected the first Black President.' },
{ year: '2024', event: 'Donald Trump wins a second, non-consecutive term.' },
], behaviour: { source: { name: 'Geert Hofstede, dimension data matrix (6 dimensions)', url: 'https://geerthofstede.com/research-and-vsm/dimension-data-matrix/' }, dimensions: [
{ id: 'powerDistance', name: 'Power distance', score: 40, low: 'Flat, equal', high: 'Hierarchical', example: 'First names are normal at work, even with the boss.' },
{ id: 'individualism', name: 'Individualism', score: 91, low: 'Group & family first', high: 'Self first', example: 'Among the highest in the world: people are expected to make their own way.' },
{ id: 'achievement', name: 'Achievement drive', score: 62, low: 'Consensus, quality of life', high: 'Competition, success', example: 'Winning and success are openly celebrated; holidays are short.' },
{ id: 'uncertainty', name: 'Uncertainty avoidance', score: 46, low: 'Relaxed with risk', high: 'Needs rules & security', example: 'Comfortable with new ideas and risk, such as starting a business.' },
{ id: 'longTerm', name: 'Long-term orientation', score: 26, low: 'Tradition, quick results', high: 'Pragmatic, saves', example: 'A strong focus on quick results, with firms reporting every quarter.' },
{ id: 'indulgence', name: 'Indulgence', score: 68, low: 'Restrained', high: 'Enjoys life freely', example: 'Fun and leisure are openly enjoyed, though work takes much time.' },
{ id: 'trust', name: 'Trust in strangers', score: 37, low: 'Careful with strangers', high: 'Most people can be trusted', example: 'Fewer than four in ten say most people can be trusted, down from half a century ago.', year: '2022', note: 'Share saying "most people can be trusted" (Integrated Values Surveys).', source: { name: 'Our World in Data: self-reported trust attitudes', url: 'https://ourworldindata.org/grapher/self-reported-trust-attitudes' } },
], traits: [
{ title: 'Friendly to strangers', text: 'Small talk with people you do not know is normal.' },
{ title: 'Tipping', text: 'Restaurant staff expect a tip, commonly 15 to 20 per cent.' },
{ title: 'Thanksgiving', text: 'On the fourth Thursday of November families gather for turkey and give thanks.' },
{ title: 'Volunteering and giving', text: 'Charity and volunteering are a large part of civic life.' },
{ title: 'Sport', text: 'American football, basketball and baseball shape the calendar, including school and college teams.' },
{ title: 'Driving', text: 'Cars are central to daily life outside the largest cities.' },
] } };
