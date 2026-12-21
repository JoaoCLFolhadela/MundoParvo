import type { Politics, Source } from '../../types';
// Portraits from Wikimedia Commons (kremlin.ru, CC BY 4.0)
import putinPortrait from './portraits/putin.jpg';
import mishustinPortrait from './portraits/mishustin.jpg';

const PARLIAMENT: Source = {
  name: 'Wikipedia: 2026 Russian legislative election (State Duma, 18–20 September 2026)',
  url: 'https://en.wikipedia.org/wiki/2026_Russian_legislative_election',
};

export const politics: Politics = {
  system: 'Federal semi-presidential republic',
  systemDefinition:
    'Under the 1993 Constitution (amended in 2020) Russia is a federation of 89 regions in the official count, which includes Crimea and Sevastopol (annexed 2014) and four occupied regions of Ukraine (declared annexed in 2022); the UN General Assembly and most countries do not recognise these annexations. A directly elected president, with a six-year term and a two-term limit counted from 2024, is head of state, commands the armed forces and appoints the Prime Minister with Duma consent. In practice power is concentrated in the presidency and its Administration. Freedom House rates Russia "Not Free" and the EIU and V-Dem classify it as an authoritarian regime or electoral autocracy; the Russian authorities describe the system as a sovereign democracy.',
  headOfState: {
    title: 'President',
    name: 'Vladimir Putin',
    since: '7 May 2024 (fifth term; president 2000–08 and since 2012)',
    portrait: putinPortrait,
    portraitCredit: 'Kremlin.ru, CC BY 4.0, via Wikimedia Commons',
    bio: 'Born in Leningrad in 1952, he served in the KGB and then the FSB, and became Prime Minister in 1999 and acting president on 31 December 1999. He was president 2000–2008, Prime Minister 2008–2012 and president again from 2012; the 2020 constitutional amendments reset his term count. He ordered the full-scale invasion of Ukraine in February 2022, and the International Criminal Court issued an arrest warrant for him in March 2023, which Russia does not recognise.',
    wiki: 'https://en.wikipedia.org/wiki/Vladimir_Putin',
  },
  headOfGovernment: {
    title: 'Prime Minister',
    name: 'Mikhail Mishustin',
    party: 'Non-partisan',
    since: '16 January 2020',
    portrait: mishustinPortrait,
    portraitCredit: 'Kremlin.ru, CC BY 4.0, via Wikimedia Commons',
    bio: 'Born in Moscow in 1966, he trained as an engineer and economist and led the Federal Tax Service from 2010 to 2020, where he built its digital system. President Putin appointed him in January 2020 and the State Duma confirmed him again in May 2024. His government runs the economy and the budget day to day, while strategic and security decisions are made by the president.',
    wiki: 'https://en.wikipedia.org/wiki/Mikhail_Mishustin',
  },
  power: {
    holders: [
      {
        name: 'The President and his Administration',
        role: 'Sets the line',
        detail: 'Appoints the Prime Minister, ministers, governors’ candidates and judges, can dissolve the Duma, and commands the armed forces. The Presidential Administration manages domestic politics and media policy.',
      },
      {
        name: 'Security Council and security services',
        role: 'Defence and security decisions',
        detail: 'A body chaired by the president with the heads of the FSB, defence, interior and foreign ministries, and the Security Council secretary, Sergei Shoigu (since 2024). The FSB, the National Guard and the Defence Ministry carry large weight in policy.',
      },
      {
        name: 'Government (Prime Minister and cabinet)',
        role: 'Runs the state and the budget',
        detail: 'Led by Mikhail Mishustin. It draws up the budget and implements policy; ministers of defence, foreign affairs, interior and security are appointed after consulting the president.',
      },
      {
        name: 'Federal Assembly: State Duma and Federation Council',
        role: 'Passes the laws',
        detail: 'The Duma (450 seats) is elected for five years, half by party list and half in single-member districts; the Federation Council (two senators per region) is the upper house. United Russia has held a large majority since 2007, and the Duma passes presidential bills quickly.',
      },
      {
        name: 'Courts and prosecutors',
        role: 'Judiciary',
        detail: 'The Constitutional and Supreme Courts exist, but acquittals are rare in political cases. Independent monitors question the courts’ independence from the executive.',
      },
      {
        name: 'Regional governors',
        role: '89 regions in the official count',
        detail: 'Governors are elected, but candidates pass a filter, and large regions such as Tatarstan and Chechnya negotiate their own deals. Ramzan Kadyrov, head of Chechnya since 2007, holds unusual independence.',
      },
    ],
    source: { name: 'Constitution of the Russian Federation (English translation)', url: 'http://www.constitution.ru/en/10003000-01.htm' },
  },
  parliament: {
    name: 'State Duma',
    seats: 450,
    lastElection: '18–20 September 2026',
    nextElection: 'September 2031',
    source: PARLIAMENT,
    parties: [
      { short: 'ER', spectrum: 1, name: 'United Russia', seats: 349, color: '#2a62a8', ideology: 'Pro-Putin party of power, conservative, statist', inGovernment: true },
      { short: 'KPRF', spectrum: -2.5, name: 'Communist Party of the Russian Federation', seats: 37, color: '#c4413a', ideology: 'Communist, nationalist-leaning, loyal opposition' },
      { short: 'LDPR', spectrum: 2.4, name: 'Liberal Democratic Party of Russia', seats: 23, color: '#4f6b7a', ideology: 'Nationalist, populist; the name is not liberal in the Western sense' },
      { short: 'New People', spectrum: 0.4, name: 'New People', seats: 19, color: '#2f9c95', ideology: 'Liberal-conservative, business-friendly, tolerated by the Kremlin' },
      { short: 'SR', spectrum: -1.2, name: 'A Just Russia – For Truth', seats: 17, color: '#e3a82a', ideology: 'Social democratic, supports the government' },
      { short: 'Rodina', spectrum: 1.5, name: 'Rodina (Motherland)', seats: 1, color: '#8c3b2e', ideology: 'Nationalist, left-patriotic' },
      { short: 'Ind.', spectrum: 0, name: 'Independents', seats: 4, color: '#9a7f6a', ideology: 'Single-member district winners without a party' },
    ],
  },
  ideas: [
    {
      title: 'The war in Ukraine',
      text: 'On 24 February 2022 Russia launched a full-scale invasion of Ukraine, which it calls a "special military operation"; it follows the 2014 annexation of Crimea and fighting in the Donbas. The UN General Assembly has demanded withdrawal (resolution ES-11/1, 2022), and in October 2022 it declared Russia’s annexation of four more regions invalid. Russia occupies Crimea and parts of Donetsk, Luhansk, Zaporizhzhia and Kherson regions; in this atlas none of it counts as Russian territory. By December 2026 the war was in its fifth year with no ceasefire; Putin claims Russian forces gained 8,100 km² in 2026 while the Institute for the Study of War estimates a few hundred, and talks have not produced an agreement.',
    },
    {
      title: 'International courts and sanctions',
      text: 'The ICC issued arrest warrants in 2023 for Putin and the children’s rights commissioner Maria Lvova-Belova over the deportation of Ukrainian children; Russia rejects the court’s jurisdiction. The EU, the USA, the UK and others have imposed successive sanctions packages, including a freeze of about 300 billion US dollars of central bank assets, bans on oil imports and price caps. Russia has redirected exports to Asia and says sanctions have failed.',
    },
    {
      title: 'Elections and the Duma vote of 2026',
      text: 'United Russia won 349 of 450 seats in the September 2026 election on about 59% of the party-list vote; the Communists took 37. The Supreme Court barred the liberal Yabloko from the party list. Russia did not invite OSCE observers, polling was held in occupied Ukrainian regions (which Ukraine and Western countries called illegal) and online voting reported failures; the EU Council spoke of a continued erosion of democracy, and the Kremlin said the vote was legitimate. Putin won the March 2024 presidential election with 87.3% of the official vote.',
    },
    {
      title: 'Civil society, media and dissent',
      text: 'Since 2022 laws punish "discrediting" the armed forces and spreading "false" information, and designate foreign-funded groups as "foreign agents" or "undesirable". Independent outlets such as Novaya Gazeta and Meduza have been blocked, closed or moved abroad, and the opposition leader Alexei Navalny died in prison in February 2024. Official statistics, polls and election results are produced by the state, so independent checks are limited.',
    },
    {
      title: 'Economy on a war footing',
      text: 'Military and security spending has grown to a large share of the federal budget, and the economy grew 4.9% in 2024 before slowing to 1.0% in 2025. The key rate is 14% and inflation is 8.7%. Russia’s central bank, Rosstat and the Finance Ministry still publish data, but some series (customs detail, monthly births and deaths) have been restricted, and sanctions make cross-checking harder.',
    },
    {
      title: 'Demography and migration',
      text: 'The population is shrinking by about 760,000 a year through deaths over births, and wartime casualties and emigration add to the losses. The government has promoted a traditional-values agenda, higher birth rates and tighter migration rules, while relying on labour migrants from Central Asia.',
    },
  ],
  laws: [
    { topic: 'Same-sex marriage', status: 'banned', since: '2020', summary: 'The 2020 constitutional amendments define marriage as a union of a man and a woman. Same-sex couples have no legal recognition, and in November 2023 the Supreme Court declared the "international LGBT movement" extremist, which makes organising or displaying related symbols a criminal offence.', confidence: 'official' },
    { topic: 'Abortion', status: 'restricted', since: '1955', summary: 'Legal on request up to 12 weeks, later for specified social and medical reasons. Since 2023 several regions have restricted private clinics, and a number have passed laws against "inducing" women to abort; the government has made raising the birth rate a priority.', confidence: 'official' },
    { topic: "Women's rights", status: 'restricted', since: '1993', summary: 'The Constitution guarantees equality between women and men, but there is no specific law against domestic violence and a 2017 amendment decriminalised the first offence of battery within the family. Women are widely represented in the economy but poorly in senior politics.', confidence: 'official' },
    { topic: 'Gender self-identification', status: 'banned', since: '2023', summary: 'A July 2023 federal law bans changes of legal gender and gender-affirming surgery or hormone treatment, with limited medical exceptions for intersex conditions. A 2022 law banned "LGBT propaganda" to all ages.', confidence: 'official' },
    { topic: 'Assisted dying', status: 'banned', since: '2011', summary: 'Euthanasia is prohibited under the 2011 Health Protection Law (article 45); assisting a patient to die is treated as murder or incitement to suicide.', confidence: 'official' },
    { topic: 'Drug possession', status: 'banned', since: '1996', summary: 'Possession of small amounts for personal use is an administrative offence with a fine or arrest of up to 15 days, and larger amounts are a crime with up to several years in prison. Cannabis and other drugs are illegal, with some of the world’s strictest sentences.', confidence: 'official' },
    { topic: 'Face coverings', status: 'legal', since: '2013', summary: 'No national ban on face veils, but several regions, including Stavropol, have restricted them in schools, and masks at public protests are restricted by laws against unsanctioned rallies. Chechnya mandates headscarves in public buildings.', confidence: 'estimate' },
    { topic: 'Citizenship', status: 'restricted', since: '2023', summary: 'Naturalisation normally needs 5 years of permanent residence, Russian language and a clean record; new laws since 2023 strip naturalised citizens of rights if they avoid military registration, allow revocation for "discrediting the army" and ease passports for people in occupied Ukrainian territory, which most countries consider unlawful.', confidence: 'official' },
    { topic: 'Family reunification', status: 'restricted', since: '2025', summary: 'Spouses and close relatives of Russian citizens can get temporary residence, but there is no right to it; in 2024–2025 Russia tightened migration rules and in 2025 began limiting work and residence for migrants, who need permits and a register. Not a rights-based system as in the EU.', confidence: 'estimate' },
    { topic: 'Death penalty', status: 'restricted', since: '1996', summary: 'The death penalty remains in law for five crimes, but there has been a moratorium since 1996, backed by the Constitutional Court (1999 and 2009); the last execution was in 1996. In 2022 Russian-controlled courts in occupied Donetsk sentenced foreign fighters to death, which Ukraine and Western governments condemned.', confidence: 'official' },
  ],
  lawSources: [
    { name: 'Constitution of the Russian Federation (English translation)', url: 'http://www.constitution.ru/en/10003000-01.htm' },
    { name: 'Wikipedia: LGBT rights in Russia', url: 'https://en.wikipedia.org/wiki/LGBT_rights_in_Russia' },
    { name: 'Wikipedia: Abortion in Russia', url: 'https://en.wikipedia.org/wiki/Abortion_in_Russia' },
    { name: 'Wikipedia: Capital punishment in Russia', url: 'https://en.wikipedia.org/wiki/Capital_punishment_in_Russia' },
    { name: 'Wikipedia: Russian nationality law', url: 'https://en.wikipedia.org/wiki/Russian_nationality_law' },
    { name: 'Wikipedia: Domestic violence in Russia', url: 'https://en.wikipedia.org/wiki/Domestic_violence_in_Russia' },
    { name: 'UN General Assembly resolutions ES-11/1 (2 March 2022) and ES-11/4 (12 October 2022)', url: 'https://www.un.org/en/ga/sessions/emergency11th.shtml' },
    { name: 'Al Jazeera: Putin claims Ukraine conquests as CIA chief says "Russia’s not doing well" (11 Dec 2026)', url: 'https://www.aljazeera.com/news/2026/12/11/putin-claims-ukraine-conquests-as-cia-chief-says-russias-not-doing-well' },
    { name: 'Wikipedia: 2026 Russian legislative election', url: 'https://en.wikipedia.org/wiki/2026_Russian_legislative_election' },
    { name: 'Interfax: Mishustin on the 2026 budget deficit (16 Dec 2026)', url: 'https://interfax.com/newsroom/top-stories/120368/' },
    { name: 'Freedom House: Freedom in the World, Russia', url: 'https://freedomhouse.org/country/russia/freedom-world' },
  ],
};
