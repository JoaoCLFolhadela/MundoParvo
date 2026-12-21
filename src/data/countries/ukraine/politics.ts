import type { Politics, Source } from '../../types';
// Portraits from Wikimedia Commons (the photos used on each English Wikipedia article)
import zelenskyPortrait from './portraits/zelensky.jpg';
import koretskyiPortrait from './portraits/koretskyi.jpg';

const PARLIAMENT: Source = {
  name: 'Wikipedia: Verkhovna Rada (faction and group sizes, December 2026)',
  url: 'https://en.wikipedia.org/wiki/Verkhovna_Rada',
};

export const politics: Politics = {
  system: 'Unitary semi-presidential republic, under martial law',
  systemDefinition:
    'A directly elected President is head of state, commander-in-chief and sets foreign and security policy; the Prime Minister and cabinet answer to the single-chamber Verkhovna Rada (450 seats). Martial law has been in force since 24 February 2022 and is renewed every 90 days; the Constitution bars elections while it lasts, so no presidential or parliamentary vote has been held since 2019. Borders: Ukraine’s internationally recognised territory is its 1991 borders, including Crimea. Russia has occupied Crimea since 2014 and, since 2022, parts of the Donetsk, Luhansk, Zaporizhzhia and Kherson regions; the UN General Assembly has declared the annexations invalid. The Rada and government are in Kyiv.',
  headOfState: {
    title: 'President',
    name: 'Volodymyr Zelenskyy',
    since: '20 May 2019',
    portrait: zelenskyPortrait,
    portraitCredit: 'Official portrait, President of Ukraine (president.gov.ua), CC BY 4.0, via Wikimedia Commons',
    bio: 'A former comedian and actor who played a president on television, he won the April 2019 election with 73% of the vote. He has led the country through Russia’s full-scale invasion since February 2022. His five-year term formally ended in May 2024, but under martial law no election can be held. On 16 December 2026 he told Reuters he would step down if that ended the war, and that he would not run again.',
    wiki: 'https://en.wikipedia.org/wiki/Volodymyr_Zelenskyy',
  },
  headOfGovernment: {
    title: 'Prime Minister',
    name: 'Serhii Koretskyi',
    party: 'Non-party; appointed on the President’s nomination',
    since: '16 July 2026',
    portrait: koretskyiPortrait,
    portraitCredit: 'Ivan Orlyk, CC BY 4.0, via Wikimedia Commons',
    bio: 'Born in 1978 in Lutsk, he built his career in the fuel and energy business, running the WOG fuel chain, then Ukrnafta and Ukrtatnafta from 2022, and became chief executive of the state gas company Naftogaz in May 2025. The Rada confirmed him with 289 votes on 16 July 2026, after Zelenskyy replaced Yulia Svyrydenko, who had held the office for a year, in a cabinet shake-up.',
    wiki: 'https://en.wikipedia.org/wiki/Sergii_Koretskyi',
  },
  power: {
    holders: [
      {
        name: 'The President',
        role: 'Commander-in-chief, sets war aims and diplomacy',
        detail: 'Appoints the foreign and defence ministers on his own nomination, leads peace talks with the United States, Europe and Russia, and chairs the National Security and Defence Council. Under martial law his office has been the centre of decision-making.',
      },
      {
        name: 'Prime Minister and cabinet',
        role: 'Run the economy and public services',
        detail: 'Approved by the Rada. Denys Shmyhal is First Deputy Prime Minister and Energy Minister, and Serhiy Marchenko is Finance Minister. The cabinet manages the budget, foreign aid and the energy system under attack.',
      },
      {
        name: 'Verkhovna Rada',
        role: 'Makes the laws, extends martial law',
        detail: 'The 450-seat single-chamber parliament, elected for five years. It votes the budget and renews martial law and mobilisation every 90 days. Servant of the People has 229 seats but often needs votes from other groups to pass laws.',
      },
      {
        name: 'Anti-corruption bodies',
        role: 'Investigate and prosecute senior officials',
        detail: 'The National Anti-Corruption Bureau (NABU), the Specialised Anti-Corruption Prosecutor’s Office and the High Anti-Corruption Court were created after 2014 and are a condition for EU membership and Western aid. A July 2025 attempt to curb NABU’s independence set off street protests and was reversed within days.',
      },
      {
        name: 'Armed Forces and General Staff',
        role: 'Run the war',
        detail: 'The commander-in-chief of the Armed Forces answers to the President. Foreign partners supply weapons, funding and intelligence, and so shape what the army can do.',
      },
    ],
    source: { name: 'Constitution of Ukraine (Verkhovna Rada)', url: 'https://www.rada.gov.ua/en/documents/constitution/' },
  },
  parliament: {
    name: 'Verkhovna Rada',
    seats: 450,
    lastElection: '21 July 2019',
    nextElection: 'Not set: elections barred under martial law',
    source: PARLIAMENT,
    parties: [
      { short: 'SN', spectrum: 0, name: 'Servant of the People', seats: 229, color: '#2f9e44', ideology: 'Catch-all, centrist, pro-presidential', inGovernment: true },
      { short: 'ES', spectrum: 1.5, name: 'European Solidarity', seats: 26, color: '#2a6fb0', ideology: 'Liberal-conservative, pro-European (Poroshenko)' },
      { short: 'Batk.', spectrum: -0.6, name: 'Batkivshchyna', seats: 24, color: '#c4413a', ideology: 'Populist, centre-left (Tymoshenko)' },
      { short: 'PLP', spectrum: -1, name: 'Platform for Life and Peace', seats: 21, color: '#7a6a5a', ideology: 'Group of former Opposition Platform – For Life deputies, pro-negotiation' },
      { short: 'Holos', spectrum: 1, name: 'Holos (Voice)', seats: 20, color: '#d9b23d', ideology: 'Liberal, pro-European' },
      { short: 'Dovira', spectrum: 0.2, name: 'Dovira (Trust)', seats: 19, color: '#5a8f8f', ideology: 'Deputy group of regional and business-aligned MPs' },
      { short: 'FtF', spectrum: 0.3, name: 'For the Future', seats: 18, color: '#8a6fb0', ideology: 'Deputy group, centrist and regional' },
      { short: 'RU', spectrum: 0.5, name: 'Restoration of Ukraine', seats: 17, color: '#b0763a', ideology: 'Deputy group, centrist' },
      { short: 'Ind.', spectrum: 0, name: 'Independents and others', seats: 19, color: '#c9b99a', ideology: 'Non-affiliated deputies' },
    ],
  },
  ideas: [
    {
      title: 'War, martial law and peace talks',
      text: 'Russia’s full-scale invasion began on 24 February 2022. By December 2026 Russian forces still hold Crimea and parts of the Donetsk, Luhansk, Zaporizhzhia and Kherson regions. A US-brokered round of talks in Abu Dhabi in November 2026 produced a large prisoner swap but no settlement, and three 48-hour truces were proposed for 24–25 December, 31 December–1 January and 6–7 January. Russia says any deal must include the territory it has taken; Kyiv rejects ceding land.',
    },
    {
      title: 'Elections and the president’s term',
      text: 'Zelenskyy’s five-year term formally expired in May 2024 and the Rada’s in mid-2024, but the Constitution forbids elections under martial law. He says a vote needs a 60–90 day ceasefire, voting for displaced people and for soldiers, and security guarantees. Russia and critics including US President Trump cite the lack of elections to challenge his legitimacy.',
    },
    {
      title: 'A new government',
      text: 'On 12 July 2026 Zelenskyy announced a cabinet reshuffle and replaced PM Yulia Svyrydenko, who had led the minerals deal with Washington, saying the country was changing its political strategy. The Rada confirmed Serhii Koretskyi, the Naftogaz chief, on 16 July with 289 votes and filled most posts, though the defence and foreign ministries were left vacant for a time.',
    },
    {
      title: 'Road to the EU',
      text: 'Ukraine became an EU candidate in June 2022. In April 2026 the Rada passed EU-linked reforms with opposition votes. Government priorities named in July 2026 include EU accession, licensed production of Patriot air defence and closer ties with the Gulf states.',
    },
    {
      title: 'Corruption and a fragile majority',
      text: 'Servant of the People has not held a stable majority on its own for nearly two years and relies on other groups. Anti-corruption investigations into the energy sector in 2025 and the 2025 dispute over NABU have tested trust at home and with EU and IMF lenders.',
    },
  ],
  laws: [
    { topic: 'Same-sex marriage', status: 'banned', since: '1996', summary: 'The Constitution (Article 51) and Family Code define marriage as a union of a man and a woman. There is no civil partnership; bills to create one have been debated since 2023 without passing.', confidence: 'official' },
    { topic: 'Abortion', status: 'restricted', since: '1992', summary: 'Legal on request up to 12 weeks of pregnancy; up to 22 weeks for medical or social reasons set by the government, later only for medical grounds.', confidence: 'estimate' },
    { topic: "Women's rights", status: 'legal', since: '2022', summary: 'The Constitution guarantees equal rights for women and men. Parliament ratified the Council of Europe Istanbul Convention on violence against women in 2022. Women serve in the army in large numbers, though pay and some posts remain unequal.', confidence: 'official' },
    { topic: 'Gender self-identification', status: 'restricted', since: '2016', summary: 'Legal gender can be changed after a diagnosis by a medical commission; surgery is not required since a 2016 ministry order, but the process still needs medical approval and is not self-declaration.', confidence: 'estimate' },
    { topic: 'Assisted dying', status: 'banned', summary: 'Euthanasia and assisted suicide are prohibited by the Civil Code and Criminal Code; patients may refuse treatment. Palliative care rules are being developed.', confidence: 'estimate' },
    { topic: 'Drug possession', status: 'restricted', since: '2024', summary: 'Possession of small amounts is an administrative offence and large amounts are criminal. A law legalising medical cannabis was signed in December 2024; recreational use stays illegal.', confidence: 'estimate' },
    { topic: 'Face coverings', status: 'legal', summary: 'No national ban on veils or masks in public. Masks are restricted at public gatherings, and martial law adds curfew and security rules.', confidence: 'estimate' },
    { topic: 'Citizenship', status: 'restricted', since: '2001', summary: 'Mostly by descent. Naturalisation takes five years of legal residence with Ukrainian language and constitution tests. Ukraine does not formally recognise dual citizenship; changes were debated in 2025–26.', confidence: 'estimate' },
    { topic: 'Family reunification', status: 'restricted', since: '2011', summary: 'Foreigners with immigrant (permanent) residence may bring spouses, minor children and dependent parents; temporary residents have fewer rights. Refugees have a path through the migration service.', confidence: 'estimate' },
    { topic: 'Death penalty', status: 'banned', since: '1999', summary: 'The last execution was in 1997. The Constitutional Court struck it down in 1999 as a condition for Council of Europe membership, and the Criminal Code was amended in 2000; Article 27 protects the right to life.', confidence: 'official' },
  ],
  lawSources: [
    { name: 'Constitution of Ukraine (Verkhovna Rada)', url: 'https://www.rada.gov.ua/en/documents/constitution/' },
    { name: 'Wikipedia: LGBT rights in Ukraine', url: 'https://en.wikipedia.org/wiki/LGBTQ_rights_in_Ukraine' },
    { name: 'Wikipedia: Abortion in Ukraine', url: 'https://en.wikipedia.org/wiki/Abortion_in_Ukraine' },
    { name: 'Wikipedia: Cannabis in Ukraine', url: 'https://en.wikipedia.org/wiki/Cannabis_in_Ukraine' },
    { name: 'Wikipedia: Ukrainian nationality law', url: 'https://en.wikipedia.org/wiki/Ukrainian_nationality_law' },
    { name: 'Wikipedia: Capital punishment in Ukraine', url: 'https://en.wikipedia.org/wiki/Capital_punishment_in_Ukraine' },
    { name: 'Al Jazeera: Zelenskyy offers to step down (16 Dec 2026)', url: 'https://aljazeera.com/news/2026/12/16/zelenskyy-offers-to-step-down-what-will-it-take-to-end-russia-ukraine-war' },
    { name: 'Government of Ukraine: Rada appoints Serhii Koretskyi Prime Minister (16 Jul 2026)', url: 'https://www.kmu.gov.ua/en/news/verkhovna-rada-pryznachyla-serhiia-koretskoho-premier-ministrom-ukrainy' },
    { name: 'Al Jazeera: Zelenskyy replaces PM Svyrydenko (12 Jul 2026)', url: 'https://www.aljazeera.com/news/2026/7/12/ukraines-zelenskyy-announces-cabinet-reshuffle-replaces-pm-svyrydenko' },
    { name: 'Carnegie Endowment: Ukraine’s parliamentary politics (Apr 2026)', url: 'https://carnegieendowment.org/russia-eurasia/politika/2026/04/ukraine-parliamentary-politics' },
    { name: 'LIGA.net: the Rada voted for the new government (Jul 2026)', url: 'https://news.liga.net/en/politics/news/the-rada-voted-in-favor-of-the-new-government-list-of-ministers' },
  ],
};
