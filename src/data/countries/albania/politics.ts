import type { Politics, Source } from '../../types';
import begajPortrait from './portraits/begaj.jpg';
import ramaPortrait from './portraits/rama.jpg';

const PARLIAMENT: Source = {
  name: 'Wikipedia: 2025 Albanian parliamentary election (Central Election Commission results)',
  url: 'https://en.wikipedia.org/wiki/2025_Albanian_parliamentary_election',
};

export const politics: Politics = {
  system: 'Parliamentary republic',
  systemDefinition:
    'A republic where the 140-seat Assembly (Kuvendi) chooses the President, a mostly ceremonial head of state, for five years. The Prime Minister, leader of the majority, runs the government and holds the real power.',
  headOfState: {
    title: 'President of the Republic',
    name: 'Bajram Begaj',
    since: '24 July 2022',
    portrait: begajPortrait,
    portraitCredit: 'Quirinale (Presidency of the Italian Republic), via Wikimedia Commons (File:Bajram Begaj (infobox crop).jpg)',
    bio: 'A former army chief of general staff, elected by parliament in June 2022 as the candidate backed by the Socialist Party. He appointed Edi Rama\'s fourth cabinet on 12 September 2025. His five-year term ends in 2027.',
    wiki: 'https://en.wikipedia.org/wiki/Bajram_Begaj',
  },
  headOfGovernment: {
    title: 'Prime Minister',
    name: 'Edi Rama',
    party: 'PS (Socialist Party of Albania)',
    since: '15 September 2013',
    portrait: ramaPortrait,
    portraitCredit: '© European Union 2026, via Wikimedia Commons (File:Edi Rama 2026 (cropped).jpg)',
    bio: 'A painter and former mayor of Tirana, Socialist Party leader since 2005 and Prime Minister since 2013. His party won 83 of 140 seats in May 2025, giving him a fourth term. In late 2026 he faces student protests and refuses to resign.',
    wiki: 'https://en.wikipedia.org/wiki/Edi_Rama',
  },
  power: {
    holders: [
      {
        name: 'Prime Minister and cabinet',
        role: 'Run the government and set policy',
        detail: 'Edi Rama has governed since 2013, now alone with a Socialist majority of 83 seats. The cabinet was reshuffled in February 2026.',
      },
      {
        name: 'Assembly (Kuvendi)',
        role: 'Makes laws and elects the President',
        detail: 'A single chamber of 140 seats elected by proportional lists in 12 regional constituencies for four years. It elects the President.',
      },
      {
        name: 'President',
        role: 'Head of state, mostly ceremonial',
        detail: 'Chosen by the Assembly for five years, appoints the Prime Minister the majority proposes, signs laws and commands the armed forces, but can only return a law once.',
      },
      {
        name: 'Courts and vetting',
        role: 'Independent judiciary under reform',
        detail: 'Since 2016 a vetting process has checked every judge and prosecutor, dismissing many. A Special Anti-Corruption Structure (SPAK) prosecutes high officials.',
      },
      {
        name: 'Opposition',
        role: 'Democratic Party and allies',
        detail: 'Sali Berisha\'s Democratic Party alliance holds 50 seats and disputes the 2025 result, alleging fraud.',
      },
    ],
    source: { name: 'Constitution of Albania', url: 'https://www.parlament.al/Files/Kushtetuta/Kushtetuta_English.pdf' },
  },
  parliament: {
    name: 'Assembly of Albania (Kuvendi)',
    seats: 140,
    lastElection: '11 May 2025',
    nextElection: '2029',
    source: PARLIAMENT,
    parties: [
      { short: 'PS', spectrum: -1.2, name: 'Socialist Party of Albania', seats: 83, color: '#c8344b', ideology: 'Centre-left, social democratic', inGovernment: true },
      { short: 'PD', spectrum: 1.5, name: 'Democratic Party (with allies)', seats: 50, color: '#1c5fa8', ideology: 'Centre-right, conservative' },
      { short: 'PSD', spectrum: -0.3, name: 'Social Democratic Party', seats: 3, color: '#e08a1e', ideology: 'Social democratic' },
      { short: 'PM', spectrum: 0.5, name: 'Opportunity Party (Partia Mundësia)', seats: 2, color: '#6aa84f', ideology: 'Liberal-conservative' },
      { short: 'LB', spectrum: -2.5, name: 'Lëvizja Bashkë (Together Movement)', seats: 1, color: '#7a3a8a', ideology: 'Left, anti-establishment' },
      { short: 'LSHB', spectrum: 0, name: 'Albania Becomes (Shqipëria Bëhet)', seats: 1, color: '#2a9fa5', ideology: 'Civic, anti-establishment' },
    ],
  },
  ideas: [
    {
      title: 'EU accession',
      text: 'Albania has been a candidate since 2014 and opened negotiations in 2022. The government aims to finish talks by 2027 and join by 2030. Nearly all parties support membership.',
    },
    {
      title: 'Fight against corruption',
      text: 'A justice reform started in 2016 and a special anti-corruption prosecutor now investigates ministers. In 2025 a deputy prime minister was suspended in a corruption case.',
    },
    {
      title: 'A strongman, dominant party',
      text: 'The Socialists have won four elections in a row. Critics say power is concentrated in the Prime Minister\'s office; the opposition is split and often boycotts parliament.',
    },
    {
      title: 'Tourism and construction boom',
      text: 'Resorts, apartments and a new airport at Vlorë are driving growth, but protests in 2026 attacked a luxury resort project near Vlorë as damaging to nature.',
    },
    {
      title: 'Emigration',
      text: 'A large share of Albanians lives abroad. The state courts returnees and foreign workers to fill gaps, as the population keeps shrinking.',
    },
    {
      title: 'NATO and the West',
      text: 'A NATO member since 2009 and a firm backer of Ukraine. Rama has also made Albania a partner of Italy, including a 2023 deal to process some migrants rescued by Italy.',
    },
  ],
  laws: [
    { topic: 'Same-sex marriage', status: 'banned', summary: 'Marriage is defined as between a man and a woman in the Family Code, and same-sex unions have no legal recognition. Discrimination by sexual orientation is outlawed since 2010 and homosexuality was decriminalised in 1995.', confidence: 'estimate' },
    { topic: 'Abortion', status: 'legal', since: '2002', summary: 'Legal on request up to 12 weeks under the 2002 law; later only on medical or legal grounds.', confidence: 'estimate' },
    { topic: "Women's rights", status: 'legal', since: '1945', summary: 'Women won the vote in 1945 and equality is in the constitution; the Gender Equality Law dates from 2008. Domestic violence and low female land ownership remain concerns.', confidence: 'estimate' },
    { topic: 'Gender self-identification', status: 'restricted', summary: 'Legal sex can be changed only by a court ruling, not by simple declaration at the registry. The procedures are partly unclear.', confidence: 'estimate' },
    { topic: 'Assisted dying', status: 'banned', summary: 'Euthanasia and assisted suicide are crimes under the Criminal Code; there is no legal route.', confidence: 'estimate' },
    { topic: 'Drug possession', status: 'banned', summary: 'Possession is an offence, with heavy sentences for growing and trafficking. Albania began legalising cannabis cultivation for medical and industrial use in 2023 after years as Europe\'s main cannabis grower.', confidence: 'estimate' },
    { topic: 'Face coverings', status: 'legal', summary: 'No national ban on face veils. Schools forbid religious symbols by ministerial rule,.', confidence: 'estimate' },
    { topic: 'Citizenship', status: 'restricted', summary: 'Naturalisation takes about five years of residence plus language proof (2020 law); descent from an Albanian parent gives citizenship, and ethnic Albanians abroad get fast-track routes.', confidence: 'estimate' },
    { topic: 'Family reunification', status: 'restricted', summary: 'Spouses and minor children of foreign residents with a permit can join them, with proof of income and housing.', confidence: 'estimate' },
    { topic: 'Death penalty', status: 'banned', since: '2007', summary: 'Abolished for all crimes in 2007 when Albania ratified Protocol 13 to the European Convention; the last execution was in 1995.', confidence: 'estimate' },
  ],
  lawSources: [
    { name: 'Wikipedia: Government of Albania', url: 'https://en.wikipedia.org/wiki/Government_of_Albania' },
    { name: 'Rio Times: Albania politics explained, who holds power 2026', url: 'https://www.riotimesonline.com/albania-politics-explained-who-holds-power-2026/' },
    { name: 'Wikipedia: LGBT rights in Albania', url: 'https://en.wikipedia.org/wiki/LGBT_rights_in_Albania' },
    { name: 'Wikipedia: Abortion in Albania', url: 'https://en.wikipedia.org/wiki/Abortion_in_Albania' },
    { name: 'Wikipedia: Women in Albania', url: 'https://en.wikipedia.org/wiki/Women_in_Albania' },
    { name: 'Wikipedia: Cannabis in Albania', url: 'https://en.wikipedia.org/wiki/Cannabis_in_Albania' },
    { name: 'Wikipedia: Capital punishment in Albania', url: 'https://en.wikipedia.org/wiki/Capital_punishment_in_Albania' },
    { name: 'Wikipedia: Albanian nationality law', url: 'https://en.wikipedia.org/wiki/Albanian_nationality_law' },
  ],
};
