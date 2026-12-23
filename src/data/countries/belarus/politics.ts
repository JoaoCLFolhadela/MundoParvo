import type { Politics, Source } from '../../types';
// Portraits from Wikimedia Commons
import lukashenkoPortrait from './portraits/lukashenko.jpg';
import turchinPortrait from './portraits/turchin.jpg';

const FACTBOOK: Source = {
  name: 'CIA World Factbook, Belarus (final edition, Jan 2026)',
  url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/europe/bo.json',
};

export const politics: Politics = {
  system: 'Presidential republic (authoritarian)',
  systemDefinition:
    'A presidential republic in form: the President is head of state and appoints the government, while a two-chamber National Assembly makes laws. In practice power is concentrated in the presidency, which has been held by Alexander Lukashenko since 1994. The OSCE and Western governments have judged elections since 1995 not free or fair, and the Factbook calls the system a dictatorship; the government describes it as a sovereign, socially oriented state.',
  headOfState: {
    title: 'President',
    name: 'Alexander Lukashenko',
    since: '20 July 1994',
    portrait: lukashenkoPortrait,
    portraitCredit: 'Kremlin.ru, CC BY 4.0, via Wikimedia Commons',
    bio: 'Former state-farm director who became the first and only President of independent Belarus in 1994. Term limits were removed by referendum in 2004, and he was declared winner of the 26 January 2025 election with 87.48% of the vote, starting a seventh term. The EU, the US and Poland did not recognise the result.',
    wiki: 'https://en.wikipedia.org/wiki/Alexander_Lukashenko',
  },
  headOfGovernment: {
    title: 'Prime Minister',
    name: 'Alexander Turchin',
    party: 'Non-partisan, appointed by the President',
    since: '10 March 2025',
    portrait: turchinPortrait,
    portraitCredit: 'Dmitry Astakhov / RIA Novosti, CC BY 4.0, via Wikimedia Commons',
    bio: 'Former head of the Minsk regional executive committee, chief of staff of the Council of Ministers in 2016 and first deputy prime minister in 2018–2019. Lukashenko appointed him on 10 March 2025, replacing Roman Golovchenko, and the National Assembly approved him.',
    wiki: 'https://en.wikipedia.org/wiki/Alexander_Turchin',
  },
  power: {
    holders: [
      {
        name: 'The President',
        role: 'Decides',
        detail: 'Appoints the prime minister, ministers, judges and the heads of the security services, can dissolve parliament and rule by decree. The 2022 constitution kept his powers and set a five-year, two-term limit counted from the 2025 election.',
      },
      {
        name: 'Council of Ministers',
        role: 'Runs the administration',
        detail: 'Headed by the Prime Minister and appointed by the President, it carries out economic policy and manages the large state sector.',
      },
      {
        name: 'Security services',
        role: 'Enforce',
        detail: 'The KGB (which kept its Soviet name), the Interior Ministry and the Security Council report to the President. Rights groups report thousands of arrests after the 2020 protests; the government says it acts against extremism.',
      },
      {
        name: 'All-Belarusian People’s Assembly',
        role: 'Advisory supreme body',
        detail: 'A body of about 1,200 delegates written into the constitution in 2022. It can recommend policy and has a say in the transfer of power, but meets rarely and is chaired by the President.',
      },
      {
        name: 'National Assembly',
        role: 'Passes laws the President signs',
        detail: 'The 110-seat House of Representatives and the 65-member Council of the Republic. No opposition party sits in them, and the OSCE found the 2019 election did not meet democratic standards; it was not invited to observe in 2020 or 2024.',
      },
    ],
    source: FACTBOOK,
  },
  parliament: {
    name: 'House of Representatives',
    seats: 110,
    lastElection: '25 February 2024',
    nextElection: 'February 2029',
    source: FACTBOOK,
    parties: [
      { short: 'BR', spectrum: 0.8, name: 'Belaya Rus', seats: 51, color: '#2f6b5a', ideology: 'Pro-government, social-conservative; pro-Russia integration', inGovernment: true },
      { short: 'RPTS', spectrum: 0.4, name: 'Republican Party of Labour and Justice', seats: 8, color: '#c4413a', ideology: 'Pro-government, centre-left' },
      { short: 'KPB', spectrum: -2.5, name: 'Communist Party of Belarus', seats: 7, color: '#a3245e', ideology: 'Communist, pro-government' },
      { short: 'LDPB', spectrum: 1.5, name: 'Liberal Democratic Party of Belarus', seats: 4, color: '#d4a72c', ideology: 'Nationalist, pro-government' },
      { short: 'Ind.', spectrum: 0, name: 'Non-partisans', seats: 40, color: '#8a8a7a', ideology: 'Candidates without party, nearly all supportive of the President', inGovernment: true },
    ],
  },
  ideas: [
    {
      title: 'Contested elections and a mass protest',
      text: 'The August 2020 presidential election, officially won by Lukashenko with 80%, was followed by the largest street protests in the country’s history. Observers and the opposition, led from exile by Sviatlana Tsikhanouskaya, said the result was falsified; the government rejected this. Thousands were detained and many left the country.',
    },
    {
      title: 'Union State with Russia',
      text: 'Belarus is Russia’s closest ally: the two states form a Union State, share a customs area and a joint military doctrine, and Russia reported moving tactical nuclear weapons to Belarus in 2023. Belarus let Russia use its territory in the 2022 invasion of Ukraine but has not sent its army into combat.',
    },
    {
      title: 'Sanctions and a thaw with Washington',
      text: 'The EU, UK, US, Canada and others imposed sanctions in 2020–2022 on officials, banks, potash and oil products. In 2025–2026 the US lifted some sanctions, including on potash, as Belarus released groups of prisoners: 123 in December 2025, 250 in March 2026 and 25 in September 2026. The EU says more than 800 people remain arbitrarily detained.',
    },
    {
      title: 'The EU border and migration',
      text: 'The EU accuses Belarus of pushing migrants towards Poland, Lithuania and Latvia since 2021, calling it hybrid pressure; Minsk denies directing the flows. Several crossings, and at times airspace, have been closed as relations soured.',
    },
    {
      title: 'A state-led economy',
      text: 'Large state firms remain central: the government keeps price controls, subsidised loans and administered wages. Cheap Russian energy and loans have supported living standards; the model stays exposed to Russia’s economy and to sanctions.',
    },
  ],
  laws: [
    { topic: 'Same-sex marriage', status: 'banned', since: '1994', summary: 'The Constitution defines marriage as a union of a man and a woman. Same-sex relations between adults have not been criminal since 1994, but there is no recognition of same-sex couples and a 2024 law targets "propaganda" of non-traditional relations.', confidence: 'estimate' },
    { topic: 'Abortion', status: 'restricted', since: '1955', summary: 'Legal on request up to 12 weeks, for social reasons up to 22 weeks, and later on medical grounds. Rules were tightened in recent years, including limits on private clinics; details not re-checked against the current statute.', confidence: 'estimate' },
    { topic: "Women's rights", status: 'legal', since: '1994', summary: 'The Constitution guarantees equal rights for women and men. Equality law exists, but domestic violence was reclassified from a criminal to an administrative offence in 2016 and there is no dedicated domestic-violence statute.', confidence: 'estimate' },
    { topic: 'Gender self-identification', status: 'restricted', summary: 'Legal gender can be changed only after a medical procedure and a commission decision; self-declaration is not recognised. Reported from NGO and health-ministry summaries, not re-checked.', confidence: 'estimate' },
    { topic: 'Assisted dying', status: 'banned', summary: 'Euthanasia and assisted suicide are prohibited by the Law on Healthcare and the Criminal Code.', confidence: 'estimate' },
    { topic: 'Drug possession', status: 'banned', summary: 'Possession of drugs is an offence. Small amounts are an administrative offence with fines or detention; larger amounts and trafficking carry long prison terms under the Criminal Code.', confidence: 'estimate' },
    { topic: 'Face coverings', status: 'legal', summary: 'No general ban on veils or face coverings. ID checks apply, and covering the face at demonstrations can be penalised.', confidence: 'estimate' },
    { topic: 'Citizenship', status: 'restricted', summary: 'Citizenship by descent only: at least one parent must be a citizen; birth in Belarus alone gives none. Naturalisation needs 7 years of residence, and dual citizenship is not recognised (Factbook).', confidence: 'official' },
    { topic: 'Family reunification', status: 'restricted', summary: 'Spouses, children and parents of citizens and permanent residents may obtain residence permits, subject to income and housing rules; details not re-checked.', confidence: 'estimate' },
    { topic: 'Death penalty', status: 'legal', since: '1994', summary: 'Belarus is the only country in Europe that still carries out executions, by shooting, for aggravated murder and some other grave crimes. The number of sentences and executions is treated as a state secret; a 1996 referendum kept the penalty.', confidence: 'official' },
  ],
  lawSources: [
    { name: 'Constitution of Belarus (2022), pravo.by', url: 'https://pravo.by/' },
    { name: 'CIA World Factbook, Belarus (citizenship, government)', url: 'https://raw.githubusercontent.com/factbook/factbook.json/master/europe/bo.json' },
    { name: 'Wikipedia: 2025 Belarusian presidential election', url: 'https://en.wikipedia.org/wiki/2025_Belarusian_presidential_election' },
  ],
};
