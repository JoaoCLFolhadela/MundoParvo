/**
 * Vatican City is charted like Antarctica: its own ledger (components/VaticanPanel.tsx) instead of a
 * folder in countries/. Read December 2026.
 */
import type { Confidence, Source } from '../types';
import type { VaticanPhoto, VaticanRow, VaticanTab, VaticanView } from './types';
import flag from './flag.svg';
import square from './square.jpg';
import palace from './palace.jpg';
import guard from './guard.jpg';
import gardens from './gardens.jpg';
import athens from './athens.jpg';
import accord from './accord.jpg';

export { VATICAN_ID } from './id';
export const FLAG: string = flag;
export const REVIEWED = '2026-12-26';

const src = (name: string, url: string): Source => ({ name, url });
const wiki = (page: string) => src(`Wikipedia: ${page}`, `https://en.wikipedia.org/wiki/${encodeURIComponent(page.replace(/ /g, '_'))}`);

const S = {
  state: wiki('Vatican City'),
  law2026: src('Vatican City State: Fundamental Law of 31 July 2026', 'https://www.vaticanstate.va/phocadownload/Legge-Fondamentale-dello-Stato-della-Citta-del-Vaticano-del-31-Luglio-2026.pdf'),
  lawNews: src('Vatican News: new Fundamental Law', 'https://www.vaticannews.va/en/pope/news/2026-07/pope-leo-xiv-new-fundamental-law-vatican-city-state.html'),
  leo: wiki('Pope Leo XIV'),
  conclave: wiki('2025 conclave'),
  election: wiki('Conclave'),
  death: wiki('Capital punishment in Vatican City'),
  demography: wiki('Demographics of Vatican City'),
  guard: wiki('Swiss Guard'),
  oath: src('Holy See Press Office: Swiss Guard oath, May 2026', 'https://press.vatican.va/content/salastampa/en/bollettino/pubblico/2026/05/06/260506f.html'),
  budget: src('Secretariat for the Economy: Holy See accounts for 2024', 'https://press.vatican.va/content/salastampa/en/info/2025/11/26/251126a.html'),
  bank: src('InfoVaticana: Vatican Bank results for 2025', 'https://infovaticana.com/en/2026/05/13/the-vatican-bank-delivers-a-record-dividend-of-24-million-euros-to-the-pope/'),
  apsa: src('Vatican News: APSA accounts for 2025', 'https://www.vaticannews.va/en/vatican-city/news/2026-07/apsa-2025-financial-statements-stronger-net-assets-service-holy.html'),
  pence: src('Vatican News: Peter’s Pence in 2025', 'https://www.vaticannews.va/en/vatican-city/news/2026-06/peter-s-pence-2025-54-5-million-to-support-pope-s-mission.html'),
  coins: src('InfoVaticana: the 2026 coin set', 'https://infovaticana.com/en/2026/08/06/the-pontiffs-effigy-returns-to-vatican-coins-after-francis-interlude/'),
  basilica: wiki('St. Peter\'s Basilica'),
  sistine: wiki('Sistine Chapel'),
  gardens: wiki('Gardens of Vatican City'),
  post: wiki('Postage stamps and postal history of Vatican City'),
  radio: wiki('Vatican Radio'),
  rail: wiki('Vatican Railway'),
  observatory: wiki('Vatican Observatory'),
  properties: wiki('Properties of the Holy See'),
  museums: wiki('Vatican Museums'),
  visitors: src('Euronews: most visited museums of 2025', 'https://www.euronews.com/2026/10/30/these-are-the-worlds-20-most-visited-museums-and-five-are-in-europe'),
  library: wiki('Vatican Library'),
  archive: wiki('Vatican Apostolic Archive'),
  jubilee: src('US Catholic bishops: visitors in the 2025 Jubilee', 'https://www.usccb.org/news/2026/vatican-sees-record-number-visitors-during-jubilee-year-officials-say'),
};

const row = (label: string, value: string, source: Source, note?: string, confidence: Confidence = 'official'): VaticanRow => ({ label, value, source, note, confidence });

const commons = (file: string) => `https://commons.wikimedia.org/wiki/File:${encodeURIComponent(file.replace(/ /g, '_'))}`;
const photo = (image: string, caption: string, credit: string, file: string): VaticanPhoto => ({ image, caption, credit, page: commons(file) });

export const INTRO = 'The smallest state on Earth: a walled corner of Rome ruled by the Pope, who also leads the Catholic Church.';

