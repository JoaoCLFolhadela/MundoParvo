import type { Culture } from '../../types';
import { heritage } from './heritage';
import { dress } from './dress';
// Dish photos: Wikimedia Commons, credited in each dish's tooltip
import sodaBread from './dishes/soda-bread.jpg';
import irishStew from './dishes/irish-stew.jpg';
import barmbrack from './dishes/barmbrack.jpg';
// Drink photos: Wikimedia Commons, credited in each drink
import drinkIrishWhiskey from './drinks/irish-whiskey.jpg';
import drinkIrishCoffee from './drinks/irish-coffee.jpg';

export const culture: Culture = {
  customs: {
    title: 'Customs',
    stats: [
      {
        label: 'Languages',
        value: 'Irish and English (both official); Shelta, Ulster-Scots',
        note: 'Irish is the first official and national language by the Constitution, yet English is spoken by almost everyone. The Factbook says about 37.7% of people speak Irish, mostly as a second language; only a small share use it daily, in Gaeltacht areas of the west and south-west. Travellers speak Shelta (Cant).',
        confidence: 'official',
        source: { name: 'Constitution of Ireland, Article 8', url: 'https://www.irishstatutebook.ie/eli/cons/en/html' },
      },
      { label: 'National day', value: '17 March, St Patrick’s Day', note: 'Marks the patron saint who is said to have brought Christianity in the 5th century. A public holiday, now celebrated worldwide by the Irish diaspora.', confidence: 'official' },
      {
        label: 'UNESCO World Heritage sites',
        value: '2',
        year: '2026',
        note: 'Brú na Bóinne (1993) and Sceilg Mhichíl (1996), both cultural. Northern Ireland’s Giant’s Causeway is listed under the UK. Several more sites are on the tentative list.',
        confidence: 'official',
        source: { name: 'UNESCO World Heritage Centre, Ireland', url: 'https://whc.unesco.org/en/statesparties/ie' },
      },
    ],
  },
  heritage,
  dress,
  gastronomy: {
    about: 'Plain, hearty food from good land and sea: stews, soda bread, potatoes, salmon, oysters and butter from grass-fed cows.',
    ranking: {
      hidden: true,
      rank: 120,
      of: 120,
      score: 3.77,
      edition: '2026/27',
      source: { name: 'TasteAtlas, Irish cuisine', url: 'https://www.tasteatlas.com/ireland' },
    },
    dishes: [
      { course: 'starter', name: 'Soda bread & smoked salmon', detail: 'Brown bread raised with buttermilk and baking soda rather than yeast, baked in a round with a cross cut on top; served with butter, chowder or smoked salmon', image: sodaBread, imageCredit: 'Heather "Moria", CC BY 2.0' },
      { course: 'main', name: 'Irish stew', detail: 'Slow-cooked mutton or lamb with potatoes, onions and carrots; the national comfort dish, cooked in a pot over the fire for centuries', image: irishStew, imageCredit: 'charles Haynes, CC BY-SA 2.0' },
      { course: 'dessert', name: 'Barmbrack', detail: 'Yeasted fruit loaf of raisins and sultanas soaked in tea, eaten at Halloween when a ring baked inside is said to foretell marriage', image: barmbrack, imageCredit: 'Wikimedia Commons, CC BY-SA 3.0' },
    ],
    drinks: [
      { name: 'Guinness', kind: 'Beer', detail: 'Dublin stout brewed at St James\'s Gate since 1759' },
      { name: 'Irish whiskey', kind: 'Spirit', detail: 'Usually triple-distilled and smooth; Ireland claims to have invented whiskey', image: drinkIrishWhiskey, imageCredit: 'Hammersbach, CC BY-SA 3.0' },
      { name: 'Irish coffee', kind: 'Hot drink', detail: 'Coffee, whiskey, sugar and cream, first served at Foynes airport in 1943', image: drinkIrishCoffee, imageCredit: 'jules / stone soup, CC BY 2.0' },
    ],
  },
  music: [
    { name: 'Traditional music', detail: 'Fiddle, tin whistle, uilleann pipes, bodhrán and the harp, played in pub "sessions". Sean-nós is unaccompanied singing in Irish. Irish traditional music is a living art tied to dance and the pub.' },
    { name: 'Rock & pop', detail: 'U2, Van Morrison, Thin Lizzy, The Cranberries, Sinéad O’Connor and Hozier; Irish bands have been world stars since the 1960s.' },
    { name: 'Folk revival & Celtic', detail: 'The Dubliners, The Chieftains, Clannad and Enya brought Irish sound to the world; The Pogues mixed folk with punk.' },
    { name: 'Eurovision', detail: 'Ireland has won seven times, a record: 1970 (Dana), 1980, 1987, 1992, 1993, 1994 and 1996 (Eimear Quinn). Johnny Logan won twice.' },
    { name: 'New scene', detail: 'Post-punk Fontaines D.C., pop star CMAT, rapper Rejjie Snow, and Kneecap, who rap in Irish, lead a new wave.' },
  ],
  history: [
    { year: 'c. 3200 BC', event: 'Neolithic farmers build the passage tomb at Newgrange, older than Stonehenge and the pyramids of Giza.' },
    { year: 'c. 432', event: 'Traditional date of St Patrick’s mission, bringing Christianity; monasteries then make Ireland a centre of learning.' },
    { year: '795', event: 'Viking raids begin; Norse found Dublin as a trading port around 841.' },
    { year: '1014', event: 'High King Brian Boru defeats the Norse and their Irish allies at Clontarf, but is killed.' },
    { year: '1169', event: 'Anglo-Norman knights land, the start of eight centuries of English rule.' },
    { year: '1649–1653', event: 'Cromwell’s conquest and land confiscations; Catholic land ownership falls sharply over the next century.' },
    { year: '1801', event: 'Act of Union: Ireland joins Great Britain in the United Kingdom, ending its own parliament.' },
    { year: '1845–1852', event: 'The Great Famine: potato blight kills about a million people and drives another million to emigrate.' },
    { year: '1916', event: 'The Easter Rising in Dublin is crushed, but the execution of its leaders turns public opinion towards independence.' },
    { year: '1919–1921', event: 'War of Independence; the Anglo-Irish Treaty creates the Irish Free State and partitions the island.' },
    { year: '1922–1923', event: 'Civil War between supporters and opponents of the Treaty splits Irish politics for a century.' },
    { year: '1937', event: 'A new Constitution is adopted; the state becomes the republic "Éire", formally declared a republic in 1949.' },
    { year: '1973', event: 'Ireland joins the European Economic Community, with the UK and Denmark.' },
    { year: '1990s', event: 'The Celtic Tiger boom turns one of Europe’s poorer countries into one of its richest.' },
    { year: '1998', event: 'The Good Friday Agreement brings peace to Northern Ireland and is approved by referendums north and south.' },
    { year: '2008–2013', event: 'Banking crash and EU–IMF bailout; the economy shrinks and emigration returns.' },
    { year: '2015–2018', event: 'Voters legalise same-sex marriage (2015) and repeal the abortion ban (2018) by referendum.' },
  ],
  behaviour: {
    source: { name: 'Hofstede cultural dimensions (The Culture Factor)', url: 'https://www.theculturefactor.com/country-comparison-tool?countries=ireland' },
    dimensions: [
      { id: 'powerDistance', name: 'Power distance', score: 28, low: 'Flat, equal', high: 'Hierarchical', example: 'Bosses are on first-name terms and teasing authority is a national sport; titles count for little.' },
      { id: 'individualism', name: 'Individualism', score: 70, low: 'Group & family first', high: 'Self first', example: 'Personal ambition is respected, yet family and community, from the parish to the GAA club, remain strong.' },
      { id: 'achievement', name: 'Achievement drive', score: 68, low: 'Consensus, quality of life', high: 'Competition, success', example: 'Sport, business and storytelling reward winners, though boasting is frowned on and success is played down.' },
      { id: 'uncertainty', name: 'Uncertainty avoidance', score: 35, low: 'Relaxed with risk', high: 'Needs rules & security', example: 'Relaxed with change and improvisation: "grand" and "we’ll see" are the answers to many questions.' },
      { id: 'longTerm', name: 'Long-term orientation', score: 24, low: 'Tradition, quick results', high: 'Pragmatic, saves', example: 'Strong respect for tradition and for results now; people live in the present and are slow to plan far ahead.' },
      { id: 'indulgence', name: 'Indulgence', score: 65, low: 'Restrained', high: 'Enjoys life freely', example: 'Leisure, the pub, music and craic are central to life, whatever the weather.' },
      {
        id: 'trust',
        example: 'Around four in ten trust strangers: more than southern Europe, less than Scandinavia.',
        name: 'Trust in strangers',
        score: 37,
        low: 'Careful with strangers',
        high: 'Most people can be trusted',
        year: '2010',
        note: 'Share of people (37.3%) who say "most people can be trusted" rather than "you need to be very careful" (European Values Study 2008–2010 wave). Ireland has no figure in the 2017–2022 wave; earlier waves gave 46.8% in 1993 and 35.2% in 2004.',
        source: { name: 'Our World in Data, Trust in others (Integrated Values Surveys)', url: 'https://ourworldindata.org/grapher/self-reported-trust-attitudes' },
      },
    ],
    traits: [
      { title: 'Craic and the pub', text: 'The pub is the social centre: conversation, music and humour matter as much as the drink. The Factbook puts alcohol use at 10.9 litres of pure alcohol per capita a year (2019).' },
      { title: 'Hospitality and the cup of tea', text: 'Visitors are offered tea at once and refusing can seem rude. A chat ("the banter") comes before business.' },
      { title: 'Understatement and slagging', text: 'Praise is played down and friends tease each other. Self-mockery is a sign of warmth, boasting is not.' },
      { title: 'Emigration and the diaspora', text: 'Millions have left since the Famine; some 70 million people worldwide claim Irish ancestry, and the state keeps close ties with them.' },
      { title: 'Sport and the GAA', text: 'Gaelic football and hurling, run by the amateur Gaelic Athletic Association, are rooted in every parish; All-Ireland finals fill Croke Park, a 82,000-seat stadium. Rugby and soccer also draw big crowds.' },
      { title: 'Fading Church, lasting faith', text: 'Catholic identity shaped schools and morals, but weekly Mass attendance has fallen sharply and 14.5% now report no religion (Census 2022).' },
    ],
  },
};
