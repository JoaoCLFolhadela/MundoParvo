import type { Culture, Source } from '../../types';
import { heritage } from './heritage';
import { dress } from './dress';
// Dish and drink photos: Wikimedia Commons, credited on each
import carimanolas from './dishes/carimanolas.jpg';
import sancocho from './dishes/sancocho.jpg';
import cocadas from './dishes/cocadas.jpg';
import seco from './drinks/seco.jpg';
import chicheme from './drinks/chicheme.jpg';
import geisha from './drinks/geisha.jpg';

const FB: Source = { name: 'CIA World Factbook: Panama', url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/central-america-n-caribbean/pm.json' };

export const culture: Culture = { customs: { title: 'Customs', stats: [
{ label: 'Languages', value: 'Spanish', note: 'The official language. Indigenous languages such as Ngäbere and Guna are spoken, and English is common in business and on parts of the Caribbean coast.', confidence: 'official', source: FB },
{ label: 'National day', value: '3 November', note: 'Separation from Colombia in 1903.', confidence: 'official', source: FB },
{ label: 'UNESCO World Heritage sites', value: '6', year: '2026', note: 'Three cultural and three natural. The newest, the old route across the isthmus, was listed in 2025.', confidence: 'official', source: { name: 'Wikipedia: List of World Heritage Sites in Panama', url: 'https://en.wikipedia.org/wiki/List_of_World_Heritage_Sites_in_Panama' } },
] }, heritage: heritage, dress: dress, gastronomy: { about: 'Rice, maize, plantains, cassava and seafood, shaped by Indigenous, Spanish, African, Caribbean and Chinese cooking.', ranking: { rank: 50, of: 100, score: 4.0, edition: '2026/27', hidden: true, source: { name: 'TasteAtlas (rank and score not read; placeholder kept hidden)', url: 'https://www.tasteatlas.com/best/cuisines' } }, dishes: [
{ course: 'starter', name: 'Carimañolas', detail: 'Torpedo-shaped cassava fritters filled with seasoned meat or cheese, a breakfast favourite.', image: carimanolas, imageCredit: 'Jdvillalobos, CC BY 3.0' },
{ course: 'main', name: 'Sancocho', detail: 'Chicken soup with yam and culantro, the national dish.', image: sancocho, imageCredit: 'Daguerreroa, CC BY-SA 4.0' },
{ course: 'dessert', name: 'Cocadas', detail: 'Chewy coconut sweets cooked with brown cane sugar.', image: cocadas, imageCredit: 'Deparpor, CC BY-SA 3.0' },
], drinks: [
{ name: 'Seco', kind: 'Spirit', detail: 'A clear sugarcane spirit, often mixed with milk or juice.', image: seco, frame: 'drawn', imageCredit: '' },
{ name: 'Chicheme', kind: 'Maize drink', detail: 'A thick, sweet drink of cracked maize, milk and cinnamon.', image: chicheme, imageCredit: 'Editor161994, CC BY-SA 4.0' },
{ name: 'Geisha coffee', kind: 'Hot drink', detail: 'A prized, flowery coffee grown in the Boquete highlands.', image: geisha, frame: 'drawn', imageCredit: '' },
] }, music: [
{ name: 'Tamborito', detail: 'Drums, hand clapping and call-and-response singing; the national dance.' },
{ name: 'Cumbia', detail: 'A circle dance with its own Panamanian style.' },
{ name: 'Mejorana', detail: 'Country songs played on a small five-string guitar.' },
{ name: 'Típico', detail: 'Accordion dance music from the interior.' },
{ name: 'Reggae en español', detail: 'Spanish-language reggae pioneered in Panama, a root of reggaeton.' },
{ name: 'Salsa', detail: 'Rubén Blades is its best-known Panamanian voice.' },
{ name: 'Jazz', detail: 'Pianist Danilo Pérez leads a lively scene.' },
], history: [
{ year: '1513', event: 'Vasco Núñez de Balboa crosses the isthmus and sees the Pacific.' },
{ year: '1519', event: 'Panama City is founded on the Pacific coast.' },
{ year: '1671', event: 'Henry Morgan’s raiders sack the city, which is later rebuilt nearby.' },
{ year: '1821', event: 'Independence from Spain; Panama joins Gran Colombia.' },
{ year: '1903', event: 'Panama separates from Colombia with United States backing.' },
{ year: '1914', event: 'The Panama Canal opens.' },
{ year: '1989', event: 'United States forces invade and remove Manuel Noriega.' },
{ year: '1999', event: 'The canal passes into Panamanian hands.' },
], // Hofstede publishes four scores for Panama (power distance, individualism, achievement, uncertainty).
// Long-term orientation, indulgence and trust in strangers have no published score found: they are estimates.
behaviour: { source: { name: 'Geert Hofstede scores, via Cyborlink', url: 'https://cyborlink.com/besite/panama.htm' }, dimensions: [
{ id: 'powerDistance', name: 'Power distance', score: 95, low: 'Flat, equal', high: 'Hierarchical', example: 'Rank and seniority are widely accepted.' },
{ id: 'individualism', name: 'Individualism', score: 11, low: 'Group & family first', high: 'Self first', example: 'Loyalty to family and close groups comes first.' },
{ id: 'achievement', name: 'Achievement drive', score: 44, low: 'Consensus, quality of life', high: 'Competition, success', example: 'Good relations matter as much as winning.' },
{ id: 'uncertainty', name: 'Uncertainty avoidance', score: 86, low: 'Relaxed with risk', high: 'Needs rules & security', example: 'People prefer clear rules and familiar ways.' },
{ id: 'longTerm', name: 'Long-term orientation', score: 30, low: 'Tradition, quick results', high: 'Pragmatic, saves', example: 'Tradition and present needs weigh heavily.' },
{ id: 'indulgence', name: 'Indulgence', score: 75, low: 'Restrained', high: 'Enjoys life freely', example: 'Festivals, music and dancing are openly enjoyed.' },
{ id: 'trust', name: 'Trust in strangers', score: 15, low: 'Careful with strangers', high: 'Most people can be trusted', example: 'Trust tends to stay within family and friends.' },
], traits: [
{ title: 'Carnival', text: 'Before Lent the country stops for parades, queens and street dousing with water.' },
{ title: 'Crossroads', text: 'People from many continents came to build the railway and canal, and stayed.' },
{ title: 'Easy warmth', text: 'Friendly greetings and a relaxed sense of time are common.' },
{ title: 'Baseball and boxing', text: 'Both are passions; Roberto Durán is a national hero.' },
{ title: 'Village festivals', text: 'Saints’ days fill the towns of the interior with pollera parades and drums.' },
{ title: 'Family ties', text: 'Relatives stay close and help one another.' },
] } };