export const OVERVIEW: [string, string][] = [
  ['Area', '0.49 km²'],
  ['People', '882 residents at the end of 2024'],
  ['Head of state', 'Pope Leo XIV'],
  ['Languages', 'Italian for the state’s laws, Latin for the Holy See'],
  ['Money', 'The euro'],
];

export const OVERVIEW_VIEW: VaticanView = {
  photo: photo(square, 'St Peter’s Square seen from the dome, with Rome beyond', 'Diliff, CC BY-SA 3.0', 'St Peter\'s Square, Vatican City - April 2007.jpg'),
  blocks: [
    {
      title: 'Like nowhere else',
      items: [
        { name: 'All of it is heritage', detail: 'The whole country is a single UNESCO World Heritage Site, listed in 1984.' },
        { name: 'A border you can step over', detail: 'At the mouth of St Peter’s Square only a white line on the paving parts it from Italy, with no passport check.' },
        { name: 'A cash machine in Latin', detail: 'The Vatican Bank’s machines offer their instructions in Latin, among other languages.' },
        { name: 'Two popes per km²', detail: 'With one pope on less than half a square kilometre, the sums come out at just over two.' },
      ],
    },
  ],
  sources: [S.state, S.demography, S.leo],
};

export const VIEWS: Record<VaticanTab, VaticanView> = {
  rule: {
    photo: photo(palace, 'The Palace of the Governorate, where the state is run', 'Staselnik, CC BY-SA 3.0', 'Palace of the Governorate. Vatican City State..jpg'),
    blocks: [
      {
        title: 'Who is in charge',
        rows: [
          row('Form of rule', 'Elective monarchy', S.law2026, 'Absolute: the Pope holds all lawmaking, governing and judging power.'),
          row('Sovereign', 'Leo XIV', S.leo, 'Born Robert Francis Prevost in Chicago in 1955, an Augustinian friar who spent many years in Peru. Elected on 8 May 2025, the first pope from the United States.'),
          row('Runs the state', 'Raffaella Petrini', S.lawNews, 'An Italian Franciscan sister, President of the Governorate since March 2025 and the first woman in the post.'),
          row('Makes the laws', 'A commission', S.law2026, 'The Pontifical Commission for Vatican City State: cardinals and other members named by the Pope for five years.'),
          row('Constitution', 'July 2026', S.lawNews, 'A new Fundamental Law replaced that of 2023. It confirms that the president need not be a cardinal.'),
          row('Courts', 'Three levels', S.law2026, 'A tribunal, a court of appeal and a court of cassation, all acting in the Pope’s name.'),
        ],
      },
      {
        title: 'Holy See or Vatican?',
        items: [
          { name: 'The Holy See', detail: 'The Pope and the central government of the Church. It is far older than the state, sends and receives ambassadors and signs treaties.' },
          { name: 'Vatican City State', detail: 'The territory, created so that the Holy See answers to no other government.' },
          { name: 'At the United Nations', detail: 'The Holy See, not the city state, sits there as a permanent observer, without a vote.' },
        ],
      },
      {
        title: 'Electing a pope',
        rows: [
          row('Voters', 'Cardinals under 80', S.election, 'They vote in secret, shut away in the Sistine Chapel. The rules set a ceiling of 120, which popes have let the college exceed.'),
          row('To win', 'Two thirds', S.election),
          row('Last conclave', '133 voters', S.conclave, 'It met on 7 and 8 May 2025 and chose on the fourth ballot.'),
        ],
        items: [
          { name: 'Smoke', detail: 'Ballots are burnt in a stove: black smoke means no pope yet, white smoke means one has been chosen.' },
          { name: 'Habemus Papam', detail: '“We have a pope”: the words that announce him from the balcony of St Peter’s.' },
          { name: 'The empty seat', detail: 'Between popes the College of Cardinals keeps the state going and cannot make lasting changes on its own.' },
        ],
      },
      {
        title: 'Laws',
        rows: [
          row('Death penalty', 'Abolished', S.death, 'It was on the books from 1929 to 1969 for trying to kill the Pope, and was never used.'),
          row('Marriage', 'Church law', S.state, 'Marriages follow the canon law of the Catholic Church.'),
          row('Divorce', 'Not allowed', S.demography),
          row('Pardons', 'Only the Pope', S.law2026, 'He alone may grant an amnesty or pardon, or shorten a sentence.'),
        ],
      },
      {
        title: 'Money',
        rows: [
          row('Holy See, 2024', '€1.6 m surplus', S.budget, 'After a deficit of €51.2 million in 2023. The accounts cover the Holy See and its institutions, hospitals included.'),
          row('Vatican Bank, 2025', '€51 m profit', S.bank, 'The Institute for the Works of Religion held nearly €5.9 billion for its clients, mostly church bodies, and paid the Pope €24.3 million.'),
          row('Estate, 2025', '€2.69 bn', S.apsa, 'Net assets of APSA, which manages the Holy See’s property and investments. It gave €22.7 million to the running of the Church’s central offices.'),
          row('Peter’s Pence, 2025', '€57.6 m given', S.pence, 'The worldwide collection for the Pope, with other income. It paid out €59.8 million; donors in the United States gave the most.'),
          row('Own euro coins', 'Since 2002', S.coins, 'Sought by collectors. The 2026 set of eight, worth €3.88 on its face, is the first to show Leo XIV.'),
        ],
      },
    ],
    sources: [S.law2026, S.lawNews, S.leo, S.election, S.conclave, S.death, S.demography, S.state, S.budget, S.bank, S.apsa, S.pence, S.coins],
  },
  people: {
    photo: photo(guard, 'New Swiss Guards taking their oath', 'Paul Ronga, CC BY-SA 3.0', 'Swiss guard swearing in.jpg'),
    blocks: [
      {
        title: 'Citizens',
        rows: [
          row('Citizens, 2023', '618', S.demography, 'Counted in June 2023. Many residents are not citizens, and many citizens are not residents.'),
          row('Living abroad', '372', S.demography, 'Citizens living outside the walls in 2023, mostly the Pope’s diplomats and cardinals in Rome.'),
        ],
        items: [
          { name: 'By job, not birth', detail: 'Citizenship comes with an appointment in the service of the Pope or the state, not from parents or birthplace.' },
          { name: 'It ends with the job', detail: 'Someone who loses it and has no other nationality becomes an Italian citizen.' },
          { name: 'For life: one person', detail: 'Only the Pope holds it for good.' },
        ],
      },
      {
        title: 'Swiss Guard',
        intro: 'The Pope’s bodyguard since 1506.',
        rows: [
          row('Strength', '135 men', S.guard, 'Raised to this size in 2019.'),
          row('Sworn in, 2026', '28 recruits', S.oath, 'The oath is taken each year on or around 6 May, in memory of 1527.'),
          row('Service', '26 months or more', S.guard),
        ],
        items: [
          { name: 'Who may join', detail: 'Swiss Catholic men, unmarried when they enter, aged 19 to 30, at least 174 cm tall and done with Swiss basic training.' },
          { name: 'The striped uniform', detail: 'Blue, red and yellow with a plumed helmet and a halberd for ceremony; plain dress and modern arms for much of the daily work.' },
        ],
      },
      {
        title: 'Who else is here',
        items: [
          { name: 'Gendarmes', detail: 'A separate police corps looks after security, order and the border.' },
          { name: 'Clergy and religious', detail: 'Cardinals, priests, friars and nuns who work in the offices, museums and households.' },
          { name: 'Daily commuters', detail: 'Most lay employees live in Italy and walk in through the gates each morning.' },
          { name: 'Many tongues', detail: 'The Guard takes its orders in Swiss German, and the Vatican newspaper appears in several languages.' },
        ],
      },
    ],
    sources: [S.demography, S.guard, S.oath, S.state],
  },
  place: {
    photo: photo(gardens, 'The Vatican Gardens seen from the dome of St Peter’s', 'xiquinhosilva, CC BY 2.0', '11277-Vatican-FromTheDome (3481600615).jpg'),
    blocks: [
      {
        title: 'Inside the walls',
        items: [
          { name: 'St Peter’s Basilica', detail: 'Rebuilt from 1506 to 1626 over the spot held to be the Apostle Peter’s grave. The top of its dome stands 136.6 m above the floor.' },
          { name: 'St Peter’s Square', detail: 'Laid out by Bernini, whose two curved colonnades reach out like a pair of arms.' },
          { name: 'Sistine Chapel', detail: 'A plain brick hall outside, 40.9 m by 13.4 m, built in 1473–81 for Sixtus IV and named after him.' },
          { name: 'Apostolic Palace', detail: 'The papal residence and offices, holding the chapel, the Raphael Rooms and the window where the Pope prays with the crowd on Sundays.' },
          { name: 'Gardens', detail: 'About 23 hectares, roughly half the country, with fountains, medieval walls and shrines sent from around the world.' },
        ],
      },
      {
        title: 'A town of its own',
        rows: [
          row('Post office', 'Since 1929', S.post, 'With its own stamps.'),
          row('Vatican Radio', 'Since 1931', S.radio, 'Set up by Guglielmo Marconi, now heard in dozens of languages.'),
          row('Railway', '300 m of track', S.rail, 'The line inside the walls, with a marble station opened in 1934 and used mainly for goods.'),
          row('Observatory', 'Castel Gandolfo', S.observatory, 'Refounded on the Vatican walls in 1891 and moved to the hills in the 1930s when city lights grew too bright. It also works from Arizona.'),
        ],
      },
      {
        title: 'Outside the walls',
        intro: 'Some places stand on Italian soil but are protected like embassies.',
        items: [
          { name: 'St John Lateran', detail: 'The Pope’s cathedral as Bishop of Rome, with the palace beside it.' },
          { name: 'St Mary Major', detail: 'One of the great basilicas of Rome.' },
          { name: 'St Paul Outside the Walls', detail: 'The basilica over the tomb venerated as Saint Paul’s.' },
          { name: 'Castel Gandolfo', detail: 'The papal summer estate in the Alban Hills.' },
          { name: 'Santa Maria di Galeria', detail: 'North of Rome, where the radio’s great masts stand.' },
        ],
      },
    ],
    sources: [S.basilica, S.sistine, S.gardens, S.post, S.radio, S.rail, S.observatory, S.properties],
  },
  treasures: {
    photo: photo(athens, 'Raphael’s School of Athens, painted for the pope’s own rooms', 'Raphael, public domain', '"The School of Athens" by Raffaello Sanzio da Urbino.jpg'),
    blocks: [
      {
        title: 'Vatican Museums',
        rows: [
          row('Visitors, 2025', '6.9 million', S.visitors, 'Eighth among the most visited museums in the world.'),
          row('Begun', '1506', S.museums, 'With one statue, the Laocoön, bought by Julius II soon after it was dug up in a Roman vineyard.'),
        ],
      },
      {
        title: 'Famous works',
        items: [
          { name: 'Sistine ceiling', detail: 'Michelangelo, 1508–12: scenes from Genesis, including God reaching out to Adam.' },
          { name: 'The Last Judgment', detail: 'Michelangelo again, covering the altar wall, 1537–41.' },
          { name: 'Raphael Rooms', detail: 'Frescoed apartments for Julius II and Leo X, finished by Raphael’s pupils.' },
          { name: 'Transfiguration', detail: 'Raphael’s last painting, in the picture gallery.' },
          { name: 'Laocoön', detail: 'An ancient marble of a Trojan priest and his sons caught by serpents.' },
          { name: 'Pietà', detail: 'Michelangelo’s Mary holding the dead Christ, carved in his early twenties and kept in St Peter’s.' },
          { name: 'Gallery of Maps', detail: 'A long corridor painted with maps of Italy from designs by Ignazio Danti, under Gregory XIII.' },
        ],
      },
      {
        title: 'Library and archive',
        rows: [
          row('Library founded', '1475', S.library, 'By Sixtus IV, building on the books gathered by Nicholas V.'),
          row('Codices', '75,000', S.library),
          row('Printed books', '1.1 million', S.library, 'Some 8,500 of them printed before 1501.'),
          row('Archive shelving', '85 km', S.archive, 'The Apostolic Archive, called the Secret Archive until 2019: “secret” meant the pope’s private one. Scholars have been let in since 1881.'),
        ],
        items: [
          { name: 'Codex Vaticanus', detail: 'One of the oldest nearly complete manuscripts of the Bible, from the 4th century.' },
          { name: 'Henry VIII’s plea', detail: 'The English request to annul the king’s marriage, hung with the seals of his nobles.' },
          { name: 'Galileo’s trial', detail: 'Records of the case that condemned him for heresy.' },
        ],
      },
    ],
    sources: [S.visitors, S.museums, S.sistine, S.basilica, S.library, S.archive],
  },
  history: {
    photo: photo(accord, 'Cardinal Gasparri and Mussolini signing the treaty of 1929', 'International Photo, public domain', 'Signing Papal-Italian Accord, 1929 photo by International.jpg'),
    blocks: [
      {
        title: 'Two thousand years',
        timeline: [
          { year: '1st century', event: 'By Christian tradition Peter is put to death in Rome and buried on the Vatican hill.' },
          { year: '4th century', event: 'The emperor Constantine raises the first St Peter’s over the grave.' },
          { year: '756', event: 'A gift of land from the Frankish king Pepin founds the Papal States.' },
          { year: '1309', event: 'The popes settle in Avignon for most of the century.' },
          { year: '1377', event: 'Back in Rome, they make the Vatican their home.' },
          { year: '1527', event: 'Troops of Charles V sack Rome. Most of the Swiss Guard die so that Clement VII can escape.' },
          { year: '1626', event: 'The new St Peter’s is consecrated.' },
          { year: '1870', event: 'Italy takes Rome. The popes refuse to accept it and stay inside the Vatican for nearly sixty years.' },
          { year: '1929', event: 'The Lateran Treaty creates Vatican City. Italy also pays for the lost Papal States.' },
          { year: '1943', event: 'Though neutral in the Second World War, the Vatican is bombed.' },
          { year: '1962–65', event: 'The Second Vatican Council opens Mass to everyday languages and reshapes the modern Church.' },
          { year: '1978', event: 'John Paul II of Poland becomes the first non-Italian pope in 455 years.' },
          { year: '1981', event: 'He is shot and badly wounded in St Peter’s Square.' },
          { year: '2013', event: 'Benedict XVI resigns, the first pope to do so in almost 600 years. Francis follows him.' },
          { year: '2025', event: 'A Jubilee year brings 33.5 million pilgrims to Rome, and Francis dies in the middle of it.' },
        ],
      },
    ],
    sources: [S.state, S.basilica, S.guard, S.rail, S.jubilee],
  },
};

