import type { Culture } from '../../types';
import { heritage } from './heritage';
import { dress } from './dress';
// Dish photos: Wikimedia Commons, credited in each dish's tooltip
import scotchEgg from './dishes/scotch-egg.jpg';
import fishAndChips from './dishes/fish-and-chips.jpg';
import stickyToffee from './dishes/sticky-toffee-pudding.jpg';
// Drink photos: Wikimedia Commons, credited in each drink
import drinkTea from './drinks/tea.jpg';
import drinkScotch from './drinks/scotch.jpg';
import drinkCaskAle from './drinks/cask-ale.jpg';

export const culture: Culture = {
    customs: {
      title: 'Customs',
      stats: [
        {
          label: 'Languages',
          value: 'English; Welsh, Scottish Gaelic, Scots, Irish, Cornish, Ulster Scots',
          note: 'English is the de facto language everywhere. Welsh is an official language in Wales, with about one in five people speaking it. Under the European Charter for Regional or Minority Languages (ratified 2001) the UK protects Welsh, Scottish Gaelic, Irish, Scots, Ulster Scots and Cornish. British Sign Language was recognised in law in 2022.',
          confidence: 'official',
          source: { name: 'Council of Europe, European Charter for Regional or Minority Languages: United Kingdom', url: 'https://www.coe.int/en/web/european-charter-regional-or-minority-languages/united-kingdom' },
        },
        {
          label: 'National day',
          value: 'None; each nation has its own',
          note: 'Wales: St David’s Day, 1 March. Ireland and Northern Ireland: St Patrick’s Day, 17 March. England: St George’s Day, 23 April. Scotland: St Andrew’s Day, 30 November. The King’s official birthday is marked each June with Trooping the Colour.',
          confidence: 'official',
        },
        {
          label: 'UNESCO World Heritage sites',
          value: '35',
          year: '2026',
          note: 'Includes four in the overseas territories (Bermuda, Gibraltar, Pitcairn and St Helena/Tristan da Cunha). The newest, the Flow Country, was added in 2024, and Gracehill (as part of the Moravian Church Settlements) the same year.',
          confidence: 'official',
          source: { name: 'Wikipedia, World Heritage Sites in the United Kingdom (from the UNESCO list)', url: 'https://en.wikipedia.org/wiki/List_of_World_Heritage_Sites_in_the_United_Kingdom' },
        },
      ],
    },
    heritage,
    dress,
    gastronomy: {
      about: 'Roasts, pies, fish and chips, the full breakfast and afternoon tea, now joined by curry and food from across the old empire.',
      ranking: {
        rank: 36,
        of: 100,
        score: 4.18,
        edition: '2026/27',
        source: { name: 'TasteAtlas, 100 Best Cuisines in the World', url: 'https://www.tasteatlas.com/best/cuisines' },
      },
      dishes: [
        { course: 'starter', name: 'Scotch egg', detail: 'A boiled egg wrapped in sausage meat and breadcrumbs, then fried, eaten cold at pubs and picnics', image: scotchEgg, imageCredit: 'Natus, CC BY-SA 3.0' },
        { course: 'main', name: 'Fish and chips', detail: 'Battered fried cod or haddock with thick-cut chips, mushy peas and vinegar; the classic British takeaway, served in newspaper in the past', image: fishAndChips, imageCredit: 'Matthias Meckel, CC BY-SA 4.0' },
        { course: 'dessert', name: 'Sticky toffee pudding', detail: 'Moist date sponge drowned in toffee sauce and served with custard or ice cream; a 20th-century favourite of English country-house cooking', image: stickyToffee, imageCredit: 'HarshLight, CC BY 2.0' },
      ],
      drinks: [
        { name: 'Tea', kind: 'Hot drink', detail: 'Black tea with milk, about 100 million cups a day', image: drinkTea, imageCredit: 'Vanderdecken, Public domain' },
        { name: 'Scotch whisky', kind: 'Spirit', detail: 'Malt and blended whiskies aged three years or more in Scotland', image: drinkScotch, imageCredit: 'Sansvase, CC BY-SA 3.0' },
        { name: 'Cask ale', kind: 'Beer', detail: 'Unfiltered bitter served by hand pump in pubs', image: drinkCaskAle, imageCredit: 'Jongleur100, Public domain' },
      ],
    },
    music: [
      { name: 'Classical & choral', detail: 'Purcell, Handel (naturalised in London), Elgar, Vaughan Williams and Britten. The Proms at the Royal Albert Hall and cathedral choirs keep the tradition alive.' },
      { name: 'Rock & pop', detail: 'The Beatles and the British Invasion of the 1960s, then the Rolling Stones, Led Zeppelin, Pink Floyd, Queen and David Bowie, with Britpop (Oasis, Blur) in the 1990s.' },
      { name: 'Folk & Celtic', detail: 'Ballads, sea shanties, Scottish pipes and fiddles, Irish traditional music in the north and the Welsh harp.' },
      { name: 'Choirs & brass bands', detail: 'Welsh male voice choirs and the national Eisteddfod, plus colliery brass bands in the north of England.' },
      { name: 'Electronic & street', detail: 'Rave, drum and bass, UK garage, grime and dubstep grew out of London, Bristol and Manchester clubs.' },
      { name: 'Modern pop', detail: 'Global stars include Adele, Ed Sheeran, Dua Lipa and Harry Styles; the BRIT Awards and Glastonbury are the main stages.' },
    ],
    history: [
      { year: '43', event: 'Roman invasion under Emperor Claudius; Britannia is a Roman province for nearly four centuries.' },
      { year: '1066', event: 'William of Normandy defeats King Harold at Hastings and conquers England.' },
      { year: '1215', event: 'King John seals Magna Carta at Runnymede, limiting royal power.' },
      { year: '1536–1543', event: 'Acts of Union bring Wales fully under English law.' },
      { year: '1534', event: 'Henry VIII breaks with Rome and founds the Church of England.' },
      { year: '1603', event: 'James VI of Scotland also becomes James I of England: the Crowns are united.' },
      { year: '1649', event: 'Charles I is executed after the Civil War; England is a republic until 1660.' },
      { year: '1688–1689', event: 'The Glorious Revolution and the Bill of Rights make Parliament supreme over the Crown.' },
      { year: '1707', event: 'Acts of Union merge England and Scotland into the Kingdom of Great Britain.' },
      { year: 'c. 1760–1840', event: 'The Industrial Revolution starts in Britain, with steam, factories and railways.' },
      { year: '1801', event: 'Union with Ireland creates the United Kingdom of Great Britain and Ireland.' },
      { year: '1815', event: 'Wellington defeats Napoleon at Waterloo; Britain becomes the leading world power.' },
      { year: '1914–1918', event: 'First World War: about 700,000 British dead. In 1922 most of Ireland leaves; Northern Ireland stays.' },
      { year: '1939–1945', event: 'Britain stands against Nazi Germany in the Second World War, and wins with its allies.' },
      { year: '1948', event: 'The National Health Service is founded, free at the point of use.' },
      { year: '1973', event: 'The UK joins the European Economic Community.' },
      { year: '1998', event: 'Good Friday Agreement ends most of the Troubles in Northern Ireland; Scotland and Wales get devolved parliaments in 1999.' },
      { year: '2016–2020', event: 'A referendum votes 52% to 48% to leave the EU; the UK leaves on 31 January 2020.' },
      { year: '2022', event: 'Queen Elizabeth II dies after 70 years on the throne; Charles III becomes King.' },
      { year: '2026', event: 'Keir Starmer resigns after local-election losses; Andy Burnham becomes prime minister on 20 July.' },
    ],
    behaviour: {
      source: { name: 'Hofstede cultural dimensions (The Culture Factor)', url: 'https://www.theculturefactor.com/country-comparison-tool?countries=united+kingdom' },
      dimensions: [
        { id: 'powerDistance', name: 'Power distance', score: 35, low: 'Flat, equal', high: 'Hierarchical', example: 'First names with the boss and a mocking tone about politicians are normal, even though the monarchy and class still matter.' },
        { id: 'individualism', name: 'Individualism', score: 89, low: 'Group & family first', high: 'Self first', example: 'Children are taught to be independent and leave home early; privacy and personal choice come first.' },
        { id: 'achievement', name: 'Achievement drive', score: 66, low: 'Consensus, quality of life', high: 'Competition, success', example: 'Competition and results count in school, sport and work, though showing off is frowned on.' },
        { id: 'uncertainty', name: 'Uncertainty avoidance', score: 35, low: 'Relaxed with risk', high: 'Needs rules & security', example: 'No written constitution and a "muddle through" habit: rules bend to fit the case, and plans change late.' },
        { id: 'longTerm', name: 'Long-term orientation', score: 51, low: 'Tradition, quick results', high: 'Pragmatic, saves', example: 'Pragmatic about change but attached to old institutions: monarchy, common law and Parliament.' },
        { id: 'indulgence', name: 'Indulgence', score: 69, low: 'Restrained', high: 'Enjoys life freely', example: 'The pub, football, music festivals and holidays abroad are central to leisure.' },
        {
          id: 'trust',
          example: 'About four in ten trust strangers: on par with Germany, below Scandinavia.',
          name: 'Trust in strangers',
          score: 43,
          low: 'Careful with strangers',
          high: 'Most people can be trusted',
          year: '2022',
          note: 'Share of people (43.3%) who say "most people can be trusted" rather than "you need to be very careful" (World Values Survey / European Values Study, 2017–2022 wave). For comparison: Germany 42%, Spain 41%, France 26%, Sweden 63%.',
          source: { name: 'Our World in Data, Trust in others (Integrated Values Surveys)', url: 'https://ourworldindata.org/grapher/self-reported-trust-attitudes' },
        },
      ],
      traits: [
        { title: 'Queueing and politeness', text: 'Waiting in line is a social rule, and "sorry", "please" and "cheers" fill everyday talk, even when people are annoyed.' },
        { title: 'Understatement and irony', text: 'Humour is dry and self-mocking; "not bad" is high praise and "quite good" can mean mediocre.' },
        { title: 'Tea and the weather', text: 'A cup of tea is the answer to most occasions, and the weather is the safe topic for starting any conversation.' },
        { title: 'The pub', text: 'The local pub is the social centre of many neighbourhoods, with rounds bought in turn and the Sunday roast as a weekly ritual.' },
        { title: 'Football and sport', text: 'Football, cricket and rugby were all born here; Saturday matches and rivalries shape local identity.' },
        { title: 'Four nations', text: 'English, Scottish, Welsh and Northern Irish identities coexist, with their own flags, teams and sometimes governments.' },
      ],
    },
  };
