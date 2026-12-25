import type { Culture } from '../../types';
import { heritage } from './heritage';
import { dress } from './dress';
import mercimek from './dishes/mercimek.jpg';
import iskender from './dishes/iskender.jpg';
import baklava from './dishes/baklava.jpg';
import raki from './drinks/raki.jpg';
import ayran from './drinks/ayran.jpg';
import cay from './drinks/cay.jpg';
import kahve from './drinks/kahve.jpg';

export const culture: Culture = { customs: { title: 'Customs', stats: [
{ label: 'Languages', value: 'Turkish', note: 'The official language. Kurdish is widely spoken in the southeast.', confidence: 'official', source: { name: 'CIA World Factbook: Turkey', url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/middle-east/tu.json' } },
{ label: 'National day', value: '29 October', note: 'Republic Day, marking the founding of the republic in 1923.', confidence: 'official', source: { name: 'CIA World Factbook: Turkey', url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/middle-east/tu.json' } },
{ label: 'UNESCO World Heritage sites', value: '22', year: '2026', note: 'The newest listed is Sardis, in 2025.', confidence: 'official', source: { name: 'Wikipedia: List of World Heritage Sites in Turkey', url: 'https://en.wikipedia.org/wiki/List_of_World_Heritage_Sites_in_Turkey' } }
] }, heritage: heritage, dress: dress, gastronomy: { about: 'Built on wheat, yoghurt, olive oil, lamb and vegetables, shaped by Central Asian roots and the Ottoman palace kitchens.', ranking: { rank: 10, of: 100, score: 4.3, edition: '2026/27', hidden: true, source: { name: 'TasteAtlas (rank and score not read; placeholder kept hidden)', url: 'https://www.tasteatlas.com/best/cuisines' } }, dishes: [
{ course: 'starter', name: 'Mercimek soup', detail: 'Smooth red lentil soup with lemon and chili butter, served everywhere.', image: mercimek, imageCredit: 'Roland Unger, CC BY-SA 3.0' },
{ course: 'main', name: 'İskender kebab', detail: 'Thin döner meat over bread with tomato sauce, yoghurt and sizzling butter, from Bursa.', image: iskender, imageCredit: 'Garrett Ziegler, CC BY-SA 4.0' },
{ course: 'dessert', name: 'Baklava', detail: 'Layers of thin pastry with nuts and syrup; Gaziantep’s pistachio version is famous.', image: baklava, imageCredit: 'Sakaman, CC BY-SA 4.0' }
], drinks: [
{ name: 'Rakı', kind: 'Spirit', detail: 'Aniseed spirit that turns milky with water, drunk with meze.', image: raki, imageCredit: 'Garrett Ziegler, CC BY-SA 4.0' },
{ name: 'Ayran', kind: 'Soft drink', detail: 'Cold salted yoghurt drink.', image: ayran, imageCredit: 'Mavigogun, CC BY-SA 3.0' },
{ name: 'Turkish tea', kind: 'Hot drink', detail: 'Strong black tea in small tulip-shaped glasses.', image: cay, imageCredit: 'henribergius, CC BY-SA 2.0' },
{ name: 'Turkish coffee', kind: 'Hot drink', detail: 'Very fine coffee boiled in a small pot, grounds and all.', image: kahve, imageCredit: 'Eaeeae, CC BY-SA 3.0' }
] }, music: [
{ name: 'Turkish folk', detail: 'Songs of the villages, led by the long-necked bağlama.' },
{ name: 'Ottoman classical', detail: 'Court music built on makam modes.' },
{ name: 'Mevlevi music', detail: 'Reed flute and chant for the whirling dervishes.' },
{ name: 'Anatolian rock', detail: 'Folk tunes with electric guitars, from Barış Manço to Erkin Koray.' },
{ name: 'Arabesk', detail: 'Melancholy songs of migrants to the big cities.' },
{ name: 'Turkish pop', detail: 'Sezen Aksu and Tarkan are its best-known stars.' }
], history: [
{ year: 'c. 9500 BC', event: 'People raise the stone pillars of Göbekli Tepe.' },
{ year: 'c. 1600 BC', event: 'The Hittites build a powerful kingdom in Anatolia.' },
{ year: '330', event: 'Constantine makes Byzantium, later Constantinople, an imperial capital.' },
{ year: '1071', event: 'The Seljuk Turks defeat the Byzantines at Manzikert and spread into Anatolia.' },
{ year: 'c. 1299', event: 'Osman founds the Ottoman state.' },
{ year: '1453', event: 'Mehmed II takes Constantinople.' },
{ year: '1520–1566', event: 'The empire peaks under Suleiman the Magnificent.' },
{ year: '1839', event: 'The Tanzimat reforms begin to modernise the state.' },
{ year: '1915', event: 'Mass deportations and killings of Armenians begin; many historians and states call it genocide, which Turkey rejects.' },
{ year: '1923', event: 'Mustafa Kemal Atatürk proclaims the Republic.' },
{ year: '1928', event: 'The Latin alphabet replaces the Arabic script.' },
{ year: '1952', event: 'Turkey joins NATO.' },
{ year: '1980', event: 'A military coup suspends democracy.' },
{ year: '2002', event: 'The Justice and Development Party wins power.' },
{ year: '2016', event: 'A coup attempt fails and is followed by mass purges.' },
{ year: '2018', event: 'The presidential system takes effect.' },
{ year: '2023', event: 'Huge earthquakes strike the southeast.' }
], behaviour: { source: { name: 'Geert Hofstede, dimension data matrix (6 dimensions)', url: 'https://geerthofstede.com/research-and-vsm/dimension-data-matrix/' }, dimensions: [
{ id: 'powerDistance', name: 'Power distance', score: 66, low: 'Flat, equal', high: 'Hierarchical', example: 'Age and rank are addressed with respect.' },
{ id: 'individualism', name: 'Individualism', score: 37, low: 'Group & family first', high: 'Self first', example: 'Family ties weigh heavily in big decisions.' },
{ id: 'achievement', name: 'Achievement drive', score: 45, low: 'Consensus, quality of life', high: 'Competition, success', example: 'Harmony matters alongside getting ahead.' },
{ id: 'uncertainty', name: 'Uncertainty avoidance', score: 85, low: 'Relaxed with risk', high: 'Needs rules & security', example: 'People like clear rules, rituals and safety.' },
{ id: 'longTerm', name: 'Long-term orientation', score: 46, low: 'Tradition, quick results', high: 'Pragmatic, saves', example: 'Custom and practicality are balanced.' },
{ id: 'indulgence', name: 'Indulgence', score: 49, low: 'Restrained', high: 'Enjoys life freely', example: 'Enjoyment and restraint sit side by side.' },
{ id: 'trust', name: 'Trust in strangers', score: 14, low: 'Careful with strangers', high: 'Most people can be trusted', year: '2018', note: 'Share saying "most people can be trusted" (Integrated Values Surveys), rounded.', example: 'Trust is kept mostly for family and close circles.', source: { name: 'Our World in Data: self-reported trust attitudes', url: 'https://ourworldindata.org/grapher/self-reported-trust-attitudes' } }
], traits: [
{ title: 'Hospitality', text: 'A guest is offered tea, and usually food.' },
{ title: 'Respect for elders', text: 'Younger people may kiss an elder’s hand at holidays.' },
{ title: 'Tea breaks', text: 'Glasses of tea punctuate work, shopping and talk.' },
{ title: 'Football', text: 'Galatasaray, Fenerbahçe and Beşiktaş inspire fierce loyalty.' },
{ title: 'Hammam', text: 'Bathhouses remain a social custom.' },
{ title: 'Atatürk', text: 'The founder’s portrait is found almost everywhere.' }
] } };