export const FACTS: string[] = [
  'The obelisk in St Peter’s Square was brought from Egypt for the emperor Caligula.',
  'Moving that obelisk a few hundred metres in 1586 took hundreds of men, many horses and a forest of winches.',
  'Bernini’s colonnade has 284 columns in four rows; from a marked stone in the square the rows seem to be one.',
  '140 statues of saints look down from the top of the colonnades around St Peter’s Square.',
  'Michelangelo was over 70 when he took charge of building St Peter’s, and did not live to see the dome finished.',
  'The Pietà is the only work Michelangelo is known to have signed.',
  'After a man attacked the Pietà with a hammer in 1972, it was repaired and put behind protective glass.',
  'Michelangelo painted the Sistine ceiling standing up on scaffolding, not lying on his back.',
  'Michelangelo gave a papal official who complained about his nudes the face of Minos, judge of the damned.',
  'The flayed skin held by Saint Bartholomew in the Last Judgment is widely read as Michelangelo’s own self-portrait.',
  'The painter hired to cover the nudes in the Last Judgment was nicknamed “the breeches maker”.',
  'Cleaning the Sistine ceiling in the 1980s uncovered colours far brighter than anyone expected.',
  'The Sistine Chapel Choir sings without instruments.',
  'Allegri’s Miserere was guarded by the papal choir until the 14-year-old Mozart wrote it down from memory.',
  'Most of the “paintings” inside St Peter’s are in fact mosaics.',
  'The Gregorian calendar was decreed by Pope Gregory XIII in 1582, dropping ten days at a stroke.',
  'An asteroid, Ugoboncompagni, is named after Gregory XIII, the calendar pope.',
  'A raised passage, the Passetto, links the Vatican to Castel Sant’Angelo and has served popes as an escape route.',
  'Excavations under St Peter’s uncovered a Roman cemetery, which visitors can tour in small groups.',
  'The wide avenue leading to St Peter’s was made by knocking down an old neighbourhood, starting under Mussolini.',
  'The visitors’ exit of the Vatican Museums is famous for a double spiral staircase built in 1932.',
  'The first pope known to take a new name was John II in 533, whose own name, Mercury, was that of a pagan god.',
  'Pius IX reigned for more than 31 years, the longest of any pope on firm record.',
  'John Paul I chose the first double name in papal history and reigned for only 33 days.',
  'The longest papal election, begun in 1268, took almost three years.',
  'A pope’s Fisherman’s Ring is cancelled after his reign so that it can no longer seal documents.',
  'Pope Francis never moved into the Apostolic Palace, living instead in a guesthouse.',
  'Until 1970 the pope also had a Noble Guard and a Palatine Guard.',
  'The Vatican anthem was composed by Charles Gounod, of Ave Maria fame.',
  'The flag’s crossed keys, one gold and one silver, stand for the keys of heaven given to Saint Peter.',
  'Only two sovereign states fly a square flag: Vatican City and Switzerland.',
  'Vatican City uses Italy’s telephone code, although a code of its own, +379, was set aside for it.',
  'Its internet domain is .va.',
  'Staff of the Vatican play their own football championship, with teams such as the Swiss Guard’s.',
  'Athletica Vaticana, the Vatican’s sports club, has ridden at the world cycling championships.',
  'The roof of the papal audience hall is covered in solar panels.',
  'The Vatican stopped selling cigarettes in 2018.',
];
