import type { Politics, Source } from '../../types';
// Portraits from Wikimedia Commons, credited below
import albanesePortrait from './portraits/albanese.jpg';
import mostynPortrait from './portraits/mostyn.jpg';

const HOUSE: Source = { name: 'Wikipedia: Australian House of Representatives (current composition)', url: 'https://en.wikipedia.org/wiki/Australian_House_of_Representatives' };

export const politics: Politics = {
  system: 'Federal parliamentary constitutional monarchy',
  systemDefinition: 'The King is head of state and is represented by a Governor-General. The government is led by a Prime Minister who holds the confidence of the elected House of Representatives. Power is shared between the federal government and six states and two mainland territories.',
  headOfState: {
    title: 'King (represented by the Governor-General)',
    name: 'King Charles III',
    since: '8 September 2022; Governor-General Sam Mostyn since 1 July 2024',
    portrait: mostynPortrait,
    portraitCredit: "Governor-General of Australia, CC BY 3.0",
    bio: 'The King’s duties in Australia are carried out by the Governor-General, Sam Mostyn (pictured). Born in Canberra in 1965, she is a lawyer and former business executive, was the first woman on the Australian Football League Commission and led advocacy for gender equality before her appointment in 2024.',
    wiki: 'https://en.wikipedia.org/wiki/Sam_Mostyn',
  },
  headOfGovernment: {
    title: 'Prime Minister',
    name: 'Anthony Albanese',
    party: 'Australian Labor Party',
    since: '23 May 2022',
    portrait: albanesePortrait,
    portraitCredit: "Australian Government, CC BY 4.0",
    bio: 'Born in Sydney in 1963 and raised by a single mother in public housing, he has sat for the Sydney seat of Grayndler since 1996. He was deputy prime minister in 2013, became Labor leader in 2019 and won elections in 2022 and, with a much larger majority, in 2025.',
    wiki: 'https://en.wikipedia.org/wiki/Anthony_Albanese',
  },
  power: {
    holders: [
      { name: 'Prime Minister and Cabinet', role: 'Runs the government', detail: 'Ministers are drawn from Parliament. The Prime Minister’s office is not even mentioned in the Constitution but holds most day-to-day power.' },
      { name: 'Senate', role: 'Can block laws', detail: 'The 76-seat upper house has almost equal powers. Labor lacks a majority there and needs the Coalition or the Greens to pass bills.' },
      { name: 'States and territories', role: 'Run schools, hospitals, police', detail: 'Their premiers and chief ministers meet the Prime Minister in the National Cabinet. They depend heavily on federal money.' },
      { name: 'High Court', role: 'Final court', detail: 'Seven justices who interpret the Constitution and can strike down laws.' },
      { name: 'Reserve Bank', role: 'Sets interest rates', detail: 'Independent central bank that aims to keep inflation between 2% and 3%.' },
    ],
    source: { name: 'Parliament of Australia', url: 'https://www.aph.gov.au/' },
  },
  parliament: {
    name: 'House of Representatives',
    seats: 150,
    lastElection: '3 May 2025',
    nextElection: 'by 2028',
    source: HOUSE,
    parties: [
      { short: 'Labor', spectrum: -1, name: 'Australian Labor Party', seats: 94, color: '#de3533', ideology: 'Centre-left, social democratic', inGovernment: true },
      { short: 'Liberal', spectrum: 1.2, name: 'Liberal Party (led by Angus Taylor, Leader of the Opposition)', seats: 27, color: '#1c4f9c', ideology: 'Centre-right, liberal-conservative' },
      { short: 'National', spectrum: 1.6, name: 'National Party', seats: 14, color: '#006946', ideology: 'Conservative, rural and regional; partner of the Liberals in the Coalition' },
      { short: 'One Nation', spectrum: 2.6, name: 'Pauline Hanson’s One Nation', seats: 2, color: '#f36c21', ideology: 'Right-wing populist, against high immigration' },
      { short: 'Community Strong', spectrum: 0.2, name: 'Community Strong Australia', seats: 2, color: '#2f9c95', ideology: 'Centrist, climate-focused “teal” members' },
      { short: 'Greens', spectrum: -2, name: 'Australian Greens', seats: 1, color: '#10c25b', ideology: 'Green, left-wing' },
      { short: 'KAP', spectrum: 1.8, name: 'Katter’s Australian Party', seats: 1, color: '#8c3b2e', ideology: 'Rural, protectionist, socially conservative' },
      { short: 'CA', spectrum: 0, name: 'Centre Alliance', seats: 1, color: '#ff6300', ideology: 'Centrist' },
      { short: 'Ind.', spectrum: 0, name: 'Independents', seats: 8, color: '#9a7f6a', ideology: 'No party' },
    ],
  },
  ideas: [
    { title: 'The rise of One Nation', text: 'Pauline Hanson’s party surged in polls during 2026, won its first lower house seat by election at Farrer in May, and gained seats in South Australia and Victoria, mostly at the cost of the Coalition.' },
    { title: 'Prices, rates and housing', text: 'Inflation returned in 2026 and the Reserve Bank raised interest rates several times. House prices and rents remain a central political fight.' },
    { title: 'Immigration', text: 'After a record intake in 2022-23, the government announced a tighter migration system in September 2026, while other parties call for deeper cuts.' },
    { title: 'Bondi attack and new laws', text: 'A gunman attack on a Jewish Hanukkah gathering at Bondi Beach on 14 December 2025 led to a royal commission and new gun and hate laws.' },
    { title: 'First Nations recognition', text: 'In October 2023 voters rejected, by about 60% to 40%, a change to the Constitution to create an Indigenous “Voice” to Parliament.' },
    { title: 'Alliances and China', text: 'Australia is buying nuclear-powered submarines under the AUKUS pact with the United States and Britain, while China remains its largest trading partner.' },
  ],
  laws: [
    { topic: 'Same-sex marriage', status: 'legal', since: '2017', summary: 'Legal nationwide since December 2017, after a national postal survey in which 62% voted yes.', confidence: 'official' },
    { topic: 'Abortion', status: 'legal', since: '2023', summary: 'Legal on request in every state and territory, up to between 16 and 24 weeks depending on where you live, later with medical approval; the capital territory sets no limit.', confidence: 'official' },
    { topic: "Women's rights", status: 'legal', since: '1984', summary: 'The Sex Discrimination Act of 1984 bans discrimination at work, in education and in services. Violence against women remains a major public concern.', confidence: 'official' },
    { topic: 'Gender self-identification', status: 'legal', since: '2025', summary: 'States and territories set the rules. Most now let adults change the sex on a birth record without surgery, though several still ask for a supporting statement.', confidence: 'estimate' },
    { topic: 'Assisted dying', status: 'legal', since: '2019', summary: 'Legal for terminally ill adults under strict conditions in every state and the capital territory. The Northern Territory passed its law in August 2026, to start later.', confidence: 'official' },
    { topic: 'Drug possession', status: 'restricted', summary: 'Illegal, but rules vary by state. The capital territory removed criminal penalties for small amounts in 2023; elsewhere police often give fines or health programmes, and courts can still convict.', confidence: 'estimate' },
    { topic: 'Face coverings', status: 'legal', summary: 'No national ban on face veils. A person may be asked to show their face for identification, and some states restrict masks at protests.', confidence: 'estimate' },
    { topic: 'Citizenship', status: 'restricted', since: '1986', summary: 'Birth in Australia gives citizenship only if a parent is a citizen or permanent resident, or after ten years living there. Migrants usually need 4 years’ lawful residence, including 1 as a permanent resident, and a test.', confidence: 'official' },
    { topic: 'Family reunification', status: 'restricted', summary: 'Citizens and permanent residents can sponsor partners and children, but fees are high, and places for parents are few with waits of many years.', confidence: 'estimate' },
    { topic: 'Death penalty', status: 'banned', since: '1985', summary: 'Abolished in every state by 1985. A 2010 federal law stops any state from bringing it back. The last execution was in 1967.', confidence: 'official' },
  ],
  lawSources: [
    { name: 'Wikipedia: LGBT rights in Australia', url: 'https://en.wikipedia.org/wiki/LGBT_rights_in_Australia' },
    { name: 'Wikipedia: Abortion in Australia', url: 'https://en.wikipedia.org/wiki/Abortion_in_Australia' },
    { name: 'Wikipedia: Euthanasia and assisted suicide in Australia', url: 'https://en.wikipedia.org/wiki/Euthanasia_and_assisted_suicide_in_Australia' },
    { name: 'ABC News: NT passes voluntary assisted dying laws (27 Aug 2026)', url: 'https://www.abc.net.au/news/2026-08-27/nt-to-pass-voluntary-assisted-dying-bill-in-parliament/107087354' },
    { name: 'Wikipedia: Australian nationality law', url: 'https://en.wikipedia.org/wiki/Australian_nationality_law' },
    { name: 'Wikipedia: Capital punishment in Australia', url: 'https://en.wikipedia.org/wiki/Capital_punishment_in_Australia' },
    { name: 'SBS News: Australian politics in 2026', url: 'https://www.sbs.com.au/news/article/australian-politics-in-2026-major-events-and-moments/ok0ujbgd1' },
  ],
};
