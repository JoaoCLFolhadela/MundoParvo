import type { Culture } from '../../types';
import { heritage } from './heritage';
import { dress } from './dress';
// Dish and drink photos: Wikimedia Commons, credited on each
import mashakik from './dishes/mashakik.jpg';
import shuwa from './dishes/shuwa.jpg';
import halwa from './dishes/halwa.jpg';
import kahwa from './drinks/kahwa.jpg';
import laban from './drinks/laban.jpg';
import karak from './drinks/karak.jpg';

export const culture: Culture = {
customs: { title: 'Customs', stats: [
{"label": "Languages", "value": "Arabic", "note": "The official language. English, Baluchi, Swahili, Urdu and other South Asian languages are also heard.", "confidence": "official", "source": {"name": "CIA World Factbook: Oman", "url": "https://raw.githubusercontent.com/factbook/factbook.json/master/middle-east/mu.json"}},
{"label": "National day", "value": "20 November", "note": "Marks the founding of the ruling Al Said dynasty.", "confidence": "official", "source": {"name": "Wikipedia: Public holidays in Oman", "url": "https://en.wikipedia.org/wiki/Public_holidays_in_Oman"}},
{"label": "UNESCO World Heritage sites", "value": "5", "year": "2026", "note": "All cultural.", "confidence": "official", "source": {"name": "Wikipedia: List of World Heritage Sites in Oman", "url": "https://en.wikipedia.org/wiki/List_of_World_Heritage_Sites_in_Oman"}},
] },
heritage,
dress,
gastronomy: {
about: 'Arabian cooking built on rice, fish, meat and dates, with spices from trade with India and East Africa.',
ranking: { rank: 50, of: 100, score: 4.0, edition: '2026/27', hidden: true, source: { name: 'TasteAtlas (rank and score not read; placeholder kept hidden)', url: 'https://www.tasteatlas.com/best/cuisines' } },
dishes: [
{ course: 'starter', name: "Mashakik", detail: "Small skewers of marinated meat grilled over charcoal.", image: mashakik, imageCredit: 'CREDIT_mashakik' },
{ course: 'main', name: "Shuwa", detail: "Spiced meat wrapped in leaves and slowly roasted in a pit for feasts.", image: shuwa, imageCredit: 'CREDIT_shuwa' },
{ course: 'dessert', name: "Omani halwa", detail: "A sticky sweet of starch, sugar, ghee, saffron and rose water.", image: halwa, imageCredit: 'CREDIT_halwa' },
],
drinks: [
{ name: "Kahwa", kind: 'Hot drink', detail: "Coffee with cardamom, poured for guests and taken with dates.", image: kahwa, imageCredit: 'CREDIT_kahwa' },
{ name: "Laban", kind: 'Soft drink', detail: "Salty, tangy buttermilk that cools the body.", image: laban, imageCredit: 'CREDIT_laban' },
{ name: "Karak tea", kind: 'Hot drink', detail: "Strong milk tea with cardamom, bought at roadside stalls.", image: karak, imageCredit: 'CREDIT_karak' },
],
},
music: [{"name": "Al-Razha", "detail": "A men’s sword dance with drums and chanted poetry."}, {"name": "Al-Azi", "detail": "Proud poetry recited by a soloist, answered by a group."}, {"name": "Al-Barah", "detail": "Dancers with daggers move to drums and pipes."}, {"name": "Liwa", "detail": "A dance with East African roots, led by a reed pipe."}, {"name": "Sea songs", "detail": "Sailors’ chants that kept time on the dhows."}, {"name": "Royal Oman Symphony Orchestra", "detail": "A Western-style orchestra founded under Sultan Qaboos."}],
history: [{"year": "1650", "event": "Omanis drive the Portuguese out of Muscat."}, {"year": "1698", "event": "Oman takes Mombasa and builds a sea power in East Africa."}, {"year": "1744", "event": "The Al Said dynasty comes to power."}, {"year": "1840", "event": "Sultan Said makes Zanzibar his main seat."}, {"year": "1970", "event": "Qaboos replaces his father and begins rapid modernisation."}, {"year": "1975", "event": "The long war in Dhofar is won."}, {"year": "2020", "event": "Haitham succeeds Qaboos."}, {"year": "2021", "event": "A new basic law creates the post of crown prince."}],
behaviour: {
source: { name: 'Hofstede scores for the Arab countries group', url: 'https://en.wikipedia.org/wiki/Hofstede%27s_cultural_dimensions_theory' },
// No Hofstede scores are published for Oman alone: these are estimates from the Arab countries
// group. Trust is an estimate too, judged from Gulf neighbours' survey results.
dimensions: [{"id": "powerDistance", "name": "Power distance", "score": 80, "low": "Flat, equal", "high": "Hierarchical", "note": "Based on the shared figure for a group of Arab countries.", "example": "Rank, age and family standing carry great weight."}, {"id": "individualism", "name": "Individualism", "score": 38, "low": "Group & family first", "high": "Self first", "note": "Based on the shared figure for a group of Arab countries.", "example": "Family and tribal ties shape marriage, work and favours."}, {"id": "achievement", "name": "Achievement drive", "score": 53, "low": "Consensus, quality of life", "high": "Competition, success", "note": "Based on the shared figure for a group of Arab countries.", "example": "Ambition sits beside a taste for agreement and modesty."}, {"id": "uncertainty", "name": "Uncertainty avoidance", "score": 68, "low": "Relaxed with risk", "high": "Needs rules & security", "note": "Based on the shared figure for a group of Arab countries.", "example": "Custom and clear rules are relied on."}, {"id": "longTerm", "name": "Long-term orientation", "score": 23, "low": "Tradition, quick results", "high": "Pragmatic, saves", "note": "Based on the shared figure for a group of Arab countries.", "example": "Tradition and religion are strong guides."}, {"id": "indulgence", "name": "Indulgence", "score": 34, "low": "Restrained", "high": "Enjoys life freely", "note": "Based on the shared figure for a group of Arab countries.", "example": "Public manners are restrained, though hosting is generous."}, {"id": "trust", "name": "Trust in strangers", "score": 30, "low": "Careful with strangers", "high": "Most people can be trusted", "note": "Based on surveys in nearby Gulf countries.", "example": "Trust rests first on family and circle."}],
traits: [{"title": "Hospitality", "text": "Guests are offered coffee, dates and halwa."}, {"title": "Courtesy", "text": "Calm, polite speech is prized."}, {"title": "Frankincense", "text": "Its smoke scents homes and clothes."}, {"title": "Seafaring", "text": "Dhows once carried Omanis to India and Africa."}, {"title": "Camel racing", "text": "Races and camel care remain a source of pride."}, {"title": "Tolerance", "text": "Ibadi, Sunni and Shia Muslims live side by side."}],
},
};
