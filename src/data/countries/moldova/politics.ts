import type { Politics, Source } from '../../types';
// Portraits from Wikimedia Commons
import sanduPortrait from './portraits/sandu.jpg';
import tofanPortrait from './portraits/tofan.jpg';

const PARLIAMENT: Source = {
  name: 'Wikipedia: 2025 Moldovan parliamentary election (28 September 2025)',
  url: 'https://en.wikipedia.org/wiki/2025_Moldovan_parliamentary_election',
};

export const politics: Politics = {
  system: 'Unitary parliamentary republic',
  systemDefinition:
    'The President, elected directly for four years, is head of state, commands the army and appoints the Prime Minister after consulting parliament. The Prime Minister and cabinet answer to the 101-seat Parliament, elected by one nationwide list vote under proportional representation. Gagauzia, in the south, is an autonomous region with its own assembly and an elected governor (Bashkan). The Transnistrian region, on the left bank of the Dniester, is internationally recognised as part of Moldova but has been run by de facto authorities since 1992, outside the control of the constitutional government.',
  headOfState: {
    title: 'President of the Republic',
    name: 'Maia Sandu',
    since: '24 December 2020',
    portrait: sanduPortrait,
    portraitCredit: 'European Parliament, CC BY 4.0, via Wikimedia Commons',
    bio: 'Born in 1972 in Risipeni, an economist who studied at the Academy of Economic Studies in Chișinău and the Harvard Kennedy School and worked at the World Bank. She was Education Minister, then briefly Prime Minister in 2019, and founded the Party of Action and Solidarity (PAS). She won the presidency in 2020 and was re-elected in November 2024, when a referendum on EU membership passed by a razor-thin margin amid reports of Russian-backed vote buying.',
    wiki: 'https://en.wikipedia.org/wiki/Maia_Sandu',
  },
  headOfGovernment: {
    title: 'Prime Minister',
    name: 'Vasile Tofan',
    party: 'Independent (backed by PAS)',
    since: '22 July 2026',
    portrait: tofanPortrait,
    portraitCredit: 'Government of Moldova, CC BY-SA 4.0, via Wikimedia Commons',
    bio: 'A financier and political newcomer from the Călărași district, with a business degree from Harvard Business School. He co-founded a health-technology start-up in the United States and later became a senior partner at the private-equity firm Horizon Capital in Kyiv. Parliament elected him on 21 July 2026 by 53 votes to 21 with 21 abstentions, after Alexandru Munteanu stepped down in July 2026, and he promised to speed up EU accession talks.',
    wiki: 'https://en.wikipedia.org/wiki/Vasile_Tofan',
  },
  power: {
    holders: [
      {
        name: 'President and PAS',
        role: 'Sets the direction',
        detail: 'President Sandu, with her party PAS holding a majority since 2025, drives the EU course and security policy. Prime Ministers have changed three times since 2021 while the line stayed the same.',
      },
      {
        name: 'Prime Minister and cabinet',
        role: 'Run the government',
        detail: 'Tofan’s cabinet runs the ministries, the budget and state firms such as the energy trader Energocom. A technocrat without a party, he governs with the PAS majority behind him.',
      },
      {
        name: 'Parliament',
        role: 'Makes laws, can topple the cabinet',
        detail: 'One chamber of 101 seats. PAS has 55, enough to pass ordinary laws alone, with the Patriotic Bloc of Socialists and Communists leading a divided opposition.',
      },
      {
        name: 'Constitutional Court',
        role: 'Guards the Constitution',
        detail: 'Six judges named by parliament, government and the Superior Council of Magistracy; it rules on elections, the language question and the status of parties.',
      },
      {
        name: 'Gagauzia and Transnistria',
        role: 'Regions with their own say',
        detail: 'Gagauzia’s assembly and governor hold devolved powers under a 1994 law and often back Russia-friendly parties. The Transnistrian de facto authorities in Tiraspol run their own government, army and economy, unrecognised abroad, with Russian troops stationed there.',
      },
    ],
    source: { name: 'Constitution of the Republic of Moldova', url: 'https://www.constituteproject.org/constitution/Moldova_2016' },
  },
  parliament: {
    name: 'Parliament',
    seats: 101,
    lastElection: '28 September 2025',
    nextElection: '2029',
    source: PARLIAMENT,
    parties: [
      { short: 'PAS', spectrum: 0.4, name: 'Party of Action and Solidarity', seats: 55, color: '#f3c200', ideology: 'Pro-European, centrist, liberal; president’s party', inGovernment: true },
      { short: 'BEP', spectrum: -1.8, name: 'Patriotic Electoral Bloc (Socialists and Communists)', seats: 26, color: '#c4413a', ideology: 'Left-wing, Russia-friendly, Eurosceptic; led by Igor Dodon' },
      { short: 'Alternativa', spectrum: 0.3, name: 'Alternative Bloc', seats: 8, color: '#2f7fc1', ideology: 'Centrist, local-government focus; led by Chișinău mayor Ion Ceban' },
      { short: 'PN', spectrum: 1.2, name: 'Our Party', seats: 6, color: '#2f6b5a', ideology: 'Populist, business-oriented; led by Renato Usatîi' },
      { short: 'PPDA', spectrum: 1.6, name: 'Democracy at Home Party', seats: 6, color: '#7a2e3a', ideology: 'National-conservative, populist; led by Vasile Costiuc' },
    ],
  },
  ideas: [
    {
      title: 'Joining the European Union',
      text: 'Moldova became a candidate in June 2022, and accession talks opened in June 2026 together with Ukraine. The government’s roadmap aims to finish negotiations by the end of 2028 and be ready to join by 2030. A 2024 referendum on writing the goal into the Constitution passed with 50.5%.',
    },
    {
      title: 'Transnistria',
      text: 'The left bank of the Dniester has been outside the central government’s control since a short war in 1992 and hosts Russian troops. Its leaders, who call it the Pridnestrovian Moldavian Republic, are unrecognised even by Russia; Chișinău offers autonomy within Moldova. The gas and power cut-off of 2022–25 hit its economy hard.',
    },
    {
      title: 'Energy security',
      text: 'After Russia cut gas in 2022 and Ukraine closed transit on 1 January 2025, Moldova buys its gas and about 80% of its power on the market, mostly from Romania. New lines to Romania and Ukraine and a battery-backed solar farm are meant to reduce the dependence.',
    },
    {
      title: 'Russian influence and the Gagauz question',
      text: 'The government accuses Russia of funding parties, vote buying and disinformation before the 2024 and 2025 votes. Gagauzia’s then governor Evghenia Guțul was convicted in 2025 over illegal party financing, which deepened the split between Chișinău and the autonomous region. Alexandr Stoianoglo took office as governor in December 2026.',
    },
    {
      title: 'Emigration and ageing',
      text: 'Roughly a quarter of Moldova’s income arrives as remittances from the large diaspora in Italy, Romania, Russia and Germany. Births hit a record low in 2025 and the population fell by about 23,000, so keeping young people at home is a central worry.',
    },
  ],
  laws: [
    { topic: 'Same-sex marriage', status: 'banned', summary: 'The Family Code defines marriage as a union of a man and a woman, and same-sex partnerships have no legal recognition. A 2012 anti-discrimination law covers sexual orientation in employment.', confidence: 'estimate' },
    { topic: 'Abortion', status: 'restricted', summary: 'Legal on request up to 12 weeks of pregnancy, and later for medical or social reasons up to 28 weeks. A waiting period applies in some clinics.', confidence: 'estimate' },
    { topic: "Women's rights", status: 'legal', since: '2006', summary: 'The Constitution guarantees equality and a 2006 law on equal opportunities bars discrimination. Moldova ratified the Istanbul Convention on domestic violence in 2021, though the pay gap and under-representation in politics persist.', confidence: 'estimate' },
    { topic: 'Gender self-identification', status: 'restricted', summary: 'Legal gender can be changed by court after medical evaluation; there is no simple self-declaration, and non-binary status is not recognised.', confidence: 'estimate' },
    { topic: 'Assisted dying', status: 'banned', summary: 'Euthanasia and assisted suicide are criminal offences; patients can refuse treatment.', confidence: 'estimate' },
    { topic: 'Drug possession', status: 'restricted', summary: 'Possession of small amounts for personal use is an administrative offence punished by fines; larger quantities, dealing and trafficking are crimes. Medical cannabis was not legalised.', confidence: 'estimate' },
    { topic: 'Face coverings', status: 'legal', summary: 'There is no national ban on covering the face in public; identity checks and some official premises require it to be uncovered.', confidence: 'estimate' },
    { topic: 'Citizenship', status: 'restricted', since: '2000', summary: 'Naturalisation takes about ten years of legal residence, a language test and a loyalty oath. Descendants of people who lived in the territory before 1940 can reclaim citizenship, and dual nationality is allowed.', confidence: 'estimate' },
    { topic: 'Family reunification', status: 'restricted', summary: 'Foreigners with residence permits may bring spouses and minor children after proving income and housing; processing is slow.', confidence: 'estimate' },
    { topic: 'Death penalty', status: 'banned', since: '1995', summary: 'Abolished in 1995 and written out of the Constitution; Moldova ratified the European protocols banning it even in wartime.', confidence: 'official' },
  ],
  lawSources: [
    { name: 'Constitution of the Republic of Moldova', url: 'https://www.constituteproject.org/constitution/Moldova_2016' },
    { name: 'Wikipedia: LGBT rights in Moldova', url: 'https://en.wikipedia.org/wiki/LGBTQ_rights_in_Moldova' },
    { name: 'Wikipedia: Abortion in Moldova', url: 'https://en.wikipedia.org/wiki/Abortion_in_Moldova' },
    { name: 'Wikipedia: Moldovan nationality law', url: 'https://en.wikipedia.org/wiki/Moldovan_nationality_law' },
    { name: 'Al Jazeera: Moldova chooses new prime minister as it pushes for EU membership (21 Jul 2026)', url: 'https://aljazeera.com/news/2026/7/21/moldova-chooses-new-prime-minister-as-it-pushes-for-eu-membership' },
    { name: 'CIDOB: Vasile Tofan', url: 'https://www.cidob.org/lider-politico/vasile-tofan' },
  ],
};
